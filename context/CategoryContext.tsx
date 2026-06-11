"use client";

import React, { createContext, useContext, ReactNode } from "react";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { mockCategories } from "@/lib/mock-data";

export interface Category {
    id: string;
    name: string;
    slug: string;
    parent: string | null;
    status: string;
    count: number;
    description: string;
    icon: string;
}

interface CategoryContextType {
    categories: Category[];
    addCategory: (category: Omit<Category, "id">) => void;
    updateCategory: (id: string, category: Partial<Category>) => void;
    deleteCategory: (id: string) => void;
}

const CategoryContext = createContext<CategoryContextType | undefined>(undefined);

export function CategoryProvider({ children }: { children: ReactNode }) {
    const [categories, setCategories] = useLocalStorage<Category[]>("admin_categories", mockCategories);

    const addCategory = (categoryData: Omit<Category, "id">) => {
        setCategories(prev => {
            const newId = `CAT-W${String(prev.length + 1).padStart(2, '0')}`;
            return [{ ...categoryData, id: newId }, ...prev];
        });
    };

    const updateCategory = (id: string, categoryData: Partial<Category>) => {
        setCategories(prev => prev.map(c => c.id === id ? { ...c, ...categoryData } : c));
    };

    const deleteCategory = (id: string) => {
        setCategories(prev => prev.filter(c => c.id !== id));
    };

    return (
        <CategoryContext.Provider value={{ categories, addCategory, updateCategory, deleteCategory }}>
            {children}
        </CategoryContext.Provider>
    );
}

export function useCategories() {
    const context = useContext(CategoryContext);
    if (context === undefined) {
        throw new Error("useCategories must be used within a CategoryProvider");
    }
    return context;
}
