"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";

export function MeetingSearch() {
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const { push } = useRouter();

    const handleSearch = useDebouncedCallback((term: string) => {
        const params = new URLSearchParams(searchParams.toString());

        params.set("page", "1");

        if (term) {
            params.set("query", term);
        } else {
            params.delete("query");
        }

        push(`${pathname}?${params.toString()}`);
    }, 300);

    return (
        <div className="mb-6">
            <input
                type="search"
                placeholder="Search by speaker, presiding, conducting, or meeting type..."
                defaultValue={searchParams.get("query")?.toString()}
                onChange={(event) => handleSearch(event.target.value)}
                aria-label="Search meetings"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-800 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
        </div>
    );
}