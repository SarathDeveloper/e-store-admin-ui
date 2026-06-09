"use client";

import { useState } from "react";
import { mockCoupons } from "@/lib/mock-data";
import { Search, Filter, Plus, Ticket, Percent, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function AdminCoupons() {
    const [searchTerm, setSearchTerm] = useState("");

    const filteredCoupons = mockCoupons.filter(coupon => 
        coupon.code.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex flex-col gap-2">
                    <h1 className="text-2xl font-bold text-[#1a1a1a]">Coupon Codes</h1>
                    <p className="text-zinc-400 text-sm">Manage discount codes and promotional offers.</p>
                </div>
                <Button className="bg-primary text-white rounded-lg px-6 shadow-sm hover:bg-primary/90">
                    <Plus className="w-4 h-4 mr-2" /> Create Coupon
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
                        <Ticket className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-sm font-bold text-zinc-500">Active Coupons</p>
                        <h3 className="text-2xl font-bold text-[#1a1a1a]">12</h3>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center text-green-600">
                        <TrendingUp className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-sm font-bold text-zinc-500">Total Usage</p>
                        <h3 className="text-2xl font-bold text-[#1a1a1a]">1,450</h3>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center text-red-600">
                        <Percent className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-sm font-bold text-zinc-500">Avg. Discount</p>
                        <h3 className="text-2xl font-bold text-[#1a1a1a]">15%</h3>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm overflow-hidden p-6">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
                    <div className="relative w-full sm:w-96">
                        <Search className="w-4 h-4 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2" />
                        <input 
                            type="text" 
                            placeholder="Search by code..." 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-zinc-50 border border-zinc-100 rounded-lg py-2.5 pl-11 pr-4 text-sm outline-none focus:ring-2 ring-primary/20 transition-all" 
                        />
                    </div>
                    <Button variant="outline" className="rounded-lg whitespace-nowrap w-full sm:w-auto text-zinc-600">
                        <Filter className="w-4 h-4 mr-2 text-zinc-500" /> Filter
                    </Button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-zinc-400 uppercase tracking-widest border-b border-zinc-100">
                            <tr>
                                <th className="pb-4 font-bold pl-4">Code</th>
                                <th className="pb-4 font-bold">Type</th>
                                <th className="pb-4 font-bold">Value</th>
                                <th className="pb-4 font-bold">Usage Limit</th>
                                <th className="pb-4 font-bold">Expiry Date</th>
                                <th className="pb-4 font-bold">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-100">
                            {filteredCoupons.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="py-10 text-center text-zinc-400">No coupons found.</td>
                                </tr>
                            ) : filteredCoupons.map((coupon) => (
                                <tr key={coupon.id} className="hover:bg-zinc-50/50 transition-colors group">
                                    <td className="py-4 pl-4 font-mono font-bold text-indigo-600">{coupon.code}</td>
                                    <td className="py-4 font-medium text-zinc-600">{coupon.type}</td>
                                    <td className="py-4 font-bold text-[#1a1a1a]">{coupon.value}</td>
                                    <td className="py-4">
                                        <div className="w-full max-w-[150px]">
                                            <div className="flex justify-between text-[10px] font-bold mb-1">
                                                <span>{coupon.used} Used</span>
                                                <span>{coupon.usageLimit} Limit</span>
                                            </div>
                                            <div className="h-1.5 w-full bg-zinc-100 rounded-full overflow-hidden">
                                                <div className="h-full bg-primary rounded-full" style={{ width: `${(coupon.used / coupon.usageLimit) * 100}%` }}></div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-4 font-medium text-zinc-600">{coupon.expiry}</td>
                                    <td className="py-4">
                                        <Badge variant="outline" className={coupon.status === 'Active' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-600 border-red-200'}>
                                            {coupon.status}
                                        </Badge>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
