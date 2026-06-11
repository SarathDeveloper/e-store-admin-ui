"use client";

import { Bell, Search, Menu, SearchIcon } from "lucide-react";
import Link from "next/link";
import { useAdmin } from "@/context/AdminContext";
import { useNotifications } from "@/context/NotificationContext";

export default function AdminNav() {
    const { toggleSidebar } = useAdmin();
    const { unreadCount } = useNotifications();

    return (
        <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-zinc-200 bg-white px-4 shadow-sm sm:h-18 sm:px-6 md:h-20 md:px-8">
            <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4">
                <button
                    onClick={toggleSidebar}
                    className="rounded-lg p-2 text-zinc-500 transition-colors hover:bg-zinc-50 md:hidden"
                    aria-label="Open sidebar"
                >
                    <Menu className="h-6 w-6" />
                </button>

                <div className="hidden min-w-0 flex-1 items-center gap-3 rounded-lg border border-zinc-100 bg-zinc-50/80 px-4 py-2.5 sm:flex sm:max-w-md">
                    <SearchIcon className="h-4 w-4 flex-shrink-0 text-zinc-400" />
                    <input
                        type="text"
                        placeholder="Search data, users, or reports..."
                        className="w-full border-none bg-transparent text-sm font-medium text-zinc-600 outline-none placeholder:text-zinc-400"
                    />
                </div>
                <button className="rounded-lg p-2 text-zinc-500 transition-colors hover:bg-zinc-50 sm:hidden" aria-label="Search">
                    <Search className="h-5 w-5" />
                </button>
            </div>

            <div className="flex items-center gap-2 md:gap-4">
                <Link href="/admin/notifications" className="relative rounded-lg p-2.5 text-zinc-500 transition-colors hover:bg-zinc-50" aria-label="Notifications">
                    <Bell className="h-5 w-5" />
                    {unreadCount > 0 && (
                        <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-emerald-500 text-[8px] font-bold text-white">
                            {unreadCount > 9 ? '9+' : unreadCount}
                        </span>
                    )}
                </Link>
            </div>
        </header>
    );
}
