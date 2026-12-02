
import Link from 'next/link';

export default function EditMeetingNotFound() {
    return (
        <main className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-12 text-center">
            <p className="text-6xl font-bold text-blue-800">404</p>

            <h1 className="mt-4 text-3xl font-bold text-gray-900">
                Meeting Not Found
            </h1>

            <p className="mt-4 text-gray-600">
                The meeting you are trying to edit does not exist
                or may have been deleted.
            </p>

            <Link
                href="/meetings"
                className="mt-8 rounded-lg bg-blue-800 px-5 py-3 font-semibold text-white hover:bg-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
                Back to Meetings
            </Link>
        </main>
    );
}
