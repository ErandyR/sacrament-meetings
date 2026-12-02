
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";

function HeaderContent() {
    const pathname = usePathname();

    const isHomeActive = pathname === "/";
    const isMeetingsActive = pathname.startsWith("/meetings");

    const baseClass =
        "rounded-md px-3 py-2 font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

    const activeClass =
        "bg-blue-800 text-white underline underline-offset-4";

    const inactiveClass =
        "text-white hover:bg-blue-500 hover:text-white";

    return (
        <nav
            aria-label="Primary"
            className="max-w-4xl mx-auto px-4 flex justify-center gap-4"
        >
            <Link
                href="/"
                className={`${baseClass} ${isHomeActive ? activeClass : inactiveClass}`}
                aria-current={isHomeActive ? "page" : undefined}
            >
                Home
            </Link>

            <Link
                href="/meetings"
                className={`${baseClass} ${isMeetingsActive ? activeClass : inactiveClass}`}
                aria-current={isMeetingsActive ? "page" : undefined}
            >
                Meetings
            </Link>
        </nav>
    );
}

export default function Header() {
    return (
        <header className="bg-blue-900 text-white py-5 shadow-md">
            <div
                id="header-title"
                className="text-2xl font-bold text-center mb-3"
            >
                Ward Xicohtzinco
            </div>

            <Suspense
                fallback={
                    <nav
                        aria-label="Primary"
                        className="h-10 max-w-4xl mx-auto"
                    />
                }
            >
                <HeaderContent />
            </Suspense>
        </header>
    );
}
