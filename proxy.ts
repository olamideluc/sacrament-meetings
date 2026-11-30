import { auth } from "@/auth";

export default auth((request) => {
    if (!request.auth) {
        const loginUrl = new URL("/login", request.nextUrl);

        loginUrl.searchParams.set(
            "callbackUrl",
            request.nextUrl.pathname
        );

        return Response.redirect(loginUrl);
    }
});

export const config = {
    matcher: [
        "/meetings/new/:path*",
        "/meetings/:id/edit/:path*",
    ],
};