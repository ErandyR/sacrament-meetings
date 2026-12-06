
import { signOut } from "@/auth";

export default function LogoutButton() {
    return (
        <form
            action={async () => {
                "use server";
                await signOut({ redirectTo: "/login" });
            }}
        >
            <button
                type="submit"
                className="rounded-md border px-4 py-2 text-sm font-medium hover:bg-gray-100"
            >
                Log out
            </button>
        </form>
    );
}
