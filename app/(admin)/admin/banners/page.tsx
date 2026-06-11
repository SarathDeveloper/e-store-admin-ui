"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Plus, Search, Trash2, GripVertical } from "lucide-react";
import { useBanners } from "@/context/BannerContext";
import { useAlert } from "@/context/AlertContext";

export default function BannersPage() {
    const { banners, deleteBanner, updateBanner } = useBanners();
    const { showAlert } = useAlert();
    const [searchQuery, setSearchQuery] = useState("");

    const filteredBanners = banners.filter(b => 
        b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        b.placement.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleDelete = (id: string) => {
        if (confirm("Are you sure you want to delete this banner?")) {
            deleteBanner(id);
            showAlert("Banner deleted.", "info");
        }
    };

    const toggleStatus = (id: string, currentStatus: string) => {
        const newStatus = currentStatus === "Active" ? "Inactive" : "Active";
        updateBanner(id, { status: newStatus });
        showAlert(`Banner status changed to ${newStatus}.`, "success");
    };

    return (
        <div className="space-y-6 max-w-7xl mx-auto pb-10">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-[#1a1a1a]">Banner Management</h1>
                    <p className="text-sm text-zinc-500 mt-1">Manage homepage and promotional banners.</p>
                </div>
                <Link href="/admin/banners/add" className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-indigo-700">
                    <Plus className="h-4 w-4" />
                    Add Banner
                </Link>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white shadow-sm overflow-hidden">
                <div className="p-4 border-b border-zinc-200 flex flex-col sm:flex-row gap-4 items-center justify-between">
                    <div className="relative w-full sm:max-w-md">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                        <input
                            type="text"
                            placeholder="Search banners..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full rounded-lg border border-zinc-200 bg-zinc-50 py-2 pl-10 pr-4 text-sm outline-none transition-all focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-zinc-600">
                        <thead className="bg-zinc-50 text-xs uppercase tracking-wider text-zinc-500 border-b border-zinc-200">
                            <tr>
                                <th className="w-12 px-4 py-3 text-center">Order</th>
                                <th className="px-4 py-3 font-semibold">Banner Image</th>
                                <th className="px-4 py-3 font-semibold">Details</th>
                                <th className="px-4 py-3 font-semibold">Placement</th>
                                <th className="px-4 py-3 font-semibold">Status</th>
                                <th className="px-4 py-3 font-semibold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-200 bg-white">
                            {filteredBanners.map((banner) => (
                                <tr key={banner.id} className="hover:bg-zinc-50 transition-colors">
                                    <td className="px-4 py-4 text-center text-zinc-400 cursor-move">
                                        <GripVertical className="h-4 w-4 mx-auto" />
                                    </td>
                                    <td className="px-4 py-4">
                                        <div className="relative h-16 w-32 overflow-hidden rounded-lg border border-zinc-200 bg-zinc-100">
                                            <Image src={banner.image || '/images/placeholder.png'} alt={banner.title} fill className="object-cover" />
                                        </div>
                                    </td>
                                    <td className="px-4 py-4">
                                        <p className="font-bold text-[#1a1a1a]">{banner.title}</p>
                                        <p className="text-xs text-zinc-500 mt-0.5">{banner.subtitle}</p>
                                        <div className="flex items-center gap-3 mt-2 text-[11px] font-medium text-zinc-400">
                                            <span>Clicks: {banner.clicks}</span>
                                            <span>CVR: {banner.conversion}</span>
                                        </div>
                                    </td>
                                    <td className="px-4 py-4 font-medium text-zinc-700">{banner.placement}</td>
                                    <td className="px-4 py-4">
                                        <button 
                                            onClick={() => toggleStatus(banner.id, banner.status)}
                                            className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-bold uppercase tracking-wide transition-colors ${
                                                banner.status === 'Active' ? 'bg-green-100 text-green-700 hover:bg-red-100 hover:text-red-700' : 'bg-amber-100 text-amber-700 hover:bg-green-100 hover:text-green-700'
                                            }`}
                                            title="Click to toggle status"
                                        >
                                            {banner.status}
                                        </button>
                                    </td>
                                    <td className="px-4 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button onClick={() => handleDelete(banner.id)} className="p-1.5 text-zinc-400 hover:text-red-600 rounded-md hover:bg-red-50 transition-colors"><Trash2 className="h-4 w-4" /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {filteredBanners.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="px-4 py-8 text-center text-zinc-500">
                                        No banners found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
