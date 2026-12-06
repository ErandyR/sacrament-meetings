
'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { auth, signIn } from "@/auth";
import { AuthError } from "next-auth";

import {
    addMeeting,
    updateMeeting,
    deleteMeeting,
} from '@/lib/meeting-db';

// State returned to forms when validation fails
export type ActionState = {
    errors?: Record<string, string[]>;
    message?: string;
};

// Verify that the user has an active session
async function verifySession() {
    const session = await auth();

    if (!session?.user) {
        throw new Error('Unauthorized: You must be logged in.');
    }

    return session.user;
}

// Validation schema for nested meeting data
const hymnSchema = z.object({
    number: z.coerce.number().int().positive('Enter a valid hymn number.'),
    title: z.string().trim().min(1, 'Enter the hymn title.'),
});

const meetingSchema = z.object({
    date: z.iso.date('Enter a valid meeting date.'),
    meetingType: z.enum(['testimony', 'regular', 'stake', 'general']),
    presiding: z.string().trim().min(1, 'Enter the presiding person.'),
    conducting: z.string().trim().min(1, 'Enter the conducting person.'),
    announcements: z.array(z.string()),
    openingHymn: hymnSchema,
    openingPrayer: z.string().trim().min(1, 'Enter the opening prayer.'),
    wardBusiness: z.array(
        z.object({
            description: z.string().trim().min(1, 'Enter a description.'),
        })
    ),
    stakeBusiness: z.boolean(),
    sacramentHymn: hymnSchema,
    speakers: z.array(
        z.object({
            name: z.string().trim().min(1, 'Enter a name.'),
            topic: z.string().trim().min(1, 'Enter a topic.'),
            type: z.enum(['speaker', 'musical-number']),
        })
    ),
    closingHymn: hymnSchema,
    closingPrayer: z.string().trim().min(1, 'Enter the closing prayer.'),
});

// Safely parse JSON values submitted by the form
function parseJsonField(formData: FormData, field: string): unknown {
    const value = formData.get(field);

    if (typeof value !== 'string') {
        return undefined;
    }

    try {
        return JSON.parse(value);
    } catch {
        return undefined;
    }
}

// Convert FormData into the structure expected by the schema
function getMeetingFormData(formData: FormData) {
    return {
        date: formData.get('date'),
        meetingType: formData.get('meetingType'),
        presiding: formData.get('presiding'),
        conducting: formData.get('conducting'),
        announcements: parseJsonField(formData, 'announcements') ?? [],
        openingHymn: parseJsonField(formData, 'openingHymn'),
        openingPrayer: formData.get('openingPrayer'),
        wardBusiness: parseJsonField(formData, 'wardBusiness') ?? [],
        stakeBusiness: formData.get('stakeBusiness') === 'true',
        sacramentHymn: parseJsonField(formData, 'sacramentHymn'),
        speakers: parseJsonField(formData, 'speakers') ?? [],
        closingHymn: parseJsonField(formData, 'closingHymn'),
        closingPrayer: formData.get('closingPrayer'),
    };
}

// Convert Zod errors into field-specific messages
function getValidationErrors(error: z.ZodError): Record<string, string[]> {
    const errors: Record<string, string[]> = {};

    for (const issue of error.issues) {
        const field = issue.path.join('.') || 'form';

        if (!errors[field]) {
            errors[field] = [];
        }

        errors[field].push(issue.message);
    }

    return errors;
}

// Create a new meeting
export async function createMeeting(
    _prevState: ActionState,
    formData: FormData
): Promise<ActionState> {
    await verifySession();
    const result = meetingSchema.safeParse(getMeetingFormData(formData));

    if (!result.success) {
        return {
            errors: getValidationErrors(result.error),
            message: 'Please correct the errors below.',
        };
    }

    try {
        await addMeeting(result.data);
    } catch (error) {
        console.error('Create meeting error:', error);
        throw new Error('Something went wrong while creating the meeting. Please try again.');
    }

    revalidatePath('/meetings');
    redirect('/meetings');
}

// Update an existing meeting
export async function updateMeetingAction(
    _prevState: ActionState,
    formData: FormData
): Promise<ActionState> {
    await verifySession();
    const id = Number(formData.get('id'));

    if (!Number.isInteger(id) || id <= 0) {
        return {
            errors: { id: ['A valid meeting ID is required.'] },
            message: 'The meeting could not be identified.',
        };
    }

    const result = meetingSchema.safeParse(getMeetingFormData(formData));

    if (!result.success) {
        return {
            errors: getValidationErrors(result.error),
            message: 'Please correct the errors below.',
        };
    }

    let updatedMeeting;

    try {
        updatedMeeting = await updateMeeting(id, result.data);
    } catch (error) {
        console.error('Update meeting error:', error);
        throw new Error('Something went wrong while updating the meeting. Please try again.');
    }

    if (!updatedMeeting) {
        return {
            message: 'This meeting could not be found. It may have already been deleted.',
        };
    }

    revalidatePath('/meetings');
    redirect('/meetings');
}

// Delete a meeting
export async function deleteMeetingAction(
    formData: FormData
): Promise<void> {
    await verifySession();
    const id = Number(formData.get('id'));

    if (!Number.isInteger(id) || id <= 0) {
        throw new Error('A valid meeting ID is required to delete this meeting.');
    }

    try {
        const deleted = await deleteMeeting(id);

        if (!deleted) {
            throw new Error('The meeting could not be found.');
        }
    } catch (error) {
        console.error('Delete meeting error:', error);

        if (error instanceof Error && error.message === 'The meeting could not be found.') {
            throw error;
        }

        throw new Error('Something went wrong while deleting the meeting. Please try again.');
    }

    revalidatePath('/meetings');
}


export async function authenticate(
    prevState: string | undefined,
    formData: FormData,
) {
    try {
        await signIn("credentials", formData);
    } catch (error) {
        if (error instanceof AuthError) {
            switch (error.type) {
                case "CredentialsSignin":
                    return "Invalid email or password.";
                default:
                    return "Something went wrong.";
            }
        }

        throw error;
    }
}

