
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { z } from "zod";
import bcrypt from "bcryptjs";
import { authConfig } from "./auth.config";

export const { handlers, auth, signIn, signOut } = NextAuth({
    ...authConfig,
    providers: [
        Credentials({
            async authorize(credentials) {
                const parsed = z
                    .object({
                        email: z.string().email(),
                        password: z.string().min(6),
                    })
                    .safeParse(credentials);

                if (!parsed.success) return null;

                const { email, password } = parsed.data;

                const bishopricEmail = process.env.BISHOPRIC_EMAIL;
                const passwordHash = process.env.BISHOPRIC_PASSWORD_HASH;

                if (!bishopricEmail || !passwordHash) return null;

                if (email.toLowerCase() !== bishopricEmail.toLowerCase()) {
                    return null;
                }

                const passwordsMatch = await bcrypt.compare(
                    password,
                    passwordHash
                );

                if (!passwordsMatch) return null;

                return {
                    id: bishopricEmail,
                    email: bishopricEmail,
                    name: "Bishopric",
                };
            },
        }),
    ],
});
