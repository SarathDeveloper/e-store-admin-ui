"use client";

import { useAdmin, Product } from "@/context/AdminContext";
import { useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Edit2, Trash2, Image as ImageIcon } from "lucide-react";
import Image from "next/image";

export default function AdminProducts() {
    const { products, addProduct, updateProduct, deleteProduct } = useAdmin();
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [isAddMode, setIsAddMode] = useState(false);
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

    // Form State
    const [formData, setFormData] = useState<Partial<Product>>({
        title: "", price: "", oldPrice: "", category: "Sarees", color: "bg-zinc-100", badge: "", image: "/hero-tailor.png", description: ""
    });

    const openEditDialog = (product: Product) => {
        setSelectedProduct(product);
        setFormData(product);
        setIsAddMode(false);
    };

    const openAddDialog = () => {
        setSelectedProduct(null);
        setFormData({ title: "", price: "", oldPrice: "", category: "Sarees", color: "bg-zinc-100", badge: "", image: "/hero-tailor.png", description: "" });
        setIsAddMode(true);
    };

    const openDeleteDialog = (product: Product) => {
        setSelectedProduct(product);
        setIsDeleteDialogOpen(true);
    };

    const handleSave = () => {
        if (!formData.title || !formData.price || !formData.category) return; // Add better validation later

        if (isAddMode) {
            addProduct(formData as Omit<Product, "id">);
        } else if (selectedProduct) {
            updateProduct(selectedProduct.id, formData);
        }

        setIsAddMode(false);
        setSelectedProduct(null);
    };

    const handleDelete = () => {
        if (selectedProduct) {
            deleteProduct(selectedProduct.id);
            setIsDeleteDialogOpen(false);
            setSelectedProduct(null);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div className="flex flex-col gap-2">
                    <h1 className="text-2xl font-bold text-[#1a1a1a]">Product List</h1>
                    <p className="text-zinc-400 text-sm">Manage inventory, pricing, and product details.</p>
                </div>
                <Button className="bg-primary text-white rounded-full px-6 shadow-lg shadow-primary/20 hover:bg-primary/90" onClick={openAddDialog}>
                    <Plus className="w-4 h-4 mr-2" /> Add New Product
                </Button>
            </div>

            <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm overflow-hidden p-6">
                <Table>
                    <TableHeader>
                        <TableRow className="border-zinc-100 hover:bg-transparent">
                            <TableHead className="font-bold text-zinc-400 uppercase tracking-widest text-xs w-16">Image</TableHead>
                            <TableHead className="font-bold text-zinc-400 uppercase tracking-widest text-xs">Product Details</TableHead>
                            <TableHead className="font-bold text-zinc-400 uppercase tracking-widest text-xs">Category</TableHead>
                            <TableHead className="font-bold text-zinc-400 uppercase tracking-widest text-xs">Price</TableHead>
                            <TableHead className="font-bold text-zinc-400 uppercase tracking-widest text-xs">Badge</TableHead>
                            <TableHead className="font-bold text-zinc-400 uppercase tracking-widest text-xs text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {products.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} className="text-center py-10 text-zinc-400">No products found.</TableCell>
                            </TableRow>
                        ) : products.map((product) => (
                            <TableRow key={product.id} className="border-zinc-100 hover:bg-zinc-50/50">
                                <TableCell>
                                    <div className="relative w-12 h-12 rounded-xl overflow-hidden border border-zinc-100 bg-zinc-50 flex items-center justify-center">
                                        {product.image ? (
                                            <Image src={product.image} alt={product.title} fill className="object-cover" />
                                        ) : (
                                            <ImageIcon className="w-4 h-4 text-zinc-300" />
                                        )}
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <div className="font-bold text-[#1a1a1a] text-sm">{product.title}</div>
                                    <div className="text-xs text-zinc-400 max-w-[250px] truncate">{product.description}</div>
                                </TableCell>
                                <TableCell className="text-zinc-600 font-medium">
                                    {product.category}
                                </TableCell>
                                <TableCell>
                                    <div className="flex flex-col">
                                        <span className="font-bold">{product.price}</span>
                                        {product.oldPrice && <span className="text-xs text-zinc-400 line-through">{product.oldPrice}</span>}
                                    </div>
                                </TableCell>
                                <TableCell>
                                    {product.badge ? (
                                        <Badge variant="outline" className="border-primary/20 bg-primary/5 text-primary">
                                            {product.badge}
                                        </Badge>
                                    ) : (
                                        <span className="text-zinc-300 text-xs">-</span>
                                    )}
                                </TableCell>
                                <TableCell className="text-right">
                                    <div className="flex justify-end items-center gap-2">
                                        <Button variant="ghost" size="icon" className="rounded-xl text-zinc-400 hover:text-primary hover:bg-primary/5" onClick={() => openEditDialog(product)}>
                                            <Edit2 className="w-4 h-4" />
                                        </Button>
                                        <Button variant="ghost" size="icon" className="rounded-xl text-zinc-400 hover:text-red-600 hover:bg-red-50" onClick={() => openDeleteDialog(product)}>
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>

            {/* Add/Edit Product Dialog */}
            <Dialog open={isAddMode || (!!selectedProduct && !isDeleteDialogOpen)} onOpenChange={(open) => {
                if (!open) {
                    setIsAddMode(false);
                    setSelectedProduct(null);
                }
            }}>
                <DialogContent className="sm:max-w-[700px] overflow-y-auto max-h-[90vh]">
                    <DialogHeader>
                        <DialogTitle>{isAddMode ? "Add New Product" : "Edit Product"}</DialogTitle>
                        <DialogDescription>
                            {isAddMode ? "Enter details for the new product." : `Make changes to ${selectedProduct?.title}.`}
                        </DialogDescription>
                    </DialogHeader>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Product Title</label>
                                <Input name="title" value={formData.title} onChange={handleChange} placeholder="e.g. Red Banarasi Saree" className="rounded-xl" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Price</label>
                                    <Input name="price" value={formData.price} onChange={handleChange} placeholder="e.g. ₹4,999" className="rounded-xl" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Old Price</label>
                                    <Input name="oldPrice" value={formData.oldPrice} onChange={handleChange} placeholder="Optional" className="rounded-xl" />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Category</label>
                                    <select
                                        name="category"
                                        value={formData.category}
                                        onChange={handleChange}
                                        className="flex h-10 w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                        <option value="Sarees">Sarees</option>
                                        <option value="Blouse Designs">Blouse Designs</option>
                                        <option value="Bridal Collections">Bridal Collections</option>
                                        <option value="Accessories">Accessories</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Badge</label>
                                    <Input name="badge" value={formData.badge || ""} onChange={handleChange} placeholder="e.g. New, Premium" className="rounded-xl" />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Image Path</label>
                                <Input name="image" value={formData.image} onChange={handleChange} placeholder="/images/boutique/product-1.png" className="rounded-xl" />
                                <div className="text-[10px] text-zinc-400 mt-1">Relative path to image in public folder.</div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Description</label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    className="flex min-h-[120px] w-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 ring-offset-white placeholder:text-zinc-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                    placeholder="Product description..."
                                />
                            </div>
                        </div>
                    </div>

                    <DialogFooter>
                        <Button variant="outline" className="rounded-xl" onClick={() => { setIsAddMode(false); setSelectedProduct(null); }}>Cancel</Button>
                        <Button className="rounded-xl" onClick={handleSave}>Save Product</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Delete Confirmation Dialog */}
            <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle className="text-red-600">Delete Product</DialogTitle>
                        <DialogDescription>
                            Are you sure you want to delete &quot;{selectedProduct?.title}&quot;? This action cannot be undone.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter className="mt-4">
                        <Button variant="outline" className="rounded-xl" onClick={() => setIsDeleteDialogOpen(false)}>Cancel</Button>
                        <Button variant="destructive" className="rounded-xl" onClick={handleDelete}>Delete Permanently</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

        </div>
    );
}
