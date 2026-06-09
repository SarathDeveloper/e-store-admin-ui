"use client";

import { useState } from "react";
import { mockCustomers } from "@/lib/mock-data";
import { Search, Filter, Mail, Phone, MoreVertical, Award, AlertTriangle, UserCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function AdminCustomers() {
    const [searchTerm, setSearchTerm] = useState("");

    const filteredCustomers = mockCustomers.filter(customer => 
        customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getLoyaltyStyle = (status: string) => {
        switch(status) {
            case "Platinum": return "bg-zinc-900 text-zinc-100 border-zinc-700";
            case "Gold": return "bg-amber-100 text-amber-700 border-amber-300";
            case "Silver": return "bg-zinc-100 text-zinc-600 border-zinc-300";
            default: return "bg-zinc-50 text-zinc-500 border-zinc-200";
        }
    };

    const getChurnStyle = (risk: string) => {
        switch(risk) {
            case "High": return "text-red-600";
            case "Medium": return "text-amber-500";
            case "Low": return "text-green-500";
            default: return "text-zinc-400";
        }
    };

    return (
        <div className="space-y-8 max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex flex-col gap-2">
                    <h1 className="text-2xl font-bold text-[#1a1a1a]">Customer CRM Insights</h1>
                    <p className="text-zinc-400 text-sm">Analyze behavior, manage loyalty tiers, and prevent customer churn.</p>
                </div>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary"><Award className="w-6 h-6"/></div>
                    <div>
                        <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest">High Value Customers</p>
                        <h4 className="text-2xl font-bold text-[#1a1a1a]">1,245</h4>
                        <p className="text-[10px] text-green-600 font-bold mt-1">+12% this month</p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-500"><UserCheck className="w-6 h-6"/></div>
                    <div>
                        <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Repeat Purchase Rate</p>
                        <h4 className="text-2xl font-bold text-[#1a1a1a]">42.8%</h4>
                        <p className="text-[10px] text-green-600 font-bold mt-1">+2.4% vs last quarter</p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-red-50 shadow-sm flex items-center gap-4 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-red-100 rounded-full blur-3xl -mr-10 -mt-10"></div>
                    <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center text-red-600 relative z-10"><AlertTriangle className="w-6 h-6"/></div>
                    <div className="relative z-10">
                        <p className="text-xs font-bold text-red-700 uppercase tracking-widest">At Risk Customers</p>
                        <h4 className="text-2xl font-bold text-red-900">89</h4>
                        <p className="text-[10px] text-red-600 font-bold mt-1">Require immediate retention</p>
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm overflow-hidden p-6">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
                    <div className="relative w-full sm:w-96">
                        <Search className="w-4 h-4 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2" />
                        <input 
                            type="text" 
                            placeholder="Search by name, email or phone..." 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-zinc-50 border border-zinc-100 rounded-xl py-3 pl-11 pr-4 text-sm font-medium outline-none focus:ring-2 ring-primary/20 transition-all" 
                        />
                    </div>
                    <Button variant="outline" className="rounded-xl whitespace-nowrap w-full sm:w-auto text-zinc-600 font-bold border-zinc-200">
                        <Filter className="w-4 h-4 mr-2 text-zinc-500" /> Advanced Filter
                    </Button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-[10px] text-zinc-400 uppercase tracking-widest border-b border-zinc-100">
                            <tr>
                                <th className="pb-4 font-bold pl-4">Customer Profile</th>
                                <th className="pb-4 font-bold">Loyalty Tier</th>
                                <th className="pb-4 font-bold">Lifetime Value (CLV)</th>
                                <th className="pb-4 font-bold">Total Orders</th>
                                <th className="pb-4 font-bold">Churn Risk</th>
                                <th className="pb-4 font-bold">Last Active</th>
                                <th className="pb-4 font-bold text-right pr-4"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-100">
                            {filteredCustomers.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="py-10 text-center text-zinc-400 font-medium">No customers found matching your criteria.</td>
                                </tr>
                            ) : filteredCustomers.map((customer) => (
                                <tr key={customer.id} className="hover:bg-zinc-50/50 transition-colors group">
                                    <td className="py-4 pl-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-lg">
                                                {customer.name.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="font-bold text-[#1a1a1a]">{customer.name}</p>
                                                <div className="flex items-center gap-2 mt-1">
                                                    <span className="text-[10px] text-zinc-500 flex items-center"><Mail className="w-3 h-3 mr-1"/>{customer.email}</span>
                                                    <span className="text-[10px] text-zinc-500 flex items-center"><Phone className="w-3 h-3 mr-1"/>{customer.phone}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-4">
                                        <Badge variant="outline" className={`font-bold px-2.5 py-0.5 rounded-md ${getLoyaltyStyle(customer.status)}`}>
                                            {customer.status}
                                        </Badge>
                                    </td>
                                    <td className="py-4 font-bold text-[#1a1a1a] text-base">₹{customer.clv.toLocaleString()}</td>
                                    <td className="py-4 font-bold text-zinc-600">{customer.orders}</td>
                                    <td className="py-4">
                                        <div className="flex items-center gap-2">
                                            <div className={`w-2 h-2 rounded-full ${customer.churnRisk === 'High' ? 'bg-red-500' : customer.churnRisk === 'Medium' ? 'bg-amber-500' : 'bg-green-500'}`}></div>
                                            <span className={`font-bold text-xs ${getChurnStyle(customer.churnRisk)}`}>{customer.churnRisk}</span>
                                        </div>
                                    </td>
                                    <td className="py-4 font-medium text-zinc-500 text-xs">{customer.lastActive}</td>
                                    <td className="py-4 pr-4 text-right">
                                        <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-400 hover:text-primary rounded-lg">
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
