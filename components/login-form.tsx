
"use client";

import { authenticate } from "@/lib/actions";
import { useActionState } from "react";

export default function LoginForm() {
    const [errorMessage, formAction, isPending] = useActionState(
        authenticate,
        undefined
    );

    return (
        <form action={formAction} className="space-y-6">
            <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium">
                    Email
                </label>
                <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    required
                    className="w-full rounded-md border p-3"
                />
            </div>

            <div>
                <label htmlFor="password" className="mb-2 block text-sm font-medium">
                    Password
                </label>
                <input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="Enter your password"
                    required
                    minLength={6}
                    className="w-full rounded-md border p-3"
                />
            </div>

            <button
                type="submit"
                disabled={isPending}
                className="w-full rounded-md bg-blue-600 p-3 font-medium text-white disabled:opacity-50"
            >
                {isPending ? "Signing in..." : "Log in"}
            </button>

            {errorMessage && (
                <p className="text-sm text-red-600" aria-live="polite">
                    {errorMessage}
                </p>
            )}
        </form>
    );
}
