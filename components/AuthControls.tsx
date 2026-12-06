
import Link from "next/link";
import { auth } from "@/auth";
import LogoutButton from "@/components/logout-button";

export default async function AuthControls() {
    const session = await auth();

    return (
        <div className="flex justify-end max-w-4xl mx-auto px-4 pb-3">
            {session?.user ? (
                <LogoutButton />
            ) : (
                <Link
                    href="/login"
                    className="rounded-md px-3 py-2 font-medium text-white hover:bg-blue-500"
                >
                    Bishopric Login
                </Link>
            )}
        </div>
    );
}
