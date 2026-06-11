"use client";

import React, { createContext, useContext, ReactNode } from "react";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { mockCustomers } from "@/lib/mock-data";

export interface Customer {
    id: string;
    name: string;
    email: string;
    phone: string;
    address: string;
    orders: number;
    totalSpent: number;
    status: string;
    joined: string;
    clv: number;
    churnRisk: string;
    lastActive: string;
    wishlistCount: number;
    cartActivity: string;
}

interface CustomerContextType {
    customers: Customer[];
    addCustomer: (customer: Omit<Customer, "id">) => void;
    updateCustomer: (id: string, customer: Partial<Customer>) => void;
    deleteCustomer: (id: string) => void;
}

const CustomerContext = createContext<CustomerContextType | undefined>(undefined);

export function CustomerProvider({ children }: { children: ReactNode }) {
    const [customers, setCustomers] = useLocalStorage<Customer[]>("admin_customers", mockCustomers);

    const addCustomer = (customerData: Omit<Customer, "id">) => {
        setCustomers(prev => {
            const newId = `CUS-${Math.floor(1000 + Math.random() * 9000)}`;
            return [{ ...customerData, id: newId }, ...prev];
        });
    };

    const updateCustomer = (id: string, customerData: Partial<Customer>) => {
        setCustomers(prev => prev.map(c => c.id === id ? { ...c, ...customerData } : c));
    };

    const deleteCustomer = (id: string) => {
        setCustomers(prev => prev.filter(c => c.id !== id));
    };

    return (
        <CustomerContext.Provider value={{ customers, addCustomer, updateCustomer, deleteCustomer }}>
            {children}
        </CustomerContext.Provider>
    );
}

export function useCustomers() {
    const context = useContext(CustomerContext);
    if (context === undefined) {
        throw new Error("useCustomers must be used within a CustomerProvider");
    }
    return context;
}
