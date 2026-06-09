"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
    LayoutDashboard, ShoppingBag, Users, Ticket, LayoutGrid, CreditCard, Award,
    PlusCircle, Image as ImageIcon, List, Star, ShieldCheck, Settings, LogOut,
    ShoppingCart, ExternalLink, Store, Megaphone, Package, FileText
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAdmin } from "@/context/AdminContext";
import Image from "next/image";

const menuGroups = [
    {
        label: "Main menu",
        items: [
            { icon: LayoutDashboard, label: "Dashboard", href: "/admin/dashboard" },
            { icon: ShoppingBag, label: "Order Management", href: "/admin/orders" },
            { icon: Users, label: "Customers", href: "/admin/customers" },
            { icon: CreditCard, label: "Transaction", href: "/admin/transaction" },
        ]
    },
    {
        label: "Product & Inventory",
        items: [
            { icon: PlusCircle, label: "Add Products", href: "/admin/products/add" },
            { icon: List, label: "Product List", href: "/admin/products" },
            { icon: LayoutGrid, label: "Categories", href: "/admin/categories" },
            { icon: Package, label: "Inventory Ledger", href: "/admin/inventory" },
            { icon: Star, label: "Reviews", href: "/admin/reviews" },
        ]
    },
    {
        label: "Growth",
        items: [
            { icon: Megaphone, label: "Marketing CMS", href: "/admin/marketing" },
            { icon: Ticket, label: "Coupon Code", href: "/admin/coupons" },
            { icon: Award, label: "Brand", href: "/admin/brands" },
            { icon: FileText, label: "Reports", href: "/admin/reports" },
        ]
    },
    {
        label: "System",
        items: [
            { icon: ShieldCheck, label: "Admin role", href: "/admin/roles" },
            { icon: Settings, label: "Control Authority", href: "/admin/settings" },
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
                    className="fixed inset-0 bg-black/20 z-40 md:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            <aside className={cn(
                "w-64 bg-primary border-r border-primary/20 h-screen fixed left-0 top-0 flex flex-col z-50 transition-transform duration-300 ease-in-out md:translate-x-0",
                isSidebarOpen ? "translate-x-0" : "-translate-x-full"
            )}>
                {/* Logo Section */}
                <div className="h-20 flex items-center px-6">
                    <div className="flex items-center gap-3 w-full">
                        <div className="bg-white/10 p-2 rounded-xl">
                            <Store className="w-5 h-5 text-white" />
                        </div>
                        <h1 className="text-xl font-bold text-white tracking-tight">
                            E-Store
                        </h1>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="grow w-full px-4 overflow-y-auto space-y-6 pb-6 custom-scrollbar">
                    {menuGroups.map((group, gIdx) => (
                        <div key={gIdx} className="space-y-1">
                            <p className="px-4 text-[11px] font-medium text-white/50 mb-3">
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
                                            "flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors text-sm font-medium group",
                                            isActive
                                                ? "bg-white text-primary shadow-sm"
                                                : "text-white/70 hover:bg-white/10 hover:text-white"
                                        )}
                                    >
                                        <item.icon className={cn("w-4 h-4 transition-colors", isActive ? "text-primary" : "text-white/60 group-hover:text-white")} />
                                        {item.label}
                                    </Link>
                                );
                            })}
                        </div>
                    ))}
                </nav>

                {/* Bottom Profile Section */}
                <div className="p-4 border-t border-white/10 space-y-2">
                    <div className="flex items-center justify-between p-2 hover:bg-white/5 rounded-lg cursor-pointer transition-colors group">
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full bg-white/20 overflow-hidden relative border border-white/10">
                                <Image src="/hero-tailor.png" alt="Profile" fill className="object-cover" />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-sm font-bold text-white leading-tight">Admin Manager</span>
                                <span className="text-[10px] text-white/50 uppercase tracking-wider font-bold">E-Store</span>
                            </div>
                        </div>
                        <LogOut className="w-4 h-4 text-white/40 group-hover:text-white" />
                    </div>
                    
                    <button className="w-full flex items-center justify-between px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-sm font-medium text-white/80 hover:bg-white/10 transition-colors shadow-sm">
                        <div className="flex items-center gap-2">
                            <LayoutGrid className="w-4 h-4 text-white/70" />
                            Your Shop
                        </div>
                        <ExternalLink className="w-4 h-4 text-white/40" />
                    </button>
                </div>
            </aside>
        </>
    );
}
