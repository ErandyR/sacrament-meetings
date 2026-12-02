
import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import MeetingForm from '@/components/MeetingForm';
import { getMeetingById } from '@/lib/meeting-db';
import { updateMeetingAction } from '@/lib/actions';

interface EditMeetingPageProps {
    params: Promise<{ id: string }>;
}

async function EditMeetingContent({
    params,
}: EditMeetingPageProps) {
    const { id } = await params;
    const meetingId = Number(id);

    // Validate the meeting ID
    if (!Number.isInteger(meetingId) || meetingId <= 0) {
        notFound();
    }

    // Retrieve the meeting from the database
    const meeting = await getMeetingById(meetingId);

    // Display the not-found page if the meeting does not exist
    if (!meeting) {
        notFound();
    }

    return (
        <main className="mx-auto max-w-4xl px-4 py-8">
            <div className="mb-8">
                <Link
                    href={`/meetings/${meeting.id}`}
                    className="text-sm font-semibold text-blue-700 hover:underline"
                >
                    ← Back to meeting details
                </Link>

                <h1 className="mt-4 text-3xl font-bold text-gray-900">
                    Edit Sacrament Meeting
                </h1>

                <p className="mt-2 text-gray-600">
                    Update the information for this sacrament meeting.
                </p>
            </div>

            <MeetingForm
                action={updateMeetingAction}
                initialData={meeting}
                meetingId={meeting.id}
                submitLabel="Save Changes"
            />
        </main>
    );
}

export default function EditMeetingPage({
    params,
}: EditMeetingPageProps) {
    return (
        <Suspense
            fallback={
                <div className="mx-auto max-w-4xl px-4 py-12 text-center text-gray-600">
                    Loading meeting information...
                </div>
            }
        >
            <EditMeetingContent params={params} />
        </Suspense>
    );
}
