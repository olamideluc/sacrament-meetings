import { signIn } from "@/auth";
import { AuthError } from "next-auth";
import { redirect } from "next/navigation";
export const instant = false;
import type { Metadata } from "next";
export const metadata: Metadata = {
    title: "Bishopric Sign In",
    description:
        "Sign in securely to manage sacrament meeting programs.",
    robots: {
        index: false,
        follow: false,
    },
};

async function authenticate(formData: FormData) {
    "use server";

    try {
        await signIn("credentials", {
            email: formData.get("email"),
            password: formData.get("password"),
            redirectTo: "/meetings/new",
        });
    } catch (error) {
        if (error instanceof AuthError) {
            redirect("/login?error=invalid");
        }

        throw error;
    }
}

export default async function LoginPage({
    searchParams,
}: {
    searchParams: Promise<{ error?: string }>;
}) {
    const { error } = await searchParams;

    return (
        <section className="mx-auto max-w-md rounded-lg border border-slate-200 bg-white p-8 shadow-sm">
            <h1 className="mb-2 text-2xl font-bold text-blue-900">
                Bishopric Sign In
            </h1>

            <p className="mb-6 text-sm text-slate-600">
                Sign in to manage sacrament meeting programs.
            </p>

            {error === "invalid" && (
                <p
                    role="alert"
                    className="mb-4 rounded-md bg-red-50 p-3 text-sm text-red-700"
                >
                    Invalid email or password. Please try again.
                </p>
            )}

            <form action={authenticate} className="space-y-4">
                <div>
                    <label
                        htmlFor="email"
                        className="mb-1 block text-sm font-medium text-slate-700"
                    >
                        Email
                    </label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="username"
                        className="w-full rounded-md border border-slate-300 px-3 py-2"
                    />
                </div>

                <div>
                    <label
                        htmlFor="password"
                        className="mb-1 block text-sm font-medium text-slate-700"
                    >
                        Password
                    </label>
                    <input
                        id="password"
                        name="password"
                        type="password"
                        required
                        autoComplete="off"
                        className="w-full rounded-md border border-slate-300 px-3 py-2"
                    />
                </div>

                <button
                    type="submit"
                    className="w-full rounded-md bg-blue-900 px-4 py-2 font-semibold text-white hover:bg-blue-800"
                >
                    Sign In
                </button>
            </form>
        </section>
    );
}