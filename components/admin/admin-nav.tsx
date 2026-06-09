"use client";

import { Bell, Search, Menu, SearchIcon } from "lucide-react";
import { useAdmin } from "@/context/AdminContext";

export default function AdminNav() {
    const { toggleSidebar } = useAdmin();

    return (
        <header className="h-20 bg-white border-b border-zinc-200 flex items-center justify-between px-6 md:px-8 sticky top-0 z-40">
            <div className="flex items-center gap-4 flex-1">
                <button
                    onClick={toggleSidebar}
                    className="md:hidden p-2 text-zinc-500 hover:bg-zinc-50 rounded-lg transition-colors"
                >
                    <Menu className="w-6 h-6" />
                </button>

                <div className="hidden sm:flex items-center gap-3 bg-zinc-50/80 px-4 py-2.5 rounded-lg w-full max-w-md border border-zinc-100">
                    <SearchIcon className="w-4 h-4 text-zinc-400 flex-shrink-0" />
                    <input
                        type="text"
                        placeholder="Search data, users, or reports..."
                        className="bg-transparent border-none outline-none text-sm text-zinc-600 placeholder:text-zinc-400 w-full font-medium"
                    />
                </div>
                {/* Mobile search icon only */}
                <button className="sm:hidden p-2 text-zinc-500 hover:bg-zinc-50 rounded-lg">
                    <Search className="w-5 h-5" />
                </button>
            </div>

            <div className="flex items-center gap-2 md:gap-4">
                <button className="p-2.5 rounded-lg text-zinc-500 hover:bg-zinc-50 transition-colors relative">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-emerald-500 rounded-full border-2 border-white"></span>
                </button>
            </div>
        </header>
    );
}
