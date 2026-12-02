
'use client';

import { deleteMeetingAction } from '@/lib/actions';

interface DeleteMeetingFormProps {
    meetingId: number;
}

export default function DeleteMeetingForm({
    meetingId,
}: DeleteMeetingFormProps) {
    return (
        <form
            action={deleteMeetingAction}
            onSubmit={(event) => {
                const confirmed = window.confirm(
                    'Are you sure you want to delete this meeting? This action cannot be undone.'
                );

                if (!confirmed) {
                    event.preventDefault();
                }
            }}
        >
            <input type="hidden" name="id" value={meetingId} />

            <button
                type="submit"
                className="rounded-lg border border-red-300 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700"
            >
                Delete
            </button>
        </form>
    );
}
