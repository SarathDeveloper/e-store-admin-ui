"use client";

import { mockBanners, mockCoupons } from "@/lib/mock-data";
import { Megaphone, Plus, Image as ImageIcon, Ticket, MousePointerClick, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

export default function AdminMarketing() {
    return (
        <div className="space-y-8 max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex flex-col gap-2">
                    <h1 className="text-2xl font-bold text-[#1a1a1a]">Marketing & Content CMS</h1>
                    <p className="text-zinc-400 text-sm">Manage homepage banners, flash sales, and promotional campaigns.</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" className="rounded-xl font-bold border-zinc-200 text-zinc-700 bg-white shadow-sm hover:bg-zinc-50">
                        <Ticket className="w-4 h-4 mr-2" /> Add Coupon
                    </Button>
                    <Button className="rounded-xl font-bold bg-primary text-white shadow-sm hover:bg-primary/90">
                        <Plus className="w-4 h-4 mr-2" /> New Campaign
                    </Button>
                </div>
            </div>

            {/* Campaign Performance Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600"><Megaphone className="w-6 h-6"/></div>
                    <div>
                        <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Active Campaigns</p>
                        <h4 className="text-2xl font-bold text-[#1a1a1a]">12</h4>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600"><MousePointerClick className="w-6 h-6"/></div>
                    <div>
                        <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Total Banner Clicks</p>
                        <h4 className="text-2xl font-bold text-[#1a1a1a]">45.2K</h4>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600"><TrendingUp className="w-6 h-6"/></div>
                    <div>
                        <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Avg. Conversion</p>
                        <h4 className="text-2xl font-bold text-[#1a1a1a]">4.2%</h4>
                    </div>
                </div>
            </div>

            {/* Homepage Banner Management */}
            <div className="bg-white rounded-3xl border border-zinc-100 shadow-sm p-6 space-y-6">
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold text-[#1a1a1a] flex items-center gap-2">
                        <ImageIcon className="w-5 h-5 text-primary" /> Homepage Banners
                    </h2>
                    <Button variant="ghost" className="text-primary font-bold text-sm hover:bg-primary/5 rounded-lg">Edit Layout</Button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {mockBanners.map(banner => (
                        <div key={banner.id} className="border border-zinc-200 rounded-2xl overflow-hidden group">
                            <div className="relative h-48 bg-zinc-100 w-full">
                                <Image src={banner.image} alt={banner.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                                <div className="absolute bottom-4 left-4 right-4">
                                    <Badge className={`mb-2 font-bold ${banner.status === 'Active' ? 'bg-emerald-500 hover:bg-emerald-600' : 'bg-amber-500 hover:bg-amber-600'}`}>{banner.status}</Badge>
                                    <h3 className="text-xl font-bold text-white shadow-sm">{banner.title}</h3>
                                    <p className="text-xs text-white/80 font-medium">Placement: {banner.placement}</p>
                                </div>
                            </div>
                            <div className="p-4 bg-white flex items-center justify-between">
                                <div className="flex items-center gap-6">
                                    <div>
                                        <p className="text-[10px] text-zinc-400 uppercase font-bold tracking-wider">Clicks</p>
                                        <p className="text-sm font-bold text-zinc-900">{banner.clicks.toLocaleString()}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-zinc-400 uppercase font-bold tracking-wider">Conversion</p>
                                        <p className="text-sm font-bold text-emerald-600">{banner.conversion}</p>
                                    </div>
                                </div>
                                <Button variant="outline" size="sm" className="rounded-lg font-bold">Edit Content</Button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Active Flash Sales & Coupons */}
            <div className="bg-white rounded-3xl border border-zinc-100 shadow-sm overflow-hidden p-6">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-bold text-[#1a1a1a] flex items-center gap-2">
                        <Ticket className="w-5 h-5 text-primary" /> Active Promotional Codes
                    </h2>
                </div>
                
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-[10px] text-zinc-400 uppercase tracking-widest border-b border-zinc-100">
                            <tr>
                                <th className="pb-4 font-bold pl-2">Campaign Code</th>
                                <th className="pb-4 font-bold">Offer Value</th>
                                <th className="pb-4 font-bold">Validity</th>
                                <th className="pb-4 font-bold">Usage / Limit</th>
                                <th className="pb-4 font-bold">Performance</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-100">
                            {mockCoupons.map((coupon) => (
                                <tr key={coupon.id} className="hover:bg-zinc-50/50 transition-colors">
                                    <td className="py-4 pl-2 font-mono font-bold text-[#1a1a1a]">{coupon.code}</td>
                                    <td className="py-4 font-bold text-primary">{coupon.value} {coupon.type === 'Percentage' ? 'Off' : ''}</td>
                                    <td className="py-4 text-zinc-500 font-medium">Until {coupon.expiry}</td>
                                    <td className="py-4">
                                        <div className="font-bold text-zinc-600 mb-1">{coupon.used} <span className="text-zinc-400 font-normal">/ {coupon.usageLimit}</span></div>
                                        <div className="h-1.5 w-24 bg-zinc-100 rounded-full overflow-hidden">
                                            <div className="h-full bg-primary rounded-full" style={{ width: `${(coupon.used / coupon.usageLimit) * 100}%` }}></div>
                                        </div>
                                    </td>
                                    <td className="py-4">
                                        <Badge variant="outline" className={coupon.status === 'Active' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-700 border-red-200'}>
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
