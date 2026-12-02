'use client';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';

export function Pagination({ totalPages }: { totalPages: number }) {
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const requestedPage = Number(searchParams.get('page'));
    const currentPage =
        Number.isInteger(requestedPage) && requestedPage > 0
            ? requestedPage
            : 1;

    function createPageURL(page: number) {
        const params = new URLSearchParams(searchParams);
        params.set('page', String(page));
        return `${pathname}?${params.toString()}`;
    }

    // Do not display pagination when there are no results
    if (totalPages <= 0) {
        return null;
    }


    return (
        <nav
            aria-label="Pagination"
            className="mt-8 flex items-center justify-center gap-6 border-t border-gray-200 pt-6"
        >
            {currentPage > 1 && (
                <Link
                    href={createPageURL(currentPage - 1)}
                    className="rounded-md px-4 py-2 font-medium text-blue-700 transition-colors hover:bg-blue-50 hover:text-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                    Previous
                </Link>
            )}

            <span className="text-sm font-medium text-gray-700">
                Page {currentPage} of {totalPages}
            </span>

            {currentPage < totalPages && (
                <Link
                    href={createPageURL(currentPage + 1)}
                    className="rounded-md px-4 py-2 font-medium text-blue-700 transition-colors hover:bg-blue-50 hover:text-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                    Next
                </Link>
            )}
        </nav>
    );

}