import MeetingCard from "@/components/MeetingCard";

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
        <div>
            <MeetingSearch />
            {meetings.map((m) => (
                <MeetingCard key={m.id} meeting={m} />
            ))}
            <Pagination totalPages={totalPages} />
        </div>
    );
}