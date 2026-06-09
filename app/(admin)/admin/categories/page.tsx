"use client";

import { useState } from "react";
import { mockCategories } from "@/lib/mock-data";
import { Plus, Edit2, Trash2, Search, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function AdminCategories() {
    const [searchTerm, setSearchTerm] = useState("");

    const filteredCategories = mockCategories.filter(cat => 
        cat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cat.slug.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex flex-col gap-2">
                    <h1 className="text-2xl font-bold text-[#1a1a1a]">Category Management</h1>
                    <p className="text-zinc-400 text-sm">Organize your products into logical categories.</p>
                </div>
                <Button className="bg-primary text-white rounded-full px-6 shadow-lg shadow-primary/20 hover:bg-primary/90">
                    <Plus className="w-4 h-4 mr-2" /> Add Category
                </Button>
            </div>

            <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm overflow-hidden p-6">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
                    <div className="relative w-full sm:w-96">
                        <Search className="w-4 h-4 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2" />
                        <input 
                            type="text" 
                            placeholder="Search categories..." 
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-zinc-50 border border-zinc-100 rounded-full py-2.5 pl-11 pr-4 text-sm outline-none focus:ring-2 ring-primary/20 transition-all" 
                        />
                    </div>
                    <Button variant="outline" className="rounded-full whitespace-nowrap w-full sm:w-auto">
                        <Filter className="w-4 h-4 mr-2 text-zinc-500" /> Filter
                    </Button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-zinc-400 uppercase tracking-widest border-b border-zinc-100">
                            <tr>
                                <th className="pb-4 font-bold pl-4">Category Name</th>
                                <th className="pb-4 font-bold">Slug</th>
                                <th className="pb-4 font-bold">Parent</th>
                                <th className="pb-4 font-bold">Products</th>
                                <th className="pb-4 font-bold">Status</th>
                                <th className="pb-4 font-bold text-right pr-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-100">
                            {filteredCategories.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="py-10 text-center text-zinc-400">No categories found.</td>
                                </tr>
                            ) : filteredCategories.map((category) => {
                                const parent = mockCategories.find(c => c.id === category.parent);
                                return (
                                    <tr key={category.id} className="hover:bg-zinc-50/50 transition-colors group">
                                        <td className="py-4 pl-4 font-bold text-[#1a1a1a]">{category.name}</td>
                                        <td className="py-4 text-zinc-500 font-medium">/{category.slug}</td>
                                        <td className="py-4 text-zinc-500">{parent ? parent.name : <span className="text-zinc-300">-</span>}</td>
                                        <td className="py-4 font-bold text-zinc-600">{category.count}</td>
                                        <td className="py-4">
                                            <Badge variant="outline" className={category.status === 'Active' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-zinc-100 text-zinc-600 border-zinc-200'}>
                                                {category.status}
                                            </Badge>
                                        </td>
                                        <td className="py-4 pr-4 text-right">
                                            <div className="flex justify-end items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <Button variant="ghost" size="icon" className="rounded-xl text-zinc-400 hover:text-primary hover:bg-primary/5">
                                                    <Edit2 className="w-4 h-4" />
                                                </Button>
                                                <Button variant="ghost" size="icon" className="rounded-xl text-zinc-400 hover:text-red-600 hover:bg-red-50">
                                                    <Trash2 className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        </td>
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
