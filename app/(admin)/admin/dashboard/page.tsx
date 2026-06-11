"use client";

import { useOrders } from "@/context/OrderContext";
import { useCustomers } from "@/context/CustomerContext";
import { useProducts } from "@/context/ProductContext";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { dashboardAnalytics } from "@/lib/mock-data";
import { MoreVertical, ArrowUpRight, ShoppingBag, Users, List, Package } from "lucide-react";
import Link from "next/link";

export default function AdminDashboard() {
    const { orders } = useOrders();
    const { customers } = useCustomers();
    const { products } = useProducts();

    // Calculate Dynamic KPIs
    const totalRevenue = orders
        .filter(o => o.status !== "Cancelled" && o.status !== "Returned")
        .reduce((sum, order) => sum + order.total, 0);

    const totalOrders = orders.length;
    const totalCustomers = customers.length;
    const productsCount = products.length;
    const lowStockItems = products.filter(p => p.quantity < 5).length;

    // Sort recent orders (assuming ID implies chronological for this demo, or we could just reverse)
    const recentOrders = [...orders].reverse().slice(0, 5);

    return (
        <div className="space-y-4 sm:space-y-6">
            {/* Top Row Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 sm:gap-6">
                {/* Total Revenue */}
                <div className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm sm:p-6">
                    <div className="mb-4 flex items-start justify-between gap-3">
                        <div>
                            <h3 className="font-bold text-[#1a1a1a] text-sm uppercase tracking-wider text-zinc-500">Total Revenue</h3>
                        </div>
                        <div className="bg-indigo-50 p-2 rounded-lg"><ShoppingBag className="w-5 h-5 text-indigo-600" /></div>
                    </div>
                    <div>
                        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                            <h2 className="text-2xl font-bold text-[#1a1a1a] sm:text-3xl">₹{(totalRevenue / 100000).toFixed(1)}L</h2>
                        </div>
                        <div className="mt-2 flex items-center gap-1 text-sm">
                            <span className="font-bold text-green-500 flex items-center"><ArrowUpRight className="w-3 h-3"/>Live data</span>
                            <span className="text-zinc-500">from context</span>
                        </div>
                    </div>
                </div>

                {/* Total Orders */}
                <div className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm sm:p-6">
                    <div className="mb-4 flex items-start justify-between gap-3">
                        <div>
                            <h3 className="font-bold text-[#1a1a1a] text-sm uppercase tracking-wider text-zinc-500">Total Orders</h3>
                        </div>
                        <div className="bg-emerald-50 p-2 rounded-lg"><Package className="w-5 h-5 text-emerald-600" /></div>
                    </div>
                    <div>
                        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                            <h2 className="text-2xl font-bold text-[#1a1a1a] sm:text-3xl">{totalOrders}</h2>
                        </div>
                        <div className="mt-2 flex items-center gap-1 text-sm">
                            <span className="font-bold text-green-500 flex items-center"><ArrowUpRight className="w-3 h-3"/>Live data</span>
                            <span className="text-zinc-500">from context</span>
                        </div>
                    </div>
                </div>

                {/* Total Customers */}
                <div className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm sm:p-6">
                    <div className="mb-4 flex items-start justify-between gap-3">
                        <div>
                            <h3 className="font-bold text-[#1a1a1a] text-sm uppercase tracking-wider text-zinc-500">Total Customers</h3>
                        </div>
                        <div className="bg-amber-50 p-2 rounded-lg"><Users className="w-5 h-5 text-amber-600" /></div>
                    </div>
                    <div>
                        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                            <h2 className="text-2xl font-bold text-[#1a1a1a] sm:text-3xl">{totalCustomers}</h2>
                        </div>
                        <div className="mt-2 flex items-center gap-1 text-sm">
                            <span className="font-bold text-green-500 flex items-center"><ArrowUpRight className="w-3 h-3"/>Live data</span>
                            <span className="text-zinc-500">from context</span>
                        </div>
                    </div>
                </div>

                {/* Products Count */}
                <div className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm sm:p-6">
                    <div className="mb-4 flex items-start justify-between gap-3">
                        <div>
                            <h3 className="font-bold text-[#1a1a1a] text-sm uppercase tracking-wider text-zinc-500">Active Products</h3>
                        </div>
                        <div className="bg-rose-50 p-2 rounded-lg"><List className="w-5 h-5 text-rose-600" /></div>
                    </div>
                    <div>
                        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                            <h2 className="text-2xl font-bold text-[#1a1a1a] sm:text-3xl">{productsCount}</h2>
                        </div>
                        <div className="mt-2 flex items-center gap-1 text-sm">
                            <span className="font-bold text-rose-500 flex items-center">{lowStockItems} low stock</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Middle Row */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 sm:gap-6">
                {/* Left Column: Sales Overview Chart */}
                <div className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm lg:col-span-2 sm:p-6">
                    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <h2 className="text-lg font-bold text-[#1a1a1a]">Sales Overview</h2>
                        <div className="flex items-center gap-3">
                            <select className="border border-zinc-200 rounded-lg px-3 py-1.5 text-sm outline-none">
                                <option>Last 6 Months</option>
                                <option>This Year</option>
                            </select>
                        </div>
                    </div>
                    
                    <div className="h-72 w-full mt-auto">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={dashboardAnalytics.salesOverview} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3}/>
                                        <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f4f4f5" />
                                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#a1a1aa' }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#a1a1aa' }} tickFormatter={(val) => `₹${val/100000}L`} />
                                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} cursor={{ stroke: '#4f46e5', strokeWidth: 1, strokeDasharray: '4 4' }} />
                                <Area type="monotone" dataKey="sales" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Right Column: Category Sales */}
                <div className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm sm:p-6">
                    <div className="mb-6 flex items-center justify-between">
                        <h2 className="text-lg font-bold text-[#1a1a1a]">Sales by Category</h2>
                        <button><MoreVertical className="w-4 h-4 text-zinc-400" /></button>
                    </div>
                    
                    <div className="grow flex flex-col justify-center">
                         <div className="h-64 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={dashboardAnalytics.categorySales} layout="vertical" margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f4f4f5" />
                                    <XAxis type="number" hide />
                                    <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#1a1a1a', fontWeight: 600 }} width={100} />
                                    <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                                    <Bar dataKey="value" fill="#4f46e5" radius={[0, 4, 4, 0]} barSize={20} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Row */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 sm:gap-6">
                {/* Recent Orders */}
                <div className="flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm lg:col-span-2 sm:p-6">
                    <div className="mb-6 flex items-center justify-between">
                        <h2 className="text-lg font-bold text-[#1a1a1a]">Recent Orders</h2>
                        <Link href="/admin/orders" className="text-indigo-600 text-sm font-bold hover:underline transition-colors">
                            View All
                        </Link>
                    </div>
                    <div className="grow overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="text-xs text-zinc-500 font-medium tracking-wide border-b border-zinc-200">
                                <tr>
                                    <th className="pb-3 font-medium">Order ID</th>
                                    <th className="pb-3 font-medium">Customer</th>
                                    <th className="pb-3 font-medium">Date</th>
                                    <th className="pb-3 font-medium">Status</th>
                                    <th className="pb-3 font-medium text-right">Amount</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-100">
                                {recentOrders.map((order) => (
                                    <tr key={order.id} className="hover:bg-zinc-50/50 transition-colors">
                                        <td className="py-4 font-bold text-[#1a1a1a]"><Link href={`/admin/orders`} className="hover:underline">#{order.id.split('-')[1] || order.id}</Link></td>
                                        <td className="py-4 text-zinc-700 font-medium">{order.customer}</td>
                                        <td className="py-4 text-zinc-500">{order.date}</td>
                                        <td className="py-4">
                                            <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                                order.status === 'Delivered' ? 'bg-green-100 text-green-700' : 
                                                order.status === 'Pending' ? 'bg-amber-100 text-amber-700' :
                                                order.status === 'Shipped' ? 'bg-blue-100 text-blue-700' :
                                                'bg-zinc-100 text-zinc-700'
                                            }`}>
                                                {order.status}
                                            </span>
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
                        <Link href="/admin/products" className="text-xs text-indigo-600 font-medium cursor-pointer hover:underline">View All</Link>
                    </div>
                    <div className="space-y-5 grow overflow-y-auto mt-2">
                        {dashboardAnalytics.topProducts.map((product, i) => (
                            <div key={i} className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center font-bold text-indigo-600 shrink-0">
                                    {i + 1}
                                </div>
                                <div className="grow min-w-0">
                                    <p className="text-sm font-bold text-[#1a1a1a] truncate">{product.name}</p>
                                    <p className="text-[10px] text-zinc-500 font-medium mt-0.5">{product.sales} Sales</p>
                                </div>
                                <div className="font-bold text-[#1a1a1a] text-sm shrink-0">₹{(product.revenue/1000).toFixed(0)}k</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
