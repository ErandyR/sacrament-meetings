
'use client';

import { useEffect } from 'react';
import Link from 'next/link';

interface ErrorPageProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function ErrorPage({
    error,
    reset,
}: ErrorPageProps) {
    useEffect(() => {
        console.error('Application error:', error);
    }, [error]);

    return (
        <main className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-12 text-center">
            <h1 className="text-3xl font-bold text-gray-900">
                Something went wrong!
            </h1>

            <p className="mt-4 text-gray-600">
                An unexpected error occurred while loading this page.
                Please try again.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
                <button
                    type="button"
                    onClick={() => reset()}
                    className="rounded-lg bg-blue-800 px-5 py-3 font-semibold text-white hover:bg-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                    Try Again
                </button>

                <Link
                    href="/meetings"
                    className="rounded-lg border border-gray-300 px-5 py-3 font-semibold text-gray-700 hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                    Back to Meetings
                </Link>
            </div>
        </main>
    );
}
