"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Plus, Search, MoreVertical, Edit, Trash2, Filter } from "lucide-react";
import { useProducts } from "@/context/ProductContext";
import { useAlert } from "@/context/AlertContext";

export default function ProductsPage() {
    const { products, deleteProduct } = useProducts();
    const { showAlert } = useAlert();
    const [searchQuery, setSearchQuery] = useState("");

    const filteredProducts = products.filter(product => 
        product.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        product.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    const handleDelete = (id: string) => {
        if (confirm("Are you sure you want to delete this product?")) {
            deleteProduct(id);
            showAlert("Product deleted.", "info");
        }
    };

    return (
        <div className="space-y-6 max-w-7xl mx-auto pb-10">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-[#1a1a1a]">Products</h1>
                    <p className="text-sm text-zinc-500 mt-1">Manage your inventory, variants, and stock status.</p>
                </div>
                <Link href="/admin/products/add" className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-indigo-700">
                    <Plus className="h-4 w-4" />
                    Add Product
                </Link>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white shadow-sm overflow-hidden">
                <div className="p-4 border-b border-zinc-200 flex flex-col sm:flex-row gap-4 items-center justify-between">
                    <div className="relative w-full sm:max-w-md">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                        <input
                            type="text"
                            placeholder="Search by name, SKU, or tag..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full rounded-lg border border-zinc-200 bg-zinc-50 py-2 pl-10 pr-4 text-sm outline-none transition-all focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                        />
                    </div>
                    <button className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg border border-zinc-200 text-sm font-medium text-zinc-600 hover:bg-zinc-50">
                        <Filter className="w-4 h-4" />
                        Filter
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-zinc-600">
                        <thead className="bg-zinc-50 text-xs uppercase tracking-wider text-zinc-500 border-b border-zinc-200">
                            <tr>
                                <th className="px-4 py-3 font-semibold w-10"><input type="checkbox" className="rounded text-indigo-600 focus:ring-indigo-500" /></th>
                                <th className="px-4 py-3 font-semibold">Product</th>
                                <th className="px-4 py-3 font-semibold">Inventory</th>
                                <th className="px-4 py-3 font-semibold">Category</th>
                                <th className="px-4 py-3 font-semibold">Price</th>
                                <th className="px-4 py-3 font-semibold">Status</th>
                                <th className="px-4 py-3 font-semibold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-200 bg-white">
                            {filteredProducts.map((product) => (
                                <tr key={product.id} className="hover:bg-zinc-50 transition-colors">
                                    <td className="px-4 py-4"><input type="checkbox" className="rounded text-indigo-600 focus:ring-indigo-500" /></td>
                                    <td className="px-4 py-4">
                                        <div className="flex items-center gap-4">
                                            <div className="relative h-12 w-12 overflow-hidden rounded-lg border border-zinc-200 bg-zinc-100 flex-shrink-0">
                                                <Image src={product.image || '/images/placeholder.png'} alt={product.title} fill className="object-cover" />
                                            </div>
                                            <div className="min-w-0">
                                                <p className="font-bold text-[#1a1a1a] truncate">{product.title}</p>
                                                <p className="text-xs text-zinc-500 mt-0.5">SKU: {product.sku}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-4 py-4">
                                        <p className="font-medium text-[#1a1a1a]">{product.quantity} in stock</p>
                                        <p className="text-[10px] text-zinc-500 uppercase mt-1">{product.options.length} Variants</p>
                                    </td>
                                    <td className="px-4 py-4 font-medium text-zinc-700">
                                        {product.category}
                                    </td>
                                    <td className="px-4 py-4 font-bold text-[#1a1a1a]">₹{product.price}</td>
                                    <td className="px-4 py-4">
                                        <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-bold uppercase tracking-wide ${
                                            product.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                                        }`}>
                                            {product.status}
                                        </span>
                                    </td>
                                    <td className="px-4 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <Link href={`/admin/products/${product.id}/edit`} className="p-1.5 text-zinc-400 hover:text-indigo-600 rounded-md hover:bg-indigo-50 transition-colors">
                                                <Edit className="h-4 w-4" />
                                            </Link>
                                            <button onClick={() => handleDelete(product.id)} className="p-1.5 text-zinc-400 hover:text-red-600 rounded-md hover:bg-red-50 transition-colors">
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {filteredProducts.length === 0 && (
                                <tr>
                                    <td colSpan={7} className="px-4 py-8 text-center text-zinc-500">
                                        No products found.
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
