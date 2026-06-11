"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft, UploadCloud, CheckCircle2, Plus } from "lucide-react";
import { useProducts, Product } from "@/context/ProductContext";
import { useNotifications } from "@/context/NotificationContext";
import { useAlert } from "@/context/AlertContext";

export default function EditProductPage() {
    const router = useRouter();
    const params = useParams();
    const productId = params.id as string;
    
    const { products, updateProduct } = useProducts();
    const { addNotification } = useNotifications();
    const { showAlert } = useAlert();

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        price: "",
        compareAtPrice: "",
        sku: "",
        barcode: "",
        quantity: "",
        status: "Active",
        category: "Sarees",
        tags: "",
        isFeatured: false,
        isNewArrival: false,
        isBestSeller: false,
    });

    useEffect(() => {
        const product = products.find(p => p.id === productId);
        if (product) {
            setFormData({
                title: product.title,
                description: product.description,
                price: product.price.toString(),
                compareAtPrice: product.compareAtPrice ? product.compareAtPrice.toString() : "",
                sku: product.sku,
                barcode: product.barcode,
                quantity: product.quantity.toString(),
                status: product.status,
                category: product.category,
                tags: product.tags.join(', '),
                isFeatured: product.isFeatured,
                isNewArrival: product.isNewArrival,
                isBestSeller: product.isBestSeller,
            });
        }
    }, [productId, products]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        const checked = type === "checkbox" ? (e.target as HTMLInputElement).checked : undefined;
        
        setFormData(prev => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }));
    };

    const handleSubmit = () => {
        if (!formData.title || !formData.price || !formData.sku) {
            showAlert("Please fill in Title, Price, and SKU.", "warning");
            return;
        }

        updateProduct(productId, {
            title: formData.title,
            description: formData.description,
            price: Number(formData.price),
            compareAtPrice: formData.compareAtPrice ? Number(formData.compareAtPrice) : null,
            sku: formData.sku,
            barcode: formData.barcode,
            quantity: Number(formData.quantity),
            status: formData.status,
            category: formData.category,
            tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
            isFeatured: formData.isFeatured,
            isNewArrival: formData.isNewArrival,
            isBestSeller: formData.isBestSeller,
        });

        addNotification({
            title: "Product Updated",
            message: `Product "${formData.title}" has been updated.`,
            type: "alert"
        });
        
        showAlert(`Product "${formData.title}" has been updated!`, "success");

        router.push("/admin/products");
    };

    return (
        <div className="space-y-6 max-w-5xl mx-auto pb-10">
            <div className="flex items-center gap-4">
                <Link href="/admin/products" className="p-2 rounded-full hover:bg-zinc-100 transition-colors">
                    <ArrowLeft className="h-5 w-5 text-zinc-600" />
                </Link>
                <div>
                    <h1 className="text-2xl font-bold text-[#1a1a1a]">Edit Product</h1>
                    <p className="text-sm text-zinc-500 mt-1">Update existing product listing.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <div className="rounded-xl border border-zinc-200 bg-white shadow-sm p-6 space-y-4">
                        <h2 className="text-lg font-bold text-[#1a1a1a] mb-4">Basic Details</h2>
                        
                        <div className="space-y-1.5">
                            <label className="text-sm font-bold text-[#1a1a1a]">Product Name</label>
                            <input name="title" value={formData.title} onChange={handleChange} type="text" className="w-full rounded-lg border border-zinc-200 bg-zinc-50 py-2 px-3 text-sm outline-none transition-all focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                        </div>
                        
                        <div className="space-y-1.5">
                            <label className="text-sm font-bold text-[#1a1a1a]">Description</label>
                            <textarea name="description" value={formData.description} onChange={handleChange} rows={5} className="w-full rounded-lg border border-zinc-200 bg-zinc-50 py-2 px-3 text-sm outline-none transition-all focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"></textarea>
                        </div>
                    </div>

                    <div className="rounded-xl border border-zinc-200 bg-white shadow-sm p-6 space-y-4">
                        <h2 className="text-lg font-bold text-[#1a1a1a] mb-4">Pricing & Inventory</h2>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <label className="text-sm font-bold text-[#1a1a1a]">Price (₹)</label>
                                <input name="price" value={formData.price} onChange={handleChange} type="number" className="w-full rounded-lg border border-zinc-200 bg-zinc-50 py-2 px-3 text-sm outline-none transition-all focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-sm font-bold text-[#1a1a1a]">Compare at Price (₹)</label>
                                <input name="compareAtPrice" value={formData.compareAtPrice} onChange={handleChange} type="number" className="w-full rounded-lg border border-zinc-200 bg-zinc-50 py-2 px-3 text-sm outline-none transition-all focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <label className="text-sm font-bold text-[#1a1a1a]">SKU</label>
                                <input name="sku" value={formData.sku} onChange={handleChange} type="text" className="w-full rounded-lg border border-zinc-200 bg-zinc-50 py-2 px-3 text-sm outline-none transition-all focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-sm font-bold text-[#1a1a1a]">Available Quantity</label>
                                <input name="quantity" value={formData.quantity} onChange={handleChange} type="number" className="w-full rounded-lg border border-zinc-200 bg-zinc-50 py-2 px-3 text-sm outline-none transition-all focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="rounded-xl border border-zinc-200 bg-white shadow-sm p-6 space-y-4">
                        <h2 className="text-lg font-bold text-[#1a1a1a] mb-4">Organization</h2>
                        
                        <div className="space-y-1.5">
                            <label className="text-sm font-bold text-[#1a1a1a]">Status</label>
                            <select name="status" value={formData.status} onChange={handleChange} className="w-full rounded-lg border border-zinc-200 bg-zinc-50 py-2 px-3 text-sm outline-none transition-all focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500">
                                <option>Active</option>
                                <option>Draft</option>
                            </select>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-sm font-bold text-[#1a1a1a]">Category</label>
                            <select name="category" value={formData.category} onChange={handleChange} className="w-full rounded-lg border border-zinc-200 bg-zinc-50 py-2 px-3 text-sm outline-none transition-all focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500">
                                <option>Sarees</option>
                                <option>Kurtis</option>
                                <option>Western Wear</option>
                                <option>Salwar Sets</option>
                                <option>Accessories</option>
                            </select>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-sm font-bold text-[#1a1a1a]">Tags</label>
                            <input name="tags" value={formData.tags} onChange={handleChange} type="text" className="w-full rounded-lg border border-zinc-200 bg-zinc-50 py-2 px-3 text-sm outline-none transition-all focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                        </div>
                    </div>

                    <div className="rounded-xl border border-zinc-200 bg-white shadow-sm p-6 space-y-4">
                        <h2 className="text-lg font-bold text-[#1a1a1a] mb-4">Visibility Toggles</h2>
                        
                        <label className="flex items-center gap-3 cursor-pointer">
                            <input name="isFeatured" checked={formData.isFeatured} onChange={handleChange} type="checkbox" className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-zinc-300" />
                            <span className="text-sm font-bold text-[#1a1a1a]">Featured Product</span>
                        </label>
                        <label className="flex items-center gap-3 cursor-pointer">
                            <input name="isNewArrival" checked={formData.isNewArrival} onChange={handleChange} type="checkbox" className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-zinc-300" />
                            <span className="text-sm font-bold text-[#1a1a1a]">New Arrival</span>
                        </label>
                        <label className="flex items-center gap-3 cursor-pointer">
                            <input name="isBestSeller" checked={formData.isBestSeller} onChange={handleChange} type="checkbox" className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-zinc-300" />
                            <span className="text-sm font-bold text-[#1a1a1a]">Best Seller</span>
                        </label>
                    </div>

                    <button onClick={handleSubmit} className="w-full flex items-center justify-center gap-2 rounded-lg bg-indigo-600 py-3 text-sm font-bold text-white transition-colors hover:bg-indigo-700">
                        <CheckCircle2 className="w-4 h-4" />
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
}
