"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

interface PaginationProps {
    totalPages: number;
}

export default function Pagination({ totalPages }: PaginationProps) {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams.get("page")) || 1;

    function createPageURL(page: number) {
        const params = new URLSearchParams(searchParams.toString());

        params.set("page", String(page));

        return `${pathname}?${params.toString()}`;
    }

    if (totalPages <= 1) {
        return null;
    }

    return (
        <nav
            aria-label="Meetings pagination"
            className="mt-8 flex items-center justify-center gap-4"
        >
            {currentPage > 1 && (
                <Link
                    href={createPageURL(currentPage - 1)}
                    className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-blue-900 hover:bg-blue-50"
                >
                    Previous
                </Link>
            )}

            <span className="text-sm text-slate-600" aria-live="polite">
                Page {currentPage} of {totalPages}
            </span>

            {currentPage < totalPages && (
                <Link
                    href={createPageURL(currentPage + 1)}
                    className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-blue-900 hover:bg-blue-50"
                >
                    Next
                </Link>
            )}
        </nav>
    );
}