'use client';

import Link from 'next/link';
import { useEffect } from 'react';
interface MeetingsErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function MeetingsError({
    error,
    reset,
}: MeetingsErrorProps) {
    useEffect(() => {
        console.error(error);
    }, [error]);
    return (
        <div className="flex min-h-[400px] flex-col items-center justify-center px-6 text-center">
            <h2 className="text-2xl font-bold text-red-700">
                Something went wrong!
            </h2>

            <p className="mt-3 text-slate-600">
                We could not complete your meeting request. Please try again.
            </p>

            <div className="mt-6 flex gap-4">
                <button
                    onClick={reset}
                    className="rounded-md bg-blue-900 px-5 py-2 text-white hover:bg-blue-800"
                >
                    Try Again
                </button>

                <Link
                    href="/meetings"
                    className="rounded-md border border-slate-300 px-5 py-2 text-slate-700 hover:bg-slate-100"
                >
                    Back to Meetings
                </Link>
            </div>
        </div>
    );
}