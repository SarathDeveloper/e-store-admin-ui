"use client";

import { Save, LayoutTemplate, GripVertical, Image as ImageIcon, Type, Link as LinkIcon, ToggleRight } from "lucide-react";

export default function ContentPage() {
    return (
        <div className="space-y-6 max-w-5xl mx-auto pb-10">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-[#1a1a1a]">Content Management</h1>
                    <p className="text-sm text-zinc-500 mt-1">Manage homepage layout and static content.</p>
                </div>
                <button className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-indigo-700">
                    <Save className="h-4 w-4" />
                    Publish Changes
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    {/* Homepage Layout Builder */}
                    <div className="rounded-xl border border-zinc-200 bg-white shadow-sm p-6 space-y-4">
                        <div className="flex items-center gap-2 mb-4">
                            <LayoutTemplate className="w-5 h-5 text-indigo-600" />
                            <h2 className="text-lg font-bold text-[#1a1a1a]">Homepage Layout Builder</h2>
                        </div>
                        <p className="text-sm text-zinc-500 mb-4">Drag and drop sections to reorder how they appear on the storefront homepage.</p>
                        
                        <div className="space-y-3">
                            <div className="flex items-center gap-4 p-3 border border-zinc-200 rounded-lg bg-white shadow-sm cursor-move hover:border-indigo-300 transition-colors">
                                <GripVertical className="w-5 h-5 text-zinc-400" />
                                <ImageIcon className="w-5 h-5 text-indigo-500" />
                                <div className="grow">
                                    <p className="text-sm font-bold text-[#1a1a1a]">Hero Banner Slider</p>
                                </div>
                                <ToggleRight className="w-6 h-6 text-indigo-600" />
                            </div>

                            <div className="flex items-center gap-4 p-3 border border-zinc-200 rounded-lg bg-white shadow-sm cursor-move hover:border-indigo-300 transition-colors">
                                <GripVertical className="w-5 h-5 text-zinc-400" />
                                <LayoutTemplate className="w-5 h-5 text-emerald-500" />
                                <div className="grow">
                                    <p className="text-sm font-bold text-[#1a1a1a]">Featured Categories</p>
                                </div>
                                <ToggleRight className="w-6 h-6 text-indigo-600" />
                            </div>

                            <div className="flex items-center gap-4 p-3 border border-zinc-200 rounded-lg bg-white shadow-sm cursor-move hover:border-indigo-300 transition-colors">
                                <GripVertical className="w-5 h-5 text-zinc-400" />
                                <LayoutTemplate className="w-5 h-5 text-rose-500" />
                                <div className="grow">
                                    <p className="text-sm font-bold text-[#1a1a1a]">New Arrivals</p>
                                </div>
                                <ToggleRight className="w-6 h-6 text-indigo-600" />
                            </div>

                            <div className="flex items-center gap-4 p-3 border border-zinc-200 rounded-lg bg-white shadow-sm cursor-move hover:border-indigo-300 transition-colors opacity-60">
                                <GripVertical className="w-5 h-5 text-zinc-400" />
                                <LayoutTemplate className="w-5 h-5 text-amber-500" />
                                <div className="grow">
                                    <p className="text-sm font-bold text-[#1a1a1a]">Best Sellers</p>
                                </div>
                                <ToggleRight className="w-6 h-6 text-zinc-400 rotate-180" />
                            </div>
                        </div>
                        <button className="w-full mt-4 py-2 border-2 border-dashed border-zinc-200 rounded-lg text-sm font-bold text-indigo-600 hover:bg-indigo-50 transition-colors">
                            + Add Section
                        </button>
                    </div>

                    {/* Announcement Bar */}
                    <div className="rounded-xl border border-zinc-200 bg-white shadow-sm p-6 space-y-4">
                        <div className="flex items-center gap-2 mb-4">
                            <Type className="w-5 h-5 text-indigo-600" />
                            <h2 className="text-lg font-bold text-[#1a1a1a]">Announcement Bar</h2>
                        </div>
                        
                        <div className="space-y-4">
                            <div className="space-y-1.5">
                                <label className="text-sm font-bold text-[#1a1a1a]">Announcement Message</label>
                                <input type="text" defaultValue="Free shipping on orders over ₹1000! 🚚" className="w-full rounded-lg border border-zinc-200 bg-white py-2 px-3 text-sm outline-none transition-all focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-sm font-bold text-[#1a1a1a]">Link (Optional)</label>
                                <input type="text" placeholder="/collections/all" className="w-full rounded-lg border border-zinc-200 bg-white py-2 px-3 text-sm outline-none transition-all focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                            </div>
                            <label className="flex items-center gap-3 cursor-pointer pt-2">
                                <input type="checkbox" defaultChecked className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-zinc-300" />
                                <span className="text-sm font-bold text-[#1a1a1a]">Enable Announcement Bar</span>
                            </label>
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    {/* Footer Content */}
                    <div className="rounded-xl border border-zinc-200 bg-white shadow-sm p-6 space-y-4">
                        <div className="flex items-center gap-2 mb-4">
                            <LinkIcon className="w-5 h-5 text-indigo-600" />
                            <h2 className="text-lg font-bold text-[#1a1a1a]">Footer Links</h2>
                        </div>
                        
                        <div className="space-y-4">
                            <div>
                                <h3 className="text-sm font-bold text-zinc-500 mb-2">Column 1: Shop</h3>
                                <ul className="space-y-2 text-sm text-[#1a1a1a] bg-zinc-50 p-3 rounded-lg border border-zinc-100">
                                    <li>Sarees</li>
                                    <li>Kurtis</li>
                                    <li>New Arrivals</li>
                                    <li>Sale</li>
                                </ul>
                                <button className="text-xs font-bold text-indigo-600 hover:underline mt-2">Edit Links</button>
                            </div>
                            <div>
                                <h3 className="text-sm font-bold text-zinc-500 mb-2">Column 2: Support</h3>
                                <ul className="space-y-2 text-sm text-[#1a1a1a] bg-zinc-50 p-3 rounded-lg border border-zinc-100">
                                    <li>Contact Us</li>
                                    <li>FAQs</li>
                                    <li>Shipping & Returns</li>
                                    <li>Track Order</li>
                                </ul>
                                <button className="text-xs font-bold text-indigo-600 hover:underline mt-2">Edit Links</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
