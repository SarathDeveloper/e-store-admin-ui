"use client";

import { useAdmin } from "@/context/AdminContext";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { dashboardAnalytics, mockOrders } from "@/lib/mock-data";
import { MoreVertical, Search, ArrowUpRight, ArrowDownRight, Filter } from "lucide-react";
import Image from "next/image";

export default function AdminDashboard() {
    const { products } = useAdmin();

    const localSalesByArea = [
        { area: "T. Nagar", sales: 30000, growth: 25.8, icon: "🏬" },
        { area: "Anna Nagar", sales: 30000, growth: -5.8, icon: "🏘️" },
        { area: "Velachery", sales: 25000, growth: 35.8, icon: "🏢" },
        { area: "Adyar", sales: 15000, growth: 12.4, icon: "🏖️" },
    ];

    const weeklyReportLocal = [
        { day: "Sun", customers: 15000, revenue: 15000 },
        { day: "Mon", customers: 20000, revenue: 25000 },
        { day: "Tue", customers: 18000, revenue: 20000 },
        { day: "Wed", customers: 28000, revenue: 35000 },
        { day: "Thu", customers: 24000, revenue: 30000 },
        { day: "Fri", customers: 22000, revenue: 28000 },
        { day: "Sat", customers: 30000, revenue: 40000 },
    ];

    return (
        <div className="space-y-6 max-w-[1600px] mx-auto">
            {/* Top Row Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Total Sales */}
                <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm flex flex-col justify-between">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <h3 className="font-bold text-[#1a1a1a]">Total Sales</h3>
                            <p className="text-xs text-zinc-400 mt-1">Last 7 days</p>
                        </div>
                        <button><MoreVertical className="w-4 h-4 text-zinc-400" /></button>
                    </div>
                    <div>
                        <div className="flex items-baseline gap-2">
                            <h2 className="text-3xl font-bold text-[#1a1a1a]">₹3.5L</h2>
                            <span className="text-sm font-bold text-[#1a1a1a]">Sales</span>
                            <span className="text-sm font-bold text-green-500 flex items-center"><ArrowUpRight className="w-3 h-3"/>10.4%</span>
                        </div>
                        <div className="flex justify-between items-end mt-2">
                            <p className="text-sm text-zinc-500">Previous 7days <span className="text-indigo-600 font-medium">(₹2.35L)</span></p>
                            <button className="px-6 py-1.5 rounded-full border border-indigo-200 text-indigo-600 text-sm font-bold hover:bg-indigo-50 transition-colors">Details</button>
                        </div>
                    </div>
                </div>

                {/* Total Orders */}
                <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm flex flex-col justify-between">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <h3 className="font-bold text-[#1a1a1a]">Total Orders</h3>
                            <p className="text-xs text-zinc-400 mt-1">Last 7 days</p>
                        </div>
                        <button><MoreVertical className="w-4 h-4 text-zinc-400" /></button>
                    </div>
                    <div>
                        <div className="flex items-baseline gap-2">
                            <h2 className="text-3xl font-bold text-[#1a1a1a]">10.7K</h2>
                            <span className="text-sm font-bold text-[#1a1a1a]">order</span>
                            <span className="text-sm font-bold text-green-500 flex items-center"><ArrowUpRight className="w-3 h-3"/>14.4%</span>
                        </div>
                        <div className="flex justify-between items-end mt-2">
                            <p className="text-sm text-zinc-500">Previous 7days <span className="text-indigo-600 font-medium">(7.6k)</span></p>
                            <button className="px-6 py-1.5 rounded-full border border-indigo-200 text-indigo-600 text-sm font-bold hover:bg-indigo-50 transition-colors">Details</button>
                        </div>
                    </div>
                </div>

                {/* Pending & Canceled */}
                <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm flex flex-col justify-between">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <h3 className="font-bold text-[#1a1a1a]">Pending & Canceled</h3>
                            <p className="text-xs text-zinc-400 mt-1">Last 7 days</p>
                        </div>
                        <button><MoreVertical className="w-4 h-4 text-zinc-400" /></button>
                    </div>
                    <div>
                        <div className="flex justify-between mt-2">
                            <div>
                                <p className="text-sm font-bold text-[#1a1a1a] mb-1">Pending</p>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-2xl font-bold text-[#1a1a1a]">509</span>
                                    <span className="text-xs text-green-500 font-medium">user 204</span>
                                </div>
                            </div>
                            <div className="w-px bg-zinc-200 mx-4"></div>
                            <div>
                                <p className="text-sm font-bold text-[#1a1a1a] mb-1">Canceled</p>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-2xl font-bold text-red-500">94</span>
                                    <span className="text-xs text-red-500 flex items-center font-medium"><ArrowDownRight className="w-3 h-3"/>14.4%</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex justify-end mt-2">
                            <button className="px-6 py-1.5 rounded-full border border-indigo-200 text-indigo-600 text-sm font-bold hover:bg-indigo-50 transition-colors">Details</button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Middle Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column: Report Chart */}
                <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm flex flex-col">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-lg font-bold text-[#1a1a1a]">Report for this week</h2>
                        <div className="flex items-center gap-3">
                            <div className="flex bg-zinc-50 border border-zinc-200 rounded-lg p-1">
                                <button className="px-4 py-1 text-xs font-bold bg-green-100 text-green-700 rounded-md">This week</button>
                                <button className="px-4 py-1 text-xs font-bold text-zinc-500 hover:text-zinc-700">Last week</button>
                            </div>
                            <button><MoreVertical className="w-4 h-4 text-zinc-400" /></button>
                        </div>
                    </div>
                    
                    {/* Tabs */}
                    <div className="grid grid-cols-5 gap-4 mb-8 border-b border-zinc-100 pb-4">
                        <div className="border-b-2 border-primary pb-2 -mb-4">
                            <h3 className="text-2xl font-bold text-[#1a1a1a]">52k</h3>
                            <p className="text-xs text-zinc-400 font-medium mt-1">Customers</p>
                        </div>
                        <div className="pb-2">
                            <h3 className="text-2xl font-bold text-[#1a1a1a]">3.5k</h3>
                            <p className="text-xs text-zinc-400 font-medium mt-1">Total Products</p>
                        </div>
                        <div className="pb-2">
                            <h3 className="text-2xl font-bold text-[#1a1a1a]">2.5k</h3>
                            <p className="text-xs text-zinc-400 font-medium mt-1">Stock Products</p>
                        </div>
                        <div className="pb-2">
                            <h3 className="text-2xl font-bold text-[#1a1a1a]">0.5k</h3>
                            <p className="text-xs text-zinc-400 font-medium mt-1">Out of Stock</p>
                        </div>
                        <div className="pb-2">
                            <h3 className="text-2xl font-bold text-[#1a1a1a]">250k</h3>
                            <p className="text-xs text-zinc-400 font-medium mt-1">Revenue</p>
                        </div>
                    </div>

                    <div className="h-64 w-full mt-auto">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={weeklyReportLocal} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorCustomers" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/>
                                        <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f4f4f5" />
                                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#a1a1aa' }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#a1a1aa' }} tickFormatter={(val) => `${val/1000}k`} />
                                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} cursor={{ stroke: '#22c55e', strokeWidth: 1, strokeDasharray: '4 4' }} />
                                <Area type="monotone" dataKey="customers" stroke="#22c55e" strokeWidth={3} fillOpacity={1} fill="url(#colorCustomers)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Right Column: Users & Sales */}
                <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm flex flex-col">
                    <div className="mb-6">
                        <div className="flex justify-between items-start mb-2">
                            <p className="text-xs text-indigo-500 font-medium">Users in last 30 minutes</p>
                            <button><MoreVertical className="w-4 h-4 text-zinc-400" /></button>
                        </div>
                        <h3 className="text-4xl font-bold text-[#1a1a1a]">21.5K</h3>
                        <p className="text-xs text-zinc-400 font-medium mt-1">Users per minute</p>
                        <div className="h-16 mt-4 flex items-end gap-1">
                            {/* Dummy bars */}
                            {[...Array(28)].map((_, i) => (
                                <div key={i} className="flex-1 bg-green-500 rounded-t-sm opacity-80" style={{ height: `${Math.random() * 80 + 20}%` }}></div>
                            ))}
                        </div>
                    </div>
                    
                    <div className="grow flex flex-col justify-between mt-6">
                        <div className="flex justify-between items-end mb-4 border-b border-zinc-100 pb-2">
                            <h3 className="text-sm font-bold text-[#1a1a1a]">Sales by Area</h3>
                            <span className="text-xs font-bold text-[#1a1a1a]">Sales</span>
                        </div>
                        <div className="space-y-4">
                            {localSalesByArea.map((item, i) => (
                                <div key={i} className="flex items-center gap-3 relative">
                                    <div className="text-2xl z-10 w-8 flex justify-center">{item.icon}</div>
                                    <div className="grow relative z-10">
                                        <div className="flex justify-between text-sm mb-1">
                                            <span className="font-bold text-[#1a1a1a]">{item.sales / 1000}k <span className="text-xs text-zinc-400 font-normal">{item.area}</span></span>
                                            <span className={`text-[10px] font-bold flex items-center ${item.growth > 0 ? 'text-green-500' : 'text-red-500'}`}>
                                                {item.growth > 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                                                {Math.abs(item.growth)}%
                                            </span>
                                        </div>
                                        <div className="h-1.5 w-full bg-zinc-100 rounded-full overflow-hidden">
                                            <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${(item.sales / 40000) * 100}%` }}></div>
                                        </div>
                                    </div>
                                    {/* Faded map background simulation */}
                                    {i === 0 && (
                                        <div className="absolute inset-0 opacity-10 pointer-events-none z-0 overflow-hidden rounded-lg">
                                            <Image src="/hero-tailor.png" alt="map" fill className="object-cover" />
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                        <button className="w-full mt-6 py-2.5 text-sm font-bold text-indigo-600 border border-indigo-200 rounded-full hover:bg-indigo-50 transition-colors">View Insight</button>
                    </div>
                </div>
            </div>

            {/* Bottom Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Transactions Table */}
                <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm overflow-hidden flex flex-col">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-lg font-bold text-[#1a1a1a]">Transaction</h2>
                        <button className="bg-emerald-500 text-white px-4 py-1.5 rounded-lg text-xs font-bold flex items-center gap-2 hover:bg-emerald-600 transition-colors">
                            Filter
                            <Filter className="w-3 h-3" />
                        </button>
                    </div>
                    <div className="overflow-x-auto grow">
                        <table className="w-full text-sm text-left">
                            <thead className="text-xs text-zinc-500 font-medium tracking-wide border-b border-zinc-200">
                                <tr>
                                    <th className="pb-3 font-medium">No</th>
                                    <th className="pb-3 font-medium">Id Customer</th>
                                    <th className="pb-3 font-medium">Order Date</th>
                                    <th className="pb-3 font-medium">Status</th>
                                    <th className="pb-3 font-medium text-right">Amount</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-100">
                                {mockOrders.slice(0, 5).map((order, i) => (
                                    <tr key={order.id} className="hover:bg-zinc-50/50 transition-colors">
                                        <td className="py-4 font-bold text-[#1a1a1a]">{i + 1}.</td>
                                        <td className="py-4 text-zinc-500 font-medium">#{order.id.split('-')[1]}</td>
                                        <td className="py-4 text-[#1a1a1a] font-medium">{order.date} | 11:29 am</td>
                                        <td className="py-4">
                                            <div className="flex items-center gap-2">
                                                <div className={`w-2 h-2 rounded-full ${order.status === 'Delivered' ? 'bg-green-500' : order.status === 'Returned' ? 'bg-red-500' : 'bg-amber-500'}`}></div>
                                                <span className="font-bold text-[#1a1a1a]">{order.status === 'Delivered' ? 'Paid' : order.status}</span>
                                            </div>
                                        </td>
                                        <td className="py-4 font-bold text-[#1a1a1a] text-right">₹{order.total}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Top Products */}
                <div className="bg-white p-6 rounded-2xl border border-zinc-200 shadow-sm flex flex-col">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-bold text-[#1a1a1a]">Top Products</h2>
                        <span className="text-xs text-indigo-600 font-medium cursor-pointer hover:underline">All product</span>
                    </div>
                    <div className="relative mb-6">
                        <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input type="text" placeholder="Search" className="w-full bg-zinc-50/50 border border-zinc-200 rounded-xl py-2 pl-9 pr-4 text-sm outline-none focus:ring-1 ring-primary/20" />
                    </div>
                    <div className="space-y-5 grow overflow-y-auto">
                        {products.slice(0, 5).map((product, i) => (
                            <div key={product.id} className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-lg bg-zinc-100 relative overflow-hidden flex-shrink-0 border border-zinc-200">
                                    <Image src={product.image} alt={product.title} fill className="object-cover" />
                                </div>
                                <div className="grow min-w-0">
                                    <p className="text-sm font-bold text-[#1a1a1a] truncate">{product.title}</p>
                                    <p className="text-[10px] text-zinc-400 font-medium mt-0.5">Item: #{product.id.toString().padStart(6, '0')}</p>
                                </div>
                                <div className="font-bold text-[#1a1a1a] text-sm shrink-0">{product.price}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
