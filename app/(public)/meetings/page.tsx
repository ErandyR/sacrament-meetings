
import Link from 'next/link';
import MeetingCard from '@/components/MeetingCard';

import {
    getMeetings,
    getMeetingsTotalPages,
} from '@/lib/meeting-db';
import { MeetingSearch } from '@/components/MeetingSearch';
import { Pagination } from '@/components/Pagination';

export default async function MeetingsPage(props: {
    searchParams?: Promise<{ query?: string; page?: string }>;
}) {
    const searchParams = await props.searchParams;
    const query = searchParams?.query ?? '';
    const requestedPage = Number(searchParams?.page);
    const currentPage =
        Number.isInteger(requestedPage) && requestedPage > 0
            ? requestedPage
            : 1;

    const [meetings, totalPages] = await Promise.all([
        getMeetings(query, currentPage),
        getMeetingsTotalPages(query),
    ]);

    return (
        <main className="mx-auto max-w-4xl px-4 py-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">
                        Sacrament Meetings
                    </h1>
                    <p className="mt-2 text-gray-600">
                        View and manage ward sacrament meetings.
                    </p>
                </div>

                <Link
                    href="/meetings/new"
                    className="inline-flex items-center rounded-lg bg-blue-800 px-5 py-3 font-semibold text-white hover:bg-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                    + Create Meeting
                </Link>
            </div>

            <MeetingSearch />

            {meetings.length > 0 ? (
                meetings.map((meeting) => (
                    <MeetingCard key={meeting.id} meeting={meeting} />
                ))
            ) : (
                <p className="rounded-lg border border-gray-200 bg-gray-50 p-6 text-center text-gray-600">
                    No meetings found. Try another search or create a new meeting.
                </p>
            )}

            <Pagination totalPages={totalPages} />
        </main>
    );
}
