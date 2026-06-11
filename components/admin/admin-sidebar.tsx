"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    LayoutDashboard, ShoppingBag, Users, Ticket, LayoutGrid, CreditCard, Award,
    PlusCircle, Image as ImageIcon, List, Star, ShieldCheck, Settings, LogOut,
    ShoppingCart, ExternalLink, Store, Megaphone, Package, FileText, X
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAdmin } from "@/context/AdminContext";
import Image from "next/image";

const menuGroups = [
    {
        label: "Main menu",
        items: [
            { icon: LayoutDashboard, label: "Dashboard", href: "/admin/dashboard" },
            { icon: ShoppingBag, label: "Orders", href: "/admin/orders" },
            { icon: Users, label: "Customers", href: "/admin/customers" },
            { icon: LayoutGrid, label: "Categories", href: "/admin/categories" },
        ]
    },
    {
        label: "Catalog",
        items: [
            { icon: List, label: "Products", href: "/admin/products" },
            { icon: Star, label: "Reviews", href: "/admin/reviews" },
        ]
    },
    {
        label: "Growth & Content",
        items: [
            { icon: ImageIcon, label: "Banners", href: "/admin/banners" },
            { icon: FileText, label: "Content", href: "/admin/content" },
            { icon: Ticket, label: "Coupons", href: "/admin/coupons" },
            { icon: Megaphone, label: "Notifications", href: "/admin/notifications" },
        ]
    }
];

export default function AdminSidebar() {
    const pathname = usePathname();
    const router = useRouter();
    const { isSidebarOpen, setSidebarOpen } = useAdmin();

    return (
        <>
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/20 backdrop-blur-[1px] md:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            <aside className={cn(
                "fixed inset-y-0 left-0 z-50 flex h-dvh w-[82vw] max-w-[19rem] flex-col border-r border-primary/20 bg-primary shadow-2xl transition-transform duration-300 ease-in-out md:w-64 md:max-w-none md:translate-x-0 md:shadow-none",
                isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
            )}>
                <div className="flex h-16 items-center justify-between px-4 sm:px-5 md:h-20 md:px-6">
                    <div className="flex items-center gap-3 w-full">
                        <div className="rounded-xl bg-white/10 p-2">
                            <Store className="h-5 w-5 text-white" />
                        </div>
                        <h1 className="text-lg font-bold tracking-tight text-white sm:text-xl">
                            E-Store
                        </h1>
                    </div>
                    <button
                        type="button"
                        onClick={() => setSidebarOpen(false)}
                        className="rounded-full p-2 text-white/70 transition-colors hover:bg-white/10 md:hidden"
                        aria-label="Close sidebar"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                <nav className="grow w-full space-y-5 overflow-y-auto px-3 pb-5 sm:px-4 custom-scrollbar">
                    {menuGroups.map((group, gIdx) => (
                        <div key={gIdx} className="space-y-1">
                            <p className="mb-3 px-3 text-[11px] font-medium text-white/50 sm:px-4">
                                {group.label}
                            </p>
                            {group.items.map((item) => {
                                const isActive = pathname === item.href;
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        onClick={() => setSidebarOpen(false)}
                                        className={cn(
                                            "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors sm:px-4",
                                            isActive
                                                ? "bg-white text-primary shadow-sm"
                                                : "text-white/70 hover:bg-white/10 hover:text-white"
                                        )}
                                    >
                                        <item.icon className={cn("h-4 w-4 transition-colors", isActive ? "text-primary" : "text-white/60 group-hover:text-white")} />
                                        {item.label}
                                    </Link>
                                );
                            })}
                        </div>
                    ))}
                </nav>

                <div className="space-y-2 border-t border-white/10 p-3 sm:p-4">
                    <div className="group flex cursor-pointer items-center justify-between rounded-lg p-2 transition-colors hover:bg-white/5">
                        <div className="flex items-center gap-3">
                            <div className="relative h-9 w-9 overflow-hidden rounded-full border border-white/10 bg-white/20">
                                <Image src="/hero-tailor.png" alt="Profile" fill className="object-cover" />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-sm font-bold leading-tight text-white">Admin Manager</span>
                                <span className="text-[10px] font-bold uppercase tracking-wider text-white/50">E-Store</span>
                            </div>
                        </div>
                        <LogOut className="h-4 w-4 text-white/40 group-hover:text-white" />
                    </div>
                    
                    <button className="flex w-full items-center justify-between rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-white/80 shadow-sm transition-colors hover:bg-white/10">
                        <div className="flex items-center gap-2">
                            <LayoutGrid className="h-4 w-4 text-white/70" />
                            Your Shop
                        </div>
                        <ExternalLink className="h-4 w-4 text-white/40" />
                    </button>
                </div>
            </aside>
        </>
    );
}
