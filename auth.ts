import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { compare } from "bcryptjs";

export const { handlers, auth, signIn, signOut } = NextAuth({
    secret: process.env.AUTH_SECRET,

    pages: {
        signIn: "/login",
    },

    session: {
        strategy: "jwt",
    },

    providers: [
        Credentials({
            credentials: {
                email: {
                    label: "Email",
                    type: "email",
                },
                password: {
                    label: "Password",
                    type: "password",
                },
            },

            async authorize(credentials) {
                const email = credentials?.email;
                const password = credentials?.password;

                if (
                    typeof email !== "string" ||
                    typeof password !== "string"
                ) {
                    return null;
                }

                const bishopricEmail = process.env.BISHOPRIC_EMAIL;
                const passwordHash = process.env.BISHOPRIC_PASSWORD_HASH;

                if (!bishopricEmail || !passwordHash) {
                    throw new Error(
                        "Bishopric authentication is not configured."
                    );
                }

                const emailMatches =
                    email.trim().toLowerCase() === bishopricEmail.trim().toLowerCase();

                const isValidPassword = await compare(
                    password,
                    passwordHash
                );


                if (!emailMatches || !isValidPassword) {
                    return null;
                }

                return {
                    id: bishopricEmail,
                    name: "Bishopric Administrator",
                    email: bishopricEmail,
                };
            },
        }),
    ],
});