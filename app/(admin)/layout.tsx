interface AdminLayoutProps {
    children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
    return (
        <section>
            <div className="mb-6 border-b border-slate-200 pb-4">
                <h1 className="text-2xl font-bold text-blue-900">
                    Administration
                </h1>

                <p className="mt-1 text-sm text-slate-600">
                    Manage sacrament meeting programs.
                </p>
            </div>

            {children}
        </section>
    );
}