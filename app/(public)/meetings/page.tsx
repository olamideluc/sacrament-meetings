import MeetingCard from "@/components/MeetingCard";
import {
    getMeetings,
    getMeetingsTotalPages,
} from "@/lib/meetings-db";
import { MeetingSearch } from "@/components/MeetingSearch";
import { Suspense } from "react";
import Pagination from "@/components/Pagination";
import type { Metadata } from "next";
export const metadata: Metadata = {
    title: "All Meetings",
    description:
        "Browse, search, and view sacrament meeting programs from past and upcoming meetings.",
};

interface MeetingsPageProps {
    searchParams: Promise<{
        query?: string;
        page?: string;
    }>;
}

export default async function MeetingsPage({
    searchParams,
}: MeetingsPageProps) {
    const params = await searchParams;

    const query = params.query || "";
    const currentPage = Number(params.page) || 1;

    const meetings = await getMeetings(query, currentPage);
    const totalPages = await getMeetingsTotalPages(query);

    return (
        <div>
            <div className="mb-6">
                <h2 className="text-2xl font-bold text-blue-900">
                    All Meetings
                </h2>

                <p className="mt-2 text-slate-600">
                    Browse all scheduled meeting programs.
                </p>
                <Suspense fallback={<div className="mb-6 h-12 animate-pulse rounded-lg bg-slate-100" />}>
                    <MeetingSearch />
                </Suspense>
            </div>

            {meetings.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-2">
                    {meetings.map((meeting) => (
                        <MeetingCard key={meeting.id} meeting={meeting} />
                    ))}
                </div>
            ) : (
                <p className="rounded-lg border border-slate-200 bg-white p-6 text-slate-600">
                    No meetings are currently available.
                </p>
            )}
            <Suspense fallback={<div className="mt-8 h-10" />}>
                <Pagination totalPages={totalPages} />
            </Suspense>
        </div>
    );
}