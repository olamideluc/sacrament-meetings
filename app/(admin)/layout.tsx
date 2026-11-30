import { signOut } from "@/auth";

interface AdminLayoutProps {
    children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
    return (
        <section>
            <div className="mb-6 flex items-center justify-between border-b border-slate-200 pb-4">
                <div>
                    <h1 className="text-2xl font-bold text-blue-900">
                        Administration
                    </h1>
                    <p className="mt-1 text-sm text-slate-600">
                        Manage sacrament meeting programs.
                    </p>
                </div>

                <form
                    action={async () => {
                        "use server";
                        await signOut({ redirectTo: "/login" });
                    }}
                >
                    <button
                        type="submit"
                        className="rounded-md bg-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-300"
                    >
                        Sign Out
                    </button>
                </form>
            </div>

            {children}
        </section>
    );
}