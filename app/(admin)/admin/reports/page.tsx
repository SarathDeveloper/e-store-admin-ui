"use client";

import { Download, FileText, Calendar, PieChart, BarChart4, TrendingUp, Users, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AdminReports() {
    const reportTypes = [
        { title: "Financial Overview", description: "Gross/net revenue, taxes, and shipping metrics.", icon: PieChart, color: "text-blue-600", bg: "bg-blue-50" },
        { title: "Sales by Product", description: "Top selling items, variants, and categories.", icon: ShoppingBag, color: "text-emerald-600", bg: "bg-emerald-50" },
        { title: "Customer Acquisition", description: "New vs returning customers, CAC, and LTV.", icon: Users, color: "text-indigo-600", bg: "bg-indigo-50" },
        { title: "Marketing & Campaigns", description: "Coupon usage, banner clicks, and conversion rates.", icon: BarChart4, color: "text-purple-600", bg: "bg-purple-50" },
        { title: "Inventory Valuation", description: "Current stock value, COGS, and turnover rate.", icon: TrendingUp, color: "text-amber-600", bg: "bg-amber-50" },
    ];

    return (
        <div className="space-y-8 max-w-5xl mx-auto pb-12">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex flex-col gap-2">
                    <h1 className="text-2xl font-bold text-[#1a1a1a]">Reports & Analytics</h1>
                    <p className="text-zinc-400 text-sm">Generate and export comprehensive data reports for your fashion business.</p>
                </div>
            </div>

            <div className="bg-white rounded-3xl border border-zinc-100 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-zinc-100 flex flex-col md:flex-row gap-6 items-end">
                    <div className="w-full md:w-1/3 space-y-2">
                        <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Date Range</label>
                        <div className="relative">
                            <Calendar className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                            <select className="w-full border border-zinc-200 rounded-xl p-3 pl-10 text-sm focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all font-medium text-zinc-900 appearance-none bg-white cursor-pointer">
                                <option>Last 7 Days</option>
                                <option>Last 30 Days</option>
                                <option>This Quarter</option>
                                <option>Year to Date</option>
                                <option>Custom Range...</option>
                            </select>
                        </div>
                    </div>
                    <div className="w-full md:w-1/3 space-y-2">
                        <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Report Format</label>
                        <select className="w-full border border-zinc-200 rounded-xl p-3 text-sm focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all font-medium text-zinc-900 appearance-none bg-white cursor-pointer">
                            <option>CSV Export (.csv)</option>
                            <option>Excel Workbook (.xlsx)</option>
                            <option>PDF Summary (.pdf)</option>
                        </select>
                    </div>
                    <div className="w-full md:w-1/3">
                        <Button className="w-full rounded-xl font-bold bg-[#1a1a1a] text-white shadow-sm hover:bg-[#1a1a1a]/90 py-6">
                            <Download className="w-5 h-5 mr-2" /> Generate Master Report
                        </Button>
                    </div>
                </div>

                <div className="p-6 bg-zinc-50/50">
                    <h3 className="text-sm font-bold text-zinc-500 uppercase tracking-wider mb-6">Available Data Extracts</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {reportTypes.map((report, i) => (
                            <div key={i} className="bg-white border border-zinc-200 p-4 rounded-2xl flex items-start gap-4 hover:border-primary/30 transition-colors cursor-pointer group">
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${report.bg} ${report.color} group-hover:scale-105 transition-transform`}>
                                    <report.icon className="w-6 h-6" />
                                </div>
                                <div className="grow">
                                    <h4 className="font-bold text-[#1a1a1a]">{report.title}</h4>
                                    <p className="text-xs text-zinc-500 mt-1 leading-relaxed">{report.description}</p>
                                </div>
                                <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-primary rounded-full">
                                    <Download className="w-4 h-4" />
                                </Button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Scheduled Reports Card */}
            <div className="bg-white rounded-3xl border border-zinc-100 shadow-sm p-6 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-zinc-100 flex items-center justify-center text-zinc-500 shrink-0">
                        <FileText className="w-6 h-6" />
                    </div>
                    <div>
                        <h4 className="font-bold text-[#1a1a1a]">Scheduled Email Reports</h4>
                        <p className="text-sm text-zinc-500 mt-1">Receive automated weekly sales summaries in your inbox.</p>
                    </div>
                </div>
                <Button variant="outline" className="rounded-xl font-bold border-zinc-200 w-full md:w-auto">
                    Manage Schedule
                </Button>
            </div>
        </div>
    );
}
