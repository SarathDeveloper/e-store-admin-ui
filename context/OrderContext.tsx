"use client";

import React, { createContext, useContext, ReactNode } from "react";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { mockOrders } from "@/lib/mock-data";

export interface Order {
    id: string;
    customer: string;
    date: string;
    items: number;
    total: number;
    status: string;
    payment: string;
    timeline: string[];
}

interface OrderContextType {
    orders: Order[];
    addOrder: (order: Omit<Order, "id">) => void;
    updateOrderStatus: (id: string, status: string) => void;
    deleteOrder: (id: string) => void;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export function OrderProvider({ children }: { children: ReactNode }) {
    const [orders, setOrders] = useLocalStorage<Order[]>("admin_orders", mockOrders);

    const addOrder = (orderData: Omit<Order, "id">) => {
        setOrders(prev => {
            const newId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
            return [{ ...orderData, id: newId }, ...prev];
        });
    };

    const updateOrderStatus = (id: string, status: string) => {
        setOrders(prev => prev.map(o => {
            if (o.id === id) {
                const newTimeline = [...o.timeline, status];
                // simple deduplication if the status is already the last one
                if (o.timeline[o.timeline.length - 1] === status) {
                    newTimeline.pop();
                }
                return { ...o, status, timeline: newTimeline };
            }
            return o;
        }));
    };

    const deleteOrder = (id: string) => {
        setOrders(prev => prev.filter(o => o.id !== id));
    };

    return (
        <OrderContext.Provider value={{ orders, addOrder, updateOrderStatus, deleteOrder }}>
            {children}
        </OrderContext.Provider>
    );
}

export function useOrders() {
    const context = useContext(OrderContext);
    if (context === undefined) {
        throw new Error("useOrders must be used within an OrderProvider");
    }
    return context;
}
