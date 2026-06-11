"use client";

import { useState } from "react";
import { Search, Plus, Trash2, Tag, Percent, ArrowUpRight } from "lucide-react";
import { useCoupons } from "@/context/CouponContext";
import { useAlert } from "@/context/AlertContext";

export default function CouponsPage() {
    const { coupons, deleteCoupon, updateCoupon } = useCoupons();
    const { showAlert } = useAlert();
    const [searchQuery, setSearchQuery] = useState("");

    const filteredCoupons = coupons.filter(c => 
        c.code.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleDelete = (id: string) => {
        if (confirm("Are you sure you want to delete this coupon?")) {
            deleteCoupon(id);
            showAlert("Coupon deleted.", "info");
        }
    };

    const toggleStatus = (id: string, currentStatus: string) => {
        const newStatus = currentStatus === "Active" ? "Expired" : "Active";
        updateCoupon(id, { status: newStatus });
        showAlert(`Coupon status changed to ${newStatus}.`, "success");
    };

    return (
        <div className="space-y-6 max-w-7xl mx-auto pb-10">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-[#1a1a1a]">Coupon Management</h1>
                    <p className="text-sm text-zinc-500 mt-1">Create and track discount codes and promotions.</p>
                </div>
                <button className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-indigo-700">
                    <Plus className="h-4 w-4" />
                    Create Coupon
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white border border-zinc-200 rounded-xl p-4 shadow-sm flex items-start justify-between">
                    <div>
                        <p className="text-sm font-bold text-zinc-500 uppercase">Active Coupons</p>
                        <h3 className="text-2xl font-bold text-[#1a1a1a] mt-1">{coupons.filter(c => c.status === "Active").length}</h3>
                    </div>
                    <div className="bg-indigo-50 p-2 rounded-lg"><Tag className="w-5 h-5 text-indigo-600" /></div>
                </div>
                <div className="bg-white border border-zinc-200 rounded-xl p-4 shadow-sm flex items-start justify-between">
                    <div>
                        <p className="text-sm font-bold text-zinc-500 uppercase">Total Usage</p>
                        <h3 className="text-2xl font-bold text-[#1a1a1a] mt-1">{coupons.reduce((sum, c) => sum + c.used, 0)}</h3>
                    </div>
                    <div className="bg-green-50 p-2 rounded-lg"><ArrowUpRight className="w-5 h-5 text-green-600" /></div>
                </div>
                <div className="bg-white border border-zinc-200 rounded-xl p-4 shadow-sm flex items-start justify-between">
                    <div>
                        <p className="text-sm font-bold text-zinc-500 uppercase">Total Coupons</p>
                        <h3 className="text-2xl font-bold text-[#1a1a1a] mt-1">{coupons.length}</h3>
                    </div>
                    <div className="bg-amber-50 p-2 rounded-lg"><Percent className="w-5 h-5 text-amber-600" /></div>
                </div>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white shadow-sm overflow-hidden">
                <div className="p-4 border-b border-zinc-200 flex flex-col sm:flex-row gap-4 items-center justify-between">
                    <div className="relative w-full sm:max-w-md">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                        <input
                            type="text"
                            placeholder="Search coupons..."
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
                                <th className="px-4 py-3 font-semibold">Code</th>
                                <th className="px-4 py-3 font-semibold">Type & Value</th>
                                <th className="px-4 py-3 font-semibold">Usage</th>
                                <th className="px-4 py-3 font-semibold">Expiry</th>
                                <th className="px-4 py-3 font-semibold">Status</th>
                                <th className="px-4 py-3 font-semibold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-200 bg-white">
                            {filteredCoupons.map((coupon) => (
                                <tr key={coupon.id} className="hover:bg-zinc-50 transition-colors">
                                    <td className="px-4 py-4">
                                        <div className="flex items-center gap-2">
                                            <Tag className="w-4 h-4 text-zinc-400" />
                                            <span className="font-bold text-[#1a1a1a] uppercase">{coupon.code}</span>
                                        </div>
                                    </td>
                                    <td className="px-4 py-4">
                                        <p className="font-bold text-[#1a1a1a]">{coupon.value}</p>
                                        <p className="text-[10px] text-zinc-500 uppercase mt-0.5">{coupon.type}</p>
                                    </td>
                                    <td className="px-4 py-4">
                                        <div className="w-full max-w-[120px]">
                                            <div className="flex justify-between text-xs mb-1">
                                                <span className="font-bold text-[#1a1a1a]">{coupon.used}</span>
                                                <span className="text-zinc-500">/ {coupon.usageLimit}</span>
                                            </div>
                                            <div className="h-1.5 w-full bg-zinc-100 rounded-full overflow-hidden">
                                                <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${(coupon.used / coupon.usageLimit) * 100}%` }}></div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-4 py-4 text-zinc-500 font-medium">{coupon.expiry}</td>
                                    <td className="px-4 py-4">
                                        <button 
                                            onClick={() => toggleStatus(coupon.id, coupon.status)}
                                            className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-bold uppercase tracking-wide transition-colors ${
                                                coupon.status === 'Active' ? 'bg-green-100 text-green-700 hover:bg-red-100 hover:text-red-700' : 'bg-zinc-100 text-zinc-700 hover:bg-green-100 hover:text-green-700'
                                            }`}
                                        >
                                            {coupon.status}
                                        </button>
                                    </td>
                                    <td className="px-4 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button onClick={() => handleDelete(coupon.id)} className="p-1.5 text-zinc-400 hover:text-red-600 rounded-md hover:bg-red-50 transition-colors"><Trash2 className="h-4 w-4" /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {filteredCoupons.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="px-4 py-8 text-center text-zinc-500">
                                        No coupons found.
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
