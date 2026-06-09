"use client";

import { Search, Filter, Eye, Truck, PackageCheck, CornerUpLeft, MoreVertical, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { mockOrders } from "@/lib/mock-data";

export default function AdminOrders() {
    
    const getStatusStyle = (status: string) => {
        switch(status) {
            case "Delivered": return "bg-emerald-50 text-emerald-700 border-emerald-200";
            case "Shipped": return "bg-blue-50 text-blue-700 border-blue-200";
            case "Packed": return "bg-indigo-50 text-indigo-700 border-indigo-200";
            case "Returned": return "bg-red-50 text-red-700 border-red-200";
            default: return "bg-zinc-100 text-zinc-700 border-zinc-200";
        }
    };

    const getTimelineProgress = (timeline: string[]) => {
        const totalSteps = 5; // Placed, Confirmed, Packed, Shipped, Delivered
        let currentStep = timeline.length;
        if(timeline.includes("Returned")) currentStep = 5; // Max out progress bar but make it red
        return (currentStep / totalSteps) * 100;
    };

    return (
        <div className="space-y-8 max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex flex-col gap-2">
                    <h1 className="text-2xl font-bold text-[#1a1a1a]">Order Management</h1>
                    <p className="text-zinc-400 text-sm">Track shipments, process returns, and manage order lifecycles.</p>
                </div>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white p-5 rounded-2xl border border-zinc-100 shadow-sm flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600"><Truck className="w-5 h-5"/></div>
                    <div>
                        <p className="text-xs font-bold text-zinc-500 uppercase">To Ship</p>
                        <h4 className="text-xl font-bold text-[#1a1a1a]">45</h4>
                    </div>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-zinc-100 shadow-sm flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600"><PackageCheck className="w-5 h-5"/></div>
                    <div>
                        <p className="text-xs font-bold text-zinc-500 uppercase">To Pack</p>
                        <h4 className="text-xl font-bold text-[#1a1a1a]">128</h4>
                    </div>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-red-100 bg-red-50/30 shadow-sm flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center text-red-600"><CornerUpLeft className="w-5 h-5"/></div>
                    <div>
                        <p className="text-xs font-bold text-red-500 uppercase">Returns</p>
                        <h4 className="text-xl font-bold text-red-900">12</h4>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm overflow-hidden p-6">
                {/* Toolbar */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
                    <div className="flex items-center gap-4 w-full md:w-auto">
                        <div className="relative w-full md:w-80">
                            <Search className="w-4 h-4 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2" />
                            <input type="text" placeholder="Search by Order ID or Customer..." className="w-full bg-zinc-50 border border-zinc-100 rounded-xl py-2.5 pl-11 pr-4 text-sm font-medium focus:outline-none focus:ring-2 ring-primary/20" />
                        </div>
                        <Button variant="outline" className="rounded-xl px-4 hidden md:flex items-center text-zinc-600 font-bold border-zinc-200">
                            <Calendar className="w-4 h-4 mr-2 text-zinc-400" /> Date Range
                        </Button>
                    </div>
                    
                    <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
                        <Button variant="outline" className="rounded-xl whitespace-nowrap text-zinc-600 bg-zinc-50 border-zinc-200 font-bold">All Orders</Button>
                        <Button variant="ghost" className="rounded-xl whitespace-nowrap text-zinc-500 font-bold">Unfulfilled</Button>
                        <Button variant="ghost" className="rounded-xl whitespace-nowrap text-zinc-500 font-bold">Returns</Button>
                        <Button variant="outline" className="rounded-xl whitespace-nowrap ml-auto md:ml-2 font-bold border-zinc-200">
                            <Filter className="w-4 h-4 mr-2 text-zinc-400" /> Filter
                        </Button>
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-[10px] text-zinc-400 uppercase tracking-widest border-b border-zinc-100">
                            <tr>
                                <th className="pb-4 font-bold pl-4">Order ID</th>
                                <th className="pb-4 font-bold">Date</th>
                                <th className="pb-4 font-bold">Customer</th>
                                <th className="pb-4 font-bold">Items</th>
                                <th className="pb-4 font-bold">Total</th>
                                <th className="pb-4 font-bold">Payment</th>
                                <th className="pb-4 font-bold">Fulfillment Status</th>
                                <th className="pb-4 font-bold text-right pr-4">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-100">
                            {mockOrders.map((order) => (
                                <tr key={order.id} className="hover:bg-zinc-50/50 transition-colors group">
                                    <td className="py-4 pl-4 font-mono font-bold text-primary">{order.id}</td>
                                    <td className="py-4 text-zinc-500 font-medium">{order.date}</td>
                                    <td className="py-4 font-bold text-[#1a1a1a]">{order.customer}</td>
                                    <td className="py-4 font-bold text-zinc-600">{order.items} <span className="font-normal text-zinc-400 text-xs">items</span></td>
                                    <td className="py-4 font-bold text-[#1a1a1a]">₹{order.total.toLocaleString()}</td>
                                    <td className="py-4">
                                        <span className={`text-xs font-bold px-2 py-1 rounded border ${order.payment === 'COD' ? 'bg-amber-50 text-amber-700 border-amber-200' : 'bg-green-50 text-green-700 border-green-200'}`}>{order.payment}</span>
                                    </td>
                                    <td className="py-4">
                                        <div className="flex flex-col gap-2">
                                            <Badge variant="outline" className={getStatusStyle(order.status)}>{order.status}</Badge>
                                            <div className="w-32 h-1.5 bg-zinc-100 rounded-full overflow-hidden">
                                                <div className={`h-full ${order.status === 'Returned' ? 'bg-red-500' : 'bg-primary'} rounded-full`} style={{ width: `${getTimelineProgress(order.timeline)}%` }}></div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-4 pr-4 text-right flex items-center justify-end gap-2">
                                        <Button variant="ghost" size="icon" className="h-8 w-8 text-primary bg-primary/5 hover:bg-primary/10 rounded-lg">
                                            <Eye className="w-4 h-4" />
                                        </Button>
                                        <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-400 hover:text-zinc-900 rounded-lg">
                                            <MoreVertical className="w-4 h-4" />
                                        </Button>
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
