"use client";

import { useAdmin } from "@/context/AdminContext";
import { Search, Filter, CreditCard, ArrowUpRight, CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AdminTransactions() {
    const { orders } = useAdmin();

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex flex-col gap-2">
                    <h1 className="text-2xl font-bold text-[#1a1a1a]">Transactions</h1>
                    <p className="text-zinc-400 text-sm">Monitor all incoming payments and refunds.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm flex flex-col justify-between h-32">
                    <p className="font-bold text-zinc-500 text-sm">Total Processing Volume</p>
                    <div className="flex items-end justify-between">
                        <h2 className="text-3xl font-bold text-[#1a1a1a]">₹4.5M</h2>
                        <span className="text-green-500 flex items-center text-sm font-bold"><ArrowUpRight className="w-4 h-4 mr-0.5" />12.5%</span>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm flex flex-col justify-between h-32">
                    <p className="font-bold text-zinc-500 text-sm">Success Rate</p>
                    <div className="flex items-end justify-between">
                        <h2 className="text-3xl font-bold text-green-600">98.2%</h2>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm flex flex-col justify-between h-32">
                    <p className="font-bold text-zinc-500 text-sm">Avg. Transaction Value</p>
                    <div className="flex items-end justify-between">
                        <h2 className="text-3xl font-bold text-[#1a1a1a]">₹1,250</h2>
                        <span className="text-green-500 flex items-center text-sm font-bold"><ArrowUpRight className="w-4 h-4 mr-0.5" />2.4%</span>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm overflow-hidden p-6">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
                    <div className="relative w-full sm:w-96">
                        <Search className="w-4 h-4 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2" />
                        <input 
                            type="text" 
                            placeholder="Search by transaction ID..." 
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
                                <th className="pb-4 font-bold pl-4">Transaction ID</th>
                                <th className="pb-4 font-bold">Date & Time</th>
                                <th className="pb-4 font-bold">Payment Method</th>
                                <th className="pb-4 font-bold">Amount</th>
                                <th className="pb-4 font-bold">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-100">
                            {orders.map((order, i) => (
                                <tr key={order.id} className="hover:bg-zinc-50/50 transition-colors">
                                    <td className="py-4 pl-4 font-mono font-bold text-zinc-600">TXN-{Math.floor(Math.random() * 100000000)}</td>
                                    <td className="py-4 text-zinc-500 font-medium">{order.date} <span className="text-[10px] text-zinc-400 ml-1">14:30</span></td>
                                    <td className="py-4">
                                        <div className="flex items-center gap-2">
                                            <div className="p-1.5 rounded bg-blue-50 text-blue-600"><CreditCard className="w-3 h-3"/></div>
                                            <span className="font-bold text-zinc-700">{i % 2 === 0 ? 'Visa **** 4242' : 'UPI - Google Pay'}</span>
                                        </div>
                                    </td>
                                    <td className="py-4 font-bold text-[#1a1a1a]">₹{order.total}</td>
                                    <td className="py-4">
                                        {i % 5 === 0 ? (
                                            <div className="flex items-center gap-1.5 text-red-600 font-bold text-xs bg-red-50 w-fit px-2.5 py-1 rounded-md border border-red-200">
                                                <XCircle className="w-3.5 h-3.5" /> Failed
                                            </div>
                                        ) : (
                                            <div className="flex items-center gap-1.5 text-green-700 font-bold text-xs bg-green-50 w-fit px-2.5 py-1 rounded-md border border-green-200">
                                                <CheckCircle2 className="w-3.5 h-3.5" /> Success
                                            </div>
                                        )}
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
