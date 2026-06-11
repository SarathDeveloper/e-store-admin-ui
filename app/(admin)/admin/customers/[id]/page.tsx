"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Mail, Phone, MapPin, Calendar, Clock, Heart, ShoppingBag, Edit, MoreVertical } from "lucide-react";
import { useCustomers } from "@/context/CustomerContext";
import { useOrders } from "@/context/OrderContext";

export default function CustomerProfilePage() {
    const params = useParams();
    const customerId = params.id as string;
    const { customers } = useCustomers();
    const { orders } = useOrders();

    const customer = customers.find(c => c.id === customerId);

    if (!customer) {
        return (
            <div className="space-y-6 max-w-5xl mx-auto pb-10 text-center">
                <p className="text-zinc-500 mt-10">Customer not found.</p>
                <Link href="/admin/customers" className="text-indigo-600 font-bold hover:underline">
                    Back to Customers
                </Link>
            </div>
        );
    }

    const customerOrders = orders.filter(o => o.customer === customer.name);

    return (
        <div className="space-y-6 max-w-5xl mx-auto pb-10">
            <div className="flex items-center gap-4">
                <Link href="/admin/customers" className="p-2 rounded-full hover:bg-zinc-100 transition-colors">
                    <ArrowLeft className="h-5 w-5 text-zinc-600" />
                </Link>
                <div>
                    <h1 className="text-2xl font-bold text-[#1a1a1a]">Customer Profile</h1>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column: Details */}
                <div className="space-y-6">
                    {/* Profile Card */}
                    <div className="rounded-xl border border-zinc-200 bg-white shadow-sm p-6 text-center">
                        <div className="w-24 h-24 rounded-full bg-indigo-100 mx-auto flex items-center justify-center text-4xl font-bold text-indigo-700 mb-4">
                            {customer.name.charAt(0)}
                        </div>
                        <h2 className="text-xl font-bold text-[#1a1a1a]">{customer.name}</h2>
                        <p className="text-sm text-zinc-500 mt-1">Joined {customer.joined}</p>
                        
                        <div className="flex justify-center gap-2 mt-4">
                            <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${
                                customer.status === 'Platinum' ? 'bg-purple-100 text-purple-700' :
                                customer.status === 'Gold' ? 'bg-amber-100 text-amber-700' :
                                'bg-zinc-100 text-zinc-700'
                            }`}>
                                {customer.status} Member
                            </span>
                        </div>

                        <div className="mt-6 border-t border-zinc-100 pt-6 space-y-4 text-sm text-left">
                            <div className="flex items-center gap-3 text-zinc-600">
                                <Mail className="w-4 h-4 text-zinc-400" />
                                <span>{customer.email}</span>
                            </div>
                            <div className="flex items-center gap-3 text-zinc-600">
                                <Phone className="w-4 h-4 text-zinc-400" />
                                <span>{customer.phone}</span>
                            </div>
                            <div className="flex items-start gap-3 text-zinc-600">
                                <MapPin className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5" />
                                <span>{customer.address || "Address not provided"}</span>
                            </div>
                        </div>
                    </div>

                    {/* Notes Card */}
                    <div className="rounded-xl border border-zinc-200 bg-white shadow-sm p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="font-bold text-[#1a1a1a]">Customer Notes</h3>
                        </div>
                        <p className="text-sm text-zinc-600 leading-relaxed">System Note: CLV is {customer.clv}. Churn Risk: {customer.churnRisk}.</p>
                    </div>
                </div>

                {/* Right Column: Stats & History */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Analytics Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        <div className="rounded-xl border border-zinc-200 bg-white shadow-sm p-4 text-center">
                            <p className="text-xs font-bold text-zinc-500 uppercase">Total Spent</p>
                            <p className="text-xl font-bold text-[#1a1a1a] mt-1">₹{customer.totalSpent}</p>
                        </div>
                        <div className="rounded-xl border border-zinc-200 bg-white shadow-sm p-4 text-center">
                            <p className="text-xs font-bold text-zinc-500 uppercase">Total Orders</p>
                            <p className="text-xl font-bold text-[#1a1a1a] mt-1">{customer.orders}</p>
                        </div>
                        <div className="rounded-xl border border-zinc-200 bg-white shadow-sm p-4 text-center">
                            <p className="text-xs font-bold text-zinc-500 uppercase">Wishlist</p>
                            <p className="text-xl font-bold text-[#1a1a1a] mt-1">{customer.wishlistCount}</p>
                        </div>
                        <div className="rounded-xl border border-zinc-200 bg-white shadow-sm p-4 text-center">
                            <p className="text-xs font-bold text-zinc-500 uppercase">Cart Status</p>
                            <p className="text-sm font-bold text-amber-500 mt-1 mt-2">{customer.cartActivity}</p>
                        </div>
                    </div>

                    {/* Activity Feed */}
                    <div className="rounded-xl border border-zinc-200 bg-white shadow-sm p-6">
                        <h3 className="text-lg font-bold text-[#1a1a1a] mb-6">Recent Orders</h3>
                        
                        <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-zinc-200 before:to-transparent">
                            {customerOrders.length > 0 ? customerOrders.map((order, idx) => (
                                <div key={order.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                                    <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-indigo-100 text-indigo-600 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                                        <ShoppingBag className="w-4 h-4" />
                                    </div>
                                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded border border-zinc-200 bg-white shadow-sm">
                                        <div className="flex items-center justify-between mb-1">
                                            <h4 className="font-bold text-[#1a1a1a] text-sm">Order {order.id}</h4>
                                            <time className="text-xs text-zinc-400">{order.date}</time>
                                        </div>
                                        <p className="text-xs text-zinc-500">Placed for ₹{order.total}. Status: {order.status}</p>
                                    </div>
                                </div>
                            )) : (
                                <p className="text-sm text-zinc-500 text-center w-full py-4 relative z-10 bg-white">No orders found for this customer.</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
