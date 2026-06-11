"use client";

import React, { createContext, useContext, ReactNode } from "react";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { mockProducts } from "@/lib/mock-data";

export interface Product {
    id: string;
    title: string;
    price: number;
    compareAtPrice: number | null;
    sku: string;
    barcode: string;
    quantity: number;
    status: string;
    category: string;
    tags: string[];
    isFeatured: boolean;
    isNewArrival: boolean;
    isBestSeller: boolean;
    description: string;
    image: string;
    options: { name: string; values: string[] }[];
}

interface ProductContextType {
    products: Product[];
    addProduct: (product: Omit<Product, "id">) => void;
    updateProduct: (id: string, product: Partial<Product>) => void;
    deleteProduct: (id: string) => void;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export function ProductProvider({ children }: { children: ReactNode }) {
    const [products, setProducts] = useLocalStorage<Product[]>("admin_products", mockProducts);

    const addProduct = (productData: Omit<Product, "id">) => {
        setProducts(prev => {
            const newId = `PRD-${String(prev.length + 1).padStart(3, '0')}`;
            return [{ ...productData, id: newId }, ...prev];
        });
    };

    const updateProduct = (id: string, productData: Partial<Product>) => {
        setProducts(prev => prev.map(p => p.id === id ? { ...p, ...productData } : p));
    };

    const deleteProduct = (id: string) => {
        setProducts(prev => prev.filter(p => p.id !== id));
    };

    return (
        <ProductContext.Provider value={{ products, addProduct, updateProduct, deleteProduct }}>
            {children}
        </ProductContext.Provider>
    );
}

export function useProducts() {
    const context = useContext(ProductContext);
    if (context === undefined) {
        throw new Error("useProducts must be used within a ProductProvider");
    }
    return context;
}
