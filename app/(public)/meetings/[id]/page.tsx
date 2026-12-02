
import { Suspense } from "react";
import MeetingDetail from "@/components/MeetingDetail";
import { getMeetingById } from "@/lib/meeting-db";
import { notFound } from "next/navigation";

interface MeetingPageProps {
    params: Promise<{ id: string }>;
}

async function MeetingContent({ params }: MeetingPageProps) {
    const { id } = await params;
    const meetingId = Number(id);

    // Validate the meeting ID
    if (!Number.isInteger(meetingId) || meetingId <= 0) {
        notFound();
    }

    // Retrieve the meeting directly from the database
    const meeting = await getMeetingById(meetingId);

    // Handle meetings that do not exist
    if (!meeting) {
        notFound();
    }

    return (
        <section>
            <MeetingDetail meeting={meeting} />
        </section>
    );
}

export default function MeetingPage({ params }: MeetingPageProps) {
    return (
        <Suspense
            fallback={
                <div className="text-center py-12">
                    Loading meeting details...
                </div>
            }
        >
            <MeetingContent params={params} />
        </Suspense>
    );
}
