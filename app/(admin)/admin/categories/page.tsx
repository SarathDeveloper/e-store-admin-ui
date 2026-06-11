"use client";

import { useState } from "react";
import { Search, Plus, Trash2, LayoutGrid } from "lucide-react";
import { useCategories } from "@/context/CategoryContext";
import { useAlert } from "@/context/AlertContext";

export default function CategoriesPage() {
    const { categories, deleteCategory, updateCategory } = useCategories();
    const { showAlert } = useAlert();
    const [searchQuery, setSearchQuery] = useState("");

    const filteredCategories = categories.filter(c => 
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleDelete = (id: string) => {
        if (confirm("Are you sure you want to delete this category?")) {
            deleteCategory(id);
            showAlert("Category deleted.", "info");
        }
    };

    const toggleStatus = (id: string, currentStatus: string) => {
        const newStatus = currentStatus === "Active" ? "Inactive" : "Active";
        updateCategory(id, { status: newStatus });
        showAlert(`Category status changed to ${newStatus}.`, "success");
    };

    return (
        <div className="space-y-6 max-w-7xl mx-auto pb-10">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-[#1a1a1a]">Category Management</h1>
                    <p className="text-sm text-zinc-500 mt-1">Organize products into hierarchical categories.</p>
                </div>
                <button className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-indigo-700">
                    <Plus className="h-4 w-4" />
                    Add Category
                </button>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white shadow-sm overflow-hidden">
                <div className="p-4 border-b border-zinc-200 flex flex-col sm:flex-row gap-4 items-center justify-between">
                    <div className="relative w-full sm:max-w-md">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                        <input
                            type="text"
                            placeholder="Search categories..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full rounded-lg border border-zinc-200 bg-zinc-50 py-2 pl-10 pr-4 text-sm outline-none transition-all focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-zinc-600">
                        <thead className="bg-zinc-50 text-xs uppercase tracking-wider text-zinc-500 border-b border-zinc-200">
                            <tr>
                                <th className="px-4 py-3 font-semibold">Category Name</th>
                                <th className="px-4 py-3 font-semibold">Description</th>
                                <th className="px-4 py-3 font-semibold">Products</th>
                                <th className="px-4 py-3 font-semibold">Status</th>
                                <th className="px-4 py-3 font-semibold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-200 bg-white">
                            {filteredCategories.map((category) => {
                                const isSubcategory = category.parent !== null;
                                return (
                                    <tr key={category.id} className={`hover:bg-zinc-50 transition-colors ${isSubcategory ? 'bg-zinc-50/30' : ''}`}>
                                        <td className="px-4 py-4">
                                            <div className="flex items-center gap-3">
                                                {isSubcategory ? (
                                                    <div className="w-6 h-px bg-zinc-300 ml-4 hidden sm:block"></div>
                                                ) : null}
                                                <div className="w-10 h-10 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 border border-indigo-100 flex-shrink-0">
                                                    <LayoutGrid className="w-5 h-5" />
                                                </div>
                                                <div>
                                                    <p className={`font-bold text-[#1a1a1a] ${isSubcategory ? 'text-sm' : 'text-base'}`}>{category.name}</p>
                                                    <p className="text-[10px] text-zinc-400 mt-0.5">Slug: /{category.slug}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-4 py-4">
                                            <p className="text-xs text-zinc-500 max-w-xs truncate">{category.description}</p>
                                        </td>
                                        <td className="px-4 py-4 font-bold text-[#1a1a1a]">{category.count}</td>
                                        <td className="px-4 py-4">
                                            <button 
                                                onClick={() => toggleStatus(category.id, category.status)}
                                                className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-bold uppercase tracking-wide transition-colors ${
                                                category.status === 'Active' ? 'bg-green-100 text-green-700 hover:bg-red-100 hover:text-red-700' : 'bg-amber-100 text-amber-700 hover:bg-green-100 hover:text-green-700'
                                            }`}>
                                                {category.status}
                                            </button>
                                        </td>
                                        <td className="px-4 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button onClick={() => handleDelete(category.id)} className="p-1.5 text-zinc-400 hover:text-red-600 rounded-md hover:bg-red-50 transition-colors"><Trash2 className="h-4 w-4" /></button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                            {filteredCategories.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="px-4 py-8 text-center text-zinc-500">
                                        No categories found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
