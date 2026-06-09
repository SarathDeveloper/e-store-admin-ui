"use client";

import { Package, PackageMinus, PackagePlus, AlertOctagon, ArrowUpDown, Search, Filter, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { dashboardAnalytics, mockProducts } from "@/lib/mock-data";
import { useAdmin } from "@/context/AdminContext";
import Image from "next/image";

export default function AdminInventory() {
    const { products } = useAdmin();

    return (
        <div className="space-y-8 max-w-7xl mx-auto">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex flex-col gap-2">
                    <h1 className="text-2xl font-bold text-[#1a1a1a]">Inventory Ledger</h1>
                    <p className="text-zinc-400 text-sm">Track stock movements, manage purchase orders, and monitor warehouse value.</p>
                </div>
                <Button className="rounded-xl font-bold bg-primary text-white shadow-sm hover:bg-primary/90">
                    <PackagePlus className="w-4 h-4 mr-2" /> Receive Stock
                </Button>
            </div>

            {/* Inventory Health Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white p-5 rounded-2xl border border-zinc-100 shadow-sm">
                    <div className="flex justify-between items-start mb-2">
                        <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600"><Package className="w-4 h-4"/></div>
                    </div>
                    <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Total Inventory Value</p>
                    <h4 className="text-2xl font-bold text-[#1a1a1a] mt-1">₹{(dashboardAnalytics.inventoryValue / 100000).toFixed(2)}L</h4>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-zinc-100 shadow-sm">
                    <div className="flex justify-between items-start mb-2">
                        <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600"><ArrowUpDown className="w-4 h-4"/></div>
                    </div>
                    <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Stock Turnover Rate</p>
                    <h4 className="text-2xl font-bold text-[#1a1a1a] mt-1">4.2x</h4>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-amber-100 bg-amber-50/30 shadow-sm">
                    <div className="flex justify-between items-start mb-2">
                        <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center text-amber-600"><PackageMinus className="w-4 h-4"/></div>
                    </div>
                    <p className="text-xs font-bold text-amber-600 uppercase tracking-widest">Low Stock Alerts</p>
                    <h4 className="text-2xl font-bold text-amber-900 mt-1">{dashboardAnalytics.lowStockItems}</h4>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-red-100 bg-red-50/30 shadow-sm">
                    <div className="flex justify-between items-start mb-2">
                        <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center text-red-600"><AlertOctagon className="w-4 h-4"/></div>
                    </div>
                    <p className="text-xs font-bold text-red-600 uppercase tracking-widest">Out of Stock</p>
                    <h4 className="text-2xl font-bold text-red-900 mt-1">{dashboardAnalytics.outOfStockItems}</h4>
                </div>
            </div>

            {/* Stock Movement Ledger */}
            <div className="bg-white rounded-3xl border border-zinc-100 shadow-sm overflow-hidden p-6">
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
                    <div className="flex items-center gap-4 w-full md:w-auto">
                        <div className="relative w-full md:w-80">
                            <Search className="w-4 h-4 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2" />
                            <input type="text" placeholder="Search by SKU or Product Name..." className="w-full bg-zinc-50 border border-zinc-100 rounded-xl py-2.5 pl-11 pr-4 text-sm font-medium focus:outline-none focus:ring-2 ring-primary/20" />
                        </div>
                    </div>
                    <div className="flex gap-2 w-full md:w-auto">
                        <Button variant="outline" className="rounded-xl w-full md:w-auto font-bold border-zinc-200 text-zinc-600 bg-white hover:bg-zinc-50">
                            <Download className="w-4 h-4 mr-2" /> Export CSV
                        </Button>
                        <Button variant="outline" className="rounded-xl font-bold border-zinc-200">
                            <Filter className="w-4 h-4 mr-2 text-zinc-400" /> Filter
                        </Button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-[10px] text-zinc-400 uppercase tracking-widest border-b border-zinc-100">
                            <tr>
                                <th className="pb-4 font-bold pl-2">Product & SKU</th>
                                <th className="pb-4 font-bold">Category</th>
                                <th className="pb-4 font-bold text-right">Unit Cost</th>
                                <th className="pb-4 font-bold text-center">Available Stock</th>
                                <th className="pb-4 font-bold text-center">Committed</th>
                                <th className="pb-4 font-bold text-right pr-2">Inventory Value</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-100">
                            {products.slice(0, 10).map((product, i) => {
                                const stock = i === 2 ? 0 : i === 4 ? 12 : 145 + (i * 20);
                                const status = stock === 0 ? "Out of Stock" : stock < 20 ? "Low Stock" : "In Stock";
                                const cost = parseInt(product.price.replace(/[^0-9]/g, '')) * 0.4; // 40% margin simulation
                                
                                return (
                                    <tr key={product.id} className="hover:bg-zinc-50/50 transition-colors">
                                        <td className="py-4 pl-2">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-lg bg-zinc-100 relative overflow-hidden flex-shrink-0 border border-zinc-200">
                                                    <Image src={product.image} alt={product.title} fill className="object-cover" />
                                                </div>
                                                <div>
                                                    <p className="font-bold text-[#1a1a1a] line-clamp-1">{product.title}</p>
                                                    <div className="flex items-center gap-2 mt-0.5">
                                                        <span className="text-[10px] text-zinc-400 font-mono">SKU: {product.id.toString().padStart(6, '0')}</span>
                                                        {status !== "In Stock" && (
                                                            <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wider ${stock === 0 ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'}`}>
                                                                {status}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-4 text-zinc-500 font-medium">Western Wear</td>
                                        <td className="py-4 text-right font-medium text-zinc-500">₹{cost.toLocaleString()}</td>
                                        <td className="py-4 text-center">
                                            <span className={`font-bold text-lg ${stock === 0 ? 'text-red-500' : stock < 20 ? 'text-amber-500' : 'text-[#1a1a1a]'}`}>{stock}</span>
                                        </td>
                                        <td className="py-4 text-center font-bold text-zinc-400">{Math.floor(stock * 0.1)}</td>
                                        <td className="py-4 text-right pr-2 font-bold text-[#1a1a1a]">₹{(stock * cost).toLocaleString()}</td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
