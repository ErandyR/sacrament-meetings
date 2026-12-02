
import Link from 'next/link';
import MeetingForm from '@/components/MeetingForm';
import { createMeeting } from '@/lib/actions';

export default function NewMeetingPage() {
    return (
        <main className="mx-auto max-w-4xl px-4 py-8">
            <div className="mb-8">
                <Link
                    href="/meetings"
                    className="text-sm font-semibold text-blue-700 hover:underline"
                >
                    ← Back to meetings
                </Link>

                <h1 className="mt-4 text-3xl font-bold text-gray-900">
                    Create a Sacrament Meeting
                </h1>

                <p className="mt-2 text-gray-600">
                    Enter the details for the upcoming sacrament meeting.
                </p>
            </div>

            <MeetingForm
                action={createMeeting}
                submitLabel="Create Meeting"
            />
        </main>
    );
}
