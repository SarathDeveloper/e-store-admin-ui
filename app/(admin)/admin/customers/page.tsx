"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Filter, Mail, Phone, Eye } from "lucide-react";
import { useCustomers } from "@/context/CustomerContext";

export default function CustomersPage() {
    const { customers } = useCustomers();
    const [searchQuery, setSearchQuery] = useState("");

    const filteredCustomers = customers.filter(customer => 
        customer.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        customer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        customer.phone.includes(searchQuery)
    );

    const totalCustomers = customers.length;
    const activeThisMonth = customers.filter(c => new Date(c.lastActive) >= new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)).length;
    const avgOrderValue = customers.length > 0 ? (customers.reduce((sum, c) => sum + (c.totalSpent / c.orders), 0) / customers.length) : 0;
    const platinumMembers = customers.filter(c => c.status === "Platinum").length;

    return (
        <div className="space-y-6 max-w-7xl mx-auto pb-10">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-[#1a1a1a]">Customers</h1>
                    <p className="text-sm text-zinc-500 mt-1">Manage customer profiles and view their purchase history.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white border border-zinc-200 rounded-xl p-4 shadow-sm">
                    <p className="text-sm font-bold text-zinc-500 uppercase">Total Customers</p>
                    <h3 className="text-2xl font-bold text-[#1a1a1a] mt-1">{totalCustomers}</h3>
                </div>
                <div className="bg-white border border-zinc-200 rounded-xl p-4 shadow-sm">
                    <p className="text-sm font-bold text-zinc-500 uppercase">Active This Month</p>
                    <h3 className="text-2xl font-bold text-green-600 mt-1">{activeThisMonth}</h3>
                </div>
                <div className="bg-white border border-zinc-200 rounded-xl p-4 shadow-sm">
                    <p className="text-sm font-bold text-zinc-500 uppercase">Avg. Order Value</p>
                    <h3 className="text-2xl font-bold text-[#1a1a1a] mt-1">₹{avgOrderValue.toFixed(0)}</h3>
                </div>
                <div className="bg-white border border-zinc-200 rounded-xl p-4 shadow-sm">
                    <p className="text-sm font-bold text-zinc-500 uppercase">Platinum Members</p>
                    <h3 className="text-2xl font-bold text-indigo-600 mt-1">{platinumMembers}</h3>
                </div>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white shadow-sm overflow-hidden">
                <div className="p-4 border-b border-zinc-200 flex flex-col sm:flex-row gap-4 items-center justify-between">
                    <div className="relative w-full sm:max-w-md">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                        <input
                            type="text"
                            placeholder="Search by name, email, or phone..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full rounded-lg border border-zinc-200 bg-zinc-50 py-2 pl-10 pr-4 text-sm outline-none transition-all focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                        />
                    </div>
                    <button className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg border border-zinc-200 text-sm font-medium text-zinc-600 hover:bg-zinc-50">
                        <Filter className="w-4 h-4" />
                        Filter
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-zinc-600">
                        <thead className="bg-zinc-50 text-xs uppercase tracking-wider text-zinc-500 border-b border-zinc-200">
                            <tr>
                                <th className="px-4 py-3 font-semibold">Customer</th>
                                <th className="px-4 py-3 font-semibold">Contact Info</th>
                                <th className="px-4 py-3 font-semibold text-center">Orders</th>
                                <th className="px-4 py-3 font-semibold text-right">Total Spent</th>
                                <th className="px-4 py-3 font-semibold">Status</th>
                                <th className="px-4 py-3 font-semibold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-200 bg-white">
                            {filteredCustomers.map((customer) => (
                                <tr key={customer.id} className="hover:bg-zinc-50 transition-colors">
                                    <td className="px-4 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold flex-shrink-0">
                                                {customer.name.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="font-bold text-[#1a1a1a]">{customer.name}</p>
                                                <p className="text-[10px] text-zinc-400 mt-0.5">Joined: {customer.joined}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-4 py-4">
                                        <div className="space-y-1 text-xs">
                                            <div className="flex items-center gap-2">
                                                <Mail className="w-3 h-3 text-zinc-400" />
                                                <span>{customer.email}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Phone className="w-3 h-3 text-zinc-400" />
                                                <span>{customer.phone}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-4 py-4 text-center font-bold text-[#1a1a1a]">{customer.orders}</td>
                                    <td className="px-4 py-4 text-right font-bold text-[#1a1a1a]">₹{customer.totalSpent}</td>
                                    <td className="px-4 py-4">
                                        <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-bold uppercase tracking-wide ${
                                            customer.status === 'Platinum' ? 'bg-purple-100 text-purple-700' :
                                            customer.status === 'Gold' ? 'bg-amber-100 text-amber-700' :
                                            'bg-zinc-100 text-zinc-700'
                                        }`}>
                                            {customer.status}
                                        </span>
                                    </td>
                                    <td className="px-4 py-4 text-right">
                                        <Link href={`/admin/customers/${customer.id}`} className="inline-flex p-1.5 text-zinc-400 hover:text-indigo-600 rounded-md hover:bg-indigo-50 transition-colors">
                                            <Eye className="h-4 w-4" />
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                            {filteredCustomers.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="px-4 py-8 text-center text-zinc-500">
                                        No customers found.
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
