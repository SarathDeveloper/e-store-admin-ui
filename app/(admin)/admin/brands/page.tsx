"use client";

import { useState } from "react";
import { mockBrands } from "@/lib/mock-data";
import { Plus, Edit2, Trash2, Search, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

export default function AdminBrands() {
    const [searchTerm, setSearchTerm] = useState("");

    const filteredBrands = mockBrands.filter(brand => 
        brand.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex flex-col gap-2">
                    <h1 className="text-2xl font-bold text-[#1a1a1a]">Brand Management</h1>
                    <p className="text-zinc-400 text-sm">Manage the brands associated with your store.</p>
                </div>
                <Button className="bg-primary text-white rounded-full px-6 shadow-lg shadow-primary/20 hover:bg-primary/90">
                    <Plus className="w-4 h-4 mr-2" /> Add Brand
                </Button>
            </div>

            <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm overflow-hidden p-6">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
                    <div className="relative w-full sm:w-96">
                        <Search className="w-4 h-4 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2" />
                        <input 
                            type="text" 
                            placeholder="Search brands..." 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-zinc-50 border border-zinc-100 rounded-full py-2.5 pl-11 pr-4 text-sm outline-none focus:ring-2 ring-primary/20 transition-all" 
                        />
                    </div>
                    <Button variant="outline" className="rounded-full whitespace-nowrap w-full sm:w-auto">
                        <Filter className="w-4 h-4 mr-2 text-zinc-500" /> Filter
                    </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredBrands.length === 0 ? (
                        <div className="col-span-full py-10 text-center text-zinc-400">No brands found.</div>
                    ) : filteredBrands.map((brand) => (
                        <div key={brand.id} className="group bg-white border border-zinc-100 rounded-xl p-6 hover:border-zinc-200 transition-colors shadow-sm relative overflow-hidden">
                            <div className="flex flex-col items-center text-center gap-4">
                                <div className="w-20 h-20 rounded-2xl bg-zinc-50 border border-zinc-100 relative overflow-hidden flex items-center justify-center p-2">
                                    <Image src={brand.logo} alt={brand.name} fill className="object-contain p-2" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-[#1a1a1a] text-lg">{brand.name}</h3>
                                    <p className="text-xs text-zinc-400 font-medium mt-1">{brand.products} Products</p>
                                </div>
                                <Badge variant="outline" className={brand.status === 'Active' ? 'bg-green-50 text-green-700 border-green-200 mt-2' : 'bg-zinc-100 text-zinc-600 border-zinc-200 mt-2'}>
                                    {brand.status}
                                </Badge>
                            </div>

                            {/* Actions Overlay */}
                            <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button className="w-8 h-8 rounded-full bg-white border border-zinc-100 text-zinc-400 flex items-center justify-center hover:text-primary hover:border-primary/20 shadow-sm">
                                    <Edit2 className="w-3 h-3" />
                                </button>
                                <button className="w-8 h-8 rounded-full bg-white border border-zinc-100 text-zinc-400 flex items-center justify-center hover:text-red-500 hover:border-red-200 shadow-sm">
                                    <Trash2 className="w-3 h-3" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
