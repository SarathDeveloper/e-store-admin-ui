"use client";

import { UploadCloud, Plus, Save, ChevronDown, Check, Ruler, Tags, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function AdvancedProductAdd() {
    const [status, setStatus] = useState("Draft");

    return (
        <div className="space-y-8 max-w-6xl mx-auto pb-12">
            {/* Header Sticky Bar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sticky top-20 z-30 bg-[#fcfcfc] py-4 border-b border-zinc-200/50 backdrop-blur-sm">
                <div className="flex flex-col gap-1">
                    <h1 className="text-2xl font-bold text-[#1a1a1a]">Add Fashion Product</h1>
                    <p className="text-zinc-500 text-sm font-medium">Create a new product with sizing, fabric, and inventory details.</p>
                </div>
                <div className="flex items-center gap-3 w-full sm:w-auto">
                    <Button variant="ghost" className="rounded-lg text-zinc-600 font-bold">Discard</Button>
                    <div className="flex bg-white rounded-lg border border-zinc-200 shadow-sm p-1">
                        <button onClick={() => setStatus("Draft")} className={`px-4 py-1.5 text-xs font-bold rounded-md transition-colors ${status === 'Draft' ? 'bg-zinc-100 text-zinc-900' : 'text-zinc-500 hover:text-zinc-900'}`}>Draft</button>
                        <button onClick={() => setStatus("Active")} className={`px-4 py-1.5 text-xs font-bold rounded-md transition-colors ${status === 'Active' ? 'bg-green-50 text-green-700' : 'text-zinc-500 hover:text-zinc-900'}`}>Active</button>
                    </div>
                    <Button className="bg-primary text-white rounded-lg px-6 shadow-sm hover:bg-primary/90 flex items-center">
                        <Save className="w-4 h-4 mr-2" /> Publish
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                {/* Left Main Content */}
                <div className="xl:col-span-2 space-y-8">
                    {/* Basic Info */}
                    <div className="bg-white p-6 rounded-3xl border border-zinc-100 shadow-sm space-y-6">
                        <h3 className="text-lg font-bold text-[#1a1a1a] flex items-center gap-2"><Info className="w-5 h-5 text-zinc-400"/> Basic Details</h3>
                        
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Product Title</label>
                            <input type="text" placeholder="e.g. Zara Floral A-Line Midi Dress" className="w-full border border-zinc-200 rounded-xl p-3.5 text-sm focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all font-medium text-zinc-900" />
                        </div>
                        
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Product Description</label>
                            <textarea rows={6} placeholder="Describe the fabric, fit, and design details..." className="w-full border border-zinc-200 rounded-xl p-3.5 text-sm focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all resize-none font-medium text-zinc-900"></textarea>
                        </div>
                    </div>

                    {/* Fashion Metadata */}
                    <div className="bg-white p-6 rounded-3xl border border-zinc-100 shadow-sm space-y-6">
                        <h3 className="text-lg font-bold text-[#1a1a1a] flex items-center gap-2"><Tags className="w-5 h-5 text-zinc-400"/> Fashion Specifications</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Fabric / Material</label>
                                <select className="w-full border border-zinc-200 rounded-xl p-3.5 text-sm focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all bg-white font-medium text-zinc-900">
                                    <option>100% Cotton</option>
                                    <option>Pure Silk</option>
                                    <option>Viscose Rayon</option>
                                    <option>Georgette</option>
                                    <option>Linen Blend</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Fit Type</label>
                                <select className="w-full border border-zinc-200 rounded-xl p-3.5 text-sm focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all bg-white font-medium text-zinc-900">
                                    <option>Regular Fit</option>
                                    <option>Slim Fit</option>
                                    <option>Oversized / Loose</option>
                                    <option>A-Line</option>
                                </select>
                            </div>
                            <div className="space-y-2 md:col-span-2">
                                <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Wash Care Instructions</label>
                                <input type="text" placeholder="e.g. Dry Clean Only, Hand Wash Cold" className="w-full border border-zinc-200 rounded-xl p-3.5 text-sm focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all font-medium text-zinc-900" />
                            </div>
                        </div>
                    </div>

                    {/* Media */}
                    <div className="bg-white p-6 rounded-3xl border border-zinc-100 shadow-sm space-y-4">
                        <h3 className="text-lg font-bold text-[#1a1a1a]">Media & Assets</h3>
                        <p className="text-xs text-zinc-500">Upload high-quality front, back, and detail shots.</p>
                        <div className="border-2 border-dashed border-zinc-200 rounded-2xl p-12 flex flex-col items-center justify-center text-center hover:bg-zinc-50/50 transition-colors cursor-pointer group">
                            <div className="w-16 h-16 bg-primary/5 rounded-2xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform mb-4">
                                <UploadCloud className="w-8 h-8" />
                            </div>
                            <p className="text-sm font-bold text-zinc-800">Drag & drop product images</p>
                            <p className="text-xs text-zinc-400 mt-2">Supports JPG, PNG, WEBP (Ratio 3:4 recommended)</p>
                            <Button variant="outline" className="mt-6 rounded-xl border-zinc-200 font-bold">Browse Files</Button>
                        </div>
                    </div>
                    
                    {/* Variants */}
                    <div className="bg-white p-6 rounded-3xl border border-zinc-100 shadow-sm space-y-6">
                        <div className="flex justify-between items-center">
                            <h3 className="text-lg font-bold text-[#1a1a1a] flex items-center gap-2"><Ruler className="w-5 h-5 text-zinc-400"/> Variants & Sizing</h3>
                            <Button variant="ghost" className="text-primary font-bold text-sm bg-primary/5 hover:bg-primary/10 rounded-lg"><Plus className="w-4 h-4 mr-1"/> Add Option</Button>
                        </div>
                        
                        <div className="space-y-4">
                            <div className="p-5 border border-zinc-200 rounded-2xl bg-zinc-50/50">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="grow space-y-2">
                                        <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Option Name</label>
                                        <input type="text" defaultValue="Size" className="w-full border border-zinc-200 rounded-xl p-3 text-sm focus:outline-none bg-white font-medium text-zinc-900" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Option Values</label>
                                    <div className="flex flex-wrap gap-2">
                                        {['XS', 'S', 'M', 'L', 'XL'].map(size => (
                                            <span key={size} className="px-3 py-1.5 bg-white border border-zinc-200 rounded-lg text-sm font-bold text-zinc-700 flex items-center gap-2">
                                                {size} <button className="text-zinc-400 hover:text-red-500">&times;</button>
                                            </span>
                                        ))}
                                        <input type="text" placeholder="Add value" className="border border-zinc-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none w-24 bg-white" />
                                    </div>
                                </div>
                            </div>

                            <div className="p-5 border border-zinc-200 rounded-2xl bg-zinc-50/50">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="grow space-y-2">
                                        <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Option Name</label>
                                        <input type="text" defaultValue="Color" className="w-full border border-zinc-200 rounded-xl p-3 text-sm focus:outline-none bg-white font-medium text-zinc-900" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Option Values</label>
                                    <div className="flex flex-wrap gap-2">
                                        <span className="px-3 py-1.5 bg-white border border-zinc-200 rounded-lg text-sm font-bold text-zinc-700 flex items-center gap-2">
                                            <div className="w-3 h-3 rounded-full bg-red-900"></div> Maroon <button className="text-zinc-400 hover:text-red-500">&times;</button>
                                        </span>
                                        <span className="px-3 py-1.5 bg-white border border-zinc-200 rounded-lg text-sm font-bold text-zinc-700 flex items-center gap-2">
                                            <div className="w-3 h-3 rounded-full bg-emerald-800"></div> Emerald <button className="text-zinc-400 hover:text-red-500">&times;</button>
                                        </span>
                                        <input type="text" placeholder="Add value" className="border border-zinc-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none w-24 bg-white" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Variant Pricing Matrix */}
                        <div className="mt-6">
                            <h4 className="text-sm font-bold text-zinc-700 mb-3">Variant Pricing & Inventory</h4>
                            <div className="overflow-x-auto border border-zinc-200 rounded-xl">
                                <table className="w-full text-sm text-left">
                                    <thead className="text-xs text-zinc-500 uppercase tracking-wider bg-zinc-50 border-b border-zinc-200">
                                        <tr>
                                            <th className="p-3 font-bold">Variant</th>
                                            <th className="p-3 font-bold">Price</th>
                                            <th className="p-3 font-bold">SKU</th>
                                            <th className="p-3 font-bold">Inventory</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-zinc-100">
                                        {['XS / Maroon', 'S / Maroon', 'M / Maroon'].map(v => (
                                            <tr key={v} className="bg-white">
                                                <td className="p-3 font-medium text-zinc-900">{v}</td>
                                                <td className="p-3">
                                                    <input type="text" defaultValue="₹2499" className="w-24 border border-zinc-200 rounded-md px-2 py-1 focus:outline-none focus:border-primary" />
                                                </td>
                                                <td className="p-3">
                                                    <input type="text" defaultValue={`SKU-${v.replace(/[^A-Z]/g, '')}`} className="w-24 border border-zinc-200 rounded-md px-2 py-1 font-mono text-xs focus:outline-none focus:border-primary" />
                                                </td>
                                                <td className="p-3">
                                                    <input type="number" defaultValue={25} className="w-20 border border-zinc-200 rounded-md px-2 py-1 focus:outline-none focus:border-primary" />
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Sidebar */}
                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-3xl border border-zinc-100 shadow-sm space-y-6">
                        <h3 className="text-lg font-bold text-[#1a1a1a]">Organization</h3>
                        
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Product Category</label>
                            <select className="w-full border border-zinc-200 rounded-xl p-3.5 text-sm focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all bg-white appearance-none font-medium text-zinc-900">
                                <option>Select Category</option>
                                <option>Ethnic Wear {'>'} Kurta Sets</option>
                                <option>Western Wear {'>'} Dresses</option>
                                <option>Activewear</option>
                            </select>
                        </div>
                        
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Brand</label>
                            <select className="w-full border border-zinc-200 rounded-xl p-3.5 text-sm focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all bg-white appearance-none font-medium text-zinc-900">
                                <option>Select Brand</option>
                                <option>Biba</option>
                                <option>Zara</option>
                                <option>H&M</option>
                            </select>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Collections</label>
                            <div className="border border-zinc-200 rounded-xl p-3.5 bg-zinc-50/50 space-y-3">
                                <label className="flex items-center gap-3 cursor-pointer">
                                    <input type="checkbox" className="w-4 h-4 rounded text-primary focus:ring-primary accent-primary" />
                                    <span className="text-sm font-medium text-zinc-700">Summer Collection '26</span>
                                </label>
                                <label className="flex items-center gap-3 cursor-pointer">
                                    <input type="checkbox" className="w-4 h-4 rounded text-primary focus:ring-primary accent-primary" />
                                    <span className="text-sm font-medium text-zinc-700">Festive Edits</span>
                                </label>
                                <label className="flex items-center gap-3 cursor-pointer">
                                    <input type="checkbox" className="w-4 h-4 rounded text-primary focus:ring-primary accent-primary" />
                                    <span className="text-sm font-medium text-zinc-700">New Arrivals</span>
                                </label>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
