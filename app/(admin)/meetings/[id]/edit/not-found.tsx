import Link from 'next/link';

export default function MeetingNotFound() {
    return (
        <div className="flex min-h-[400px] flex-col items-center justify-center px-6 text-center">
            <h2 className="text-2xl font-bold text-blue-900">
                Meeting Not Found
            </h2>

            <p className="mt-3 text-slate-600">
                Sorry, the meeting you are looking for does not exist
                or may have been deleted.
            </p>

            <Link
                href="/meetings"
                className="mt-6 rounded-md bg-blue-900 px-5 py-2 font-medium text-white transition-colors hover:bg-blue-800"
            >
                Back to Meetings
            </Link>
        </div>
    );
}