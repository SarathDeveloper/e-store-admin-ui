"use client";

import { useState } from "react";
import { mockSettings } from "@/lib/mock-data";
import { Save, Store, Globe, CreditCard, Truck, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AdminSettings() {
    const [activeTab, setActiveTab] = useState("general");

    const tabs = [
        { id: "general", label: "General Information", icon: Store },
        { id: "regional", label: "Regional Settings", icon: Globe },
        { id: "payments", label: "Payment Methods", icon: CreditCard },
        { id: "shipping", label: "Shipping & Delivery", icon: Truck },
        { id: "notifications", label: "Notifications", icon: Bell },
    ];

    return (
        <div className="space-y-8 max-w-6xl mx-auto">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex flex-col gap-2">
                    <h1 className="text-2xl font-bold text-[#1a1a1a]">Control Authority</h1>
                    <p className="text-zinc-400 text-sm">Configure system settings and store preferences.</p>
                </div>
                <Button className="bg-primary text-white rounded-lg px-6 shadow-sm hover:bg-primary/90">
                    <Save className="w-4 h-4 mr-2" /> Save Changes
                </Button>
            </div>

            <div className="flex flex-col lg:flex-row gap-8 items-start">
                {/* Sidebar Tabs */}
                <div className="w-full lg:w-64 shrink-0 flex flex-col gap-1 bg-white p-2 rounded-2xl border border-zinc-100 shadow-sm">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-colors text-left ${activeTab === tab.id ? 'bg-primary/10 text-primary' : 'text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900'}`}
                        >
                            <tab.icon className={`w-4 h-4 ${activeTab === tab.id ? 'text-primary' : 'text-zinc-400'}`} />
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Content Area */}
                <div className="grow w-full bg-white rounded-2xl border border-zinc-100 shadow-sm p-8">
                    {activeTab === "general" && (
                        <div className="space-y-6">
                            <div className="mb-8">
                                <h2 className="text-lg font-bold text-[#1a1a1a] mb-1">Store Information</h2>
                                <p className="text-sm text-zinc-400">Update your store's basic profile details.</p>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Store Name</label>
                                    <input type="text" defaultValue={mockSettings.storeName} className="w-full border border-zinc-200 rounded-lg p-3 text-sm focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all font-medium text-zinc-900" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Support Email</label>
                                    <input type="email" defaultValue={mockSettings.email} className="w-full border border-zinc-200 rounded-lg p-3 text-sm focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all font-medium text-zinc-900" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Support Phone</label>
                                    <input type="tel" defaultValue={mockSettings.phone} className="w-full border border-zinc-200 rounded-lg p-3 text-sm focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all font-medium text-zinc-900" />
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Store Address</label>
                                    <textarea rows={3} defaultValue={mockSettings.address} className="w-full border border-zinc-200 rounded-lg p-3 text-sm focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all font-medium text-zinc-900 resize-none"></textarea>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === "regional" && (
                        <div className="space-y-6">
                            <div className="mb-8">
                                <h2 className="text-lg font-bold text-[#1a1a1a] mb-1">Regional Settings</h2>
                                <p className="text-sm text-zinc-400">Configure currency and tax options.</p>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Default Currency</label>
                                    <select className="w-full border border-zinc-200 rounded-lg p-3 text-sm focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all bg-white appearance-none font-medium text-zinc-900">
                                        <option value="INR">Indian Rupee (INR - ₹)</option>
                                        <option value="USD">US Dollar (USD - $)</option>
                                        <option value="EUR">Euro (EUR - €)</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Default Tax Rate (%)</label>
                                    <input type="number" defaultValue={mockSettings.taxRate} className="w-full border border-zinc-200 rounded-lg p-3 text-sm focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all font-medium text-zinc-900" />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Placeholder for other tabs */}
                    {["payments", "shipping", "notifications"].includes(activeTab) && (
                        <div className="flex flex-col items-center justify-center py-20 text-center">
                            <div className="w-16 h-16 bg-zinc-50 rounded-full flex items-center justify-center mb-4">
                                <Globe className="w-8 h-8 text-zinc-300" />
                            </div>
                            <h3 className="text-lg font-bold text-zinc-900 mb-2">Configuration Available Soon</h3>
                            <p className="text-sm text-zinc-500 max-w-sm">This module is currently being connected to the external provider API.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
