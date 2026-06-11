"use client";

import { useState } from "react";
import { Search, Filter, MoreVertical, FileText, Download, User, MapPin, Truck, CheckCircle2, Package, Clock, X, Save } from "lucide-react";
import { useOrders, Order } from "@/context/OrderContext";
import { useNotifications } from "@/context/NotificationContext";
import { useAlert } from "@/context/AlertContext";

export default function OrdersPage() {
    const { orders, updateOrderStatus } = useOrders();
    const { addNotification } = useNotifications();
    const { showAlert } = useAlert();
    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("All Statuses");
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

    const getStatusColor = (status: string) => {
        switch(status) {
            case 'Delivered': return 'bg-green-100 text-green-700';
            case 'Pending': return 'bg-amber-100 text-amber-700';
            case 'Shipped': return 'bg-blue-100 text-blue-700';
            case 'Out For Delivery': return 'bg-indigo-100 text-indigo-700';
            case 'Cancelled': return 'bg-red-100 text-red-700';
            case 'Returned': return 'bg-rose-100 text-rose-700';
            case 'Packed': return 'bg-teal-100 text-teal-700';
            default: return 'bg-zinc-100 text-zinc-700';
        }
    };

    const filteredOrders = orders.filter(order => {
        const matchesSearch = order.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              order.customer.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = statusFilter === "All Statuses" || order.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        if (selectedOrder) {
            const newStatus = e.target.value;
            updateOrderStatus(selectedOrder.id, newStatus);
            // Refresh selected order local state
            setSelectedOrder({ ...selectedOrder, status: newStatus, timeline: [...selectedOrder.timeline, newStatus] });
            
            addNotification({
                title: "Order Updated",
                message: `Order ${selectedOrder.id} status changed to ${newStatus}.`,
                type: "order"
            });
            showAlert(`Order ${selectedOrder.id} status changed to ${newStatus}.`, "success");
        }
    };

    return (
        <div className="space-y-6 max-w-7xl mx-auto pb-10 relative">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-[#1a1a1a]">Order Management</h1>
                    <p className="text-sm text-zinc-500 mt-1">View, track, and manage customer orders.</p>
                </div>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white shadow-sm overflow-hidden">
                <div className="p-4 border-b border-zinc-200 flex flex-col sm:flex-row gap-4 items-center justify-between">
                    <div className="relative w-full sm:max-w-md">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                        <input
                            type="text"
                            placeholder="Search by order ID or customer..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full rounded-lg border border-zinc-200 bg-zinc-50 py-2 pl-10 pr-4 text-sm outline-none transition-all focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                        />
                    </div>
                    <div className="flex items-center gap-2 w-full sm:w-auto">
                        <select 
                            value={statusFilter} 
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="hidden sm:block w-full sm:w-auto rounded-lg border border-zinc-200 bg-white py-2 px-3 text-sm outline-none"
                        >
                            <option>All Statuses</option>
                            <option>Pending</option>
                            <option>Confirmed</option>
                            <option>Packed</option>
                            <option>Shipped</option>
                            <option>Out For Delivery</option>
                            <option>Delivered</option>
                            <option>Cancelled</option>
                            <option>Returned</option>
                        </select>
                        <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-zinc-200 text-sm font-medium text-zinc-600 hover:bg-zinc-50">
                            <Filter className="w-4 h-4" />
                            Filter
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-zinc-600">
                        <thead className="bg-zinc-50 text-xs uppercase tracking-wider text-zinc-500 border-b border-zinc-200">
                            <tr>
                                <th className="px-4 py-3 font-semibold">Order ID</th>
                                <th className="px-4 py-3 font-semibold">Date</th>
                                <th className="px-4 py-3 font-semibold">Customer</th>
                                <th className="px-4 py-3 font-semibold">Payment</th>
                                <th className="px-4 py-3 font-semibold text-right">Total</th>
                                <th className="px-4 py-3 font-semibold">Status</th>
                                <th className="px-4 py-3 font-semibold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-200 bg-white">
                            {filteredOrders.map((order) => (
                                <tr key={order.id} className="hover:bg-zinc-50 transition-colors cursor-pointer" onClick={() => setSelectedOrder(order)}>
                                    <td className="px-4 py-4 font-bold text-[#1a1a1a]">#{order.id.split('-')[1] || order.id}</td>
                                    <td className="px-4 py-4 text-zinc-500">{order.date}</td>
                                    <td className="px-4 py-4 font-medium text-[#1a1a1a]">{order.customer}</td>
                                    <td className="px-4 py-4 text-zinc-500">{order.payment}</td>
                                    <td className="px-4 py-4 text-right font-bold text-[#1a1a1a]">₹{order.total}</td>
                                    <td className="px-4 py-4">
                                        <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${getStatusColor(order.status)}`}>
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="px-4 py-4 text-right">
                                        <button className="p-1.5 text-zinc-400 hover:text-indigo-600 rounded-md hover:bg-indigo-50 transition-colors"><MoreVertical className="h-4 w-4" /></button>
                                    </td>
                                </tr>
                            ))}
                            {filteredOrders.length === 0 && (
                                <tr>
                                    <td colSpan={7} className="px-4 py-8 text-center text-zinc-500">
                                        No orders found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Order Details Drawer Overlay */}
            {selectedOrder && (
                <div className="fixed inset-0 z-50 flex justify-end">
                    <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={() => setSelectedOrder(null)}></div>
                    <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
                        <div className="flex items-center justify-between p-4 border-b border-zinc-200">
                            <div>
                                <h2 className="text-lg font-bold text-[#1a1a1a]">Order #{selectedOrder.id.split('-')[1] || selectedOrder.id}</h2>
                                <p className="text-xs text-zinc-500">{selectedOrder.date}</p>
                            </div>
                            <button onClick={() => setSelectedOrder(null)} className="p-2 text-zinc-400 hover:bg-zinc-100 rounded-full transition-colors">
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        
                        <div className="overflow-y-auto p-4 flex-grow space-y-6 bg-zinc-50/50">
                            {/* Status Update Control */}
                            <div className="bg-white p-4 rounded-xl border border-zinc-200 shadow-sm">
                                <h3 className="text-sm font-bold text-[#1a1a1a] mb-2">Update Status</h3>
                                <select 
                                    value={selectedOrder.status}
                                    onChange={handleStatusChange}
                                    className="w-full rounded-lg border border-zinc-200 bg-zinc-50 py-2 px-3 text-sm outline-none transition-all focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                                >
                                    <option value="Pending">Pending</option>
                                    <option value="Confirmed">Confirmed</option>
                                    <option value="Packed">Packed</option>
                                    <option value="Shipped">Shipped</option>
                                    <option value="Out For Delivery">Out For Delivery</option>
                                    <option value="Delivered">Delivered</option>
                                    <option value="Cancelled">Cancelled</option>
                                    <option value="Returned">Returned</option>
                                </select>
                            </div>

                            {/* Customer & Shipping */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-white p-4 rounded-xl border border-zinc-200 shadow-sm">
                                    <div className="flex items-center gap-2 text-sm font-bold text-[#1a1a1a] mb-2">
                                        <User className="w-4 h-4 text-indigo-600" /> Customer
                                    </div>
                                    <p className="text-sm font-medium text-[#1a1a1a]">{selectedOrder.customer}</p>
                                    <p className="text-xs text-zinc-500 mt-1">customer@example.com</p>
                                    <p className="text-xs text-zinc-500 mt-0.5">+91 98765 43210</p>
                                </div>
                                <div className="bg-white p-4 rounded-xl border border-zinc-200 shadow-sm">
                                    <div className="flex items-center gap-2 text-sm font-bold text-[#1a1a1a] mb-2">
                                        <MapPin className="w-4 h-4 text-indigo-600" /> Shipping
                                    </div>
                                    <p className="text-xs text-zinc-600 leading-relaxed">123, 4th Avenue, Anna Nagar,<br/>Chennai - 600040<br/>Tamil Nadu</p>
                                </div>
                            </div>

                            {/* Timeline */}
                            <div className="bg-white p-4 rounded-xl border border-zinc-200 shadow-sm">
                                <h3 className="font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
                                    <Truck className="w-4 h-4 text-indigo-600" /> Timeline
                                </h3>
                                <div className="space-y-4 relative before:absolute before:inset-0 before:ml-2.5 before:-translate-x-px before:h-full before:w-0.5 before:bg-zinc-200">
                                    {selectedOrder.timeline.map((step: string, i: number) => (
                                        <div key={i} className="relative flex items-center gap-4">
                                            <div className={`w-5 h-5 rounded-full border-2 border-white flex items-center justify-center shrink-0 z-10 ${i === selectedOrder.timeline.length - 1 ? 'bg-indigo-600 text-white' : 'bg-zinc-200'}`}>
                                                {i === selectedOrder.timeline.length - 1 ? <CheckCircle2 className="w-3 h-3" /> : <div className="w-1.5 h-1.5 rounded-full bg-white"></div>}
                                            </div>
                                            <div>
                                                <p className={`text-sm ${i === selectedOrder.timeline.length - 1 ? 'font-bold text-[#1a1a1a]' : 'font-medium text-zinc-500'}`}>{step}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Order Details */}
                            <div className="bg-white p-4 rounded-xl border border-zinc-200 shadow-sm">
                                <h3 className="font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
                                    <Package className="w-4 h-4 text-indigo-600" /> Items
                                </h3>
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between text-sm">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-zinc-100 rounded-lg border border-zinc-200"></div>
                                            <div>
                                                <p className="font-bold text-[#1a1a1a]">Women's Apparel</p>
                                                <p className="text-xs text-zinc-500">Qty: {selectedOrder.items}</p>
                                            </div>
                                        </div>
                                        <span className="font-bold text-[#1a1a1a]">₹{selectedOrder.total}</span>
                                    </div>
                                </div>
                                <div className="mt-4 pt-4 border-t border-zinc-100 space-y-2 text-sm">
                                    <div className="flex justify-between text-zinc-500">
                                        <span>Subtotal</span>
                                        <span>₹{selectedOrder.total}</span>
                                    </div>
                                    <div className="flex justify-between text-zinc-500">
                                        <span>Shipping</span>
                                        <span>₹0</span>
                                    </div>
                                    <div className="flex justify-between font-bold text-[#1a1a1a] pt-2 border-t border-zinc-100">
                                        <span>Total</span>
                                        <span>₹{selectedOrder.total}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="p-4 border-t border-zinc-200 bg-white grid grid-cols-2 gap-3">
                            <button onClick={() => showAlert("Preview opened in new tab.", "info")} className="flex justify-center items-center gap-2 px-4 py-2 border border-zinc-200 rounded-lg text-sm font-bold text-zinc-700 hover:bg-zinc-50 transition-colors">
                                <FileText className="w-4 h-4" /> Preview
                            </button>
                            <button onClick={() => showAlert("Invoice downloaded successfully.", "success")} className="flex justify-center items-center gap-2 px-4 py-2 bg-indigo-600 rounded-lg text-sm font-bold text-white hover:bg-indigo-700 transition-colors">
                                <Download className="w-4 h-4" /> Invoice
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
