"use client";

import React, { createContext, useContext, ReactNode } from "react";
import { useLocalStorage } from "@/hooks/use-local-storage";

export interface Notification {
    id: string;
    title: string;
    message: string;
    type: "order" | "alert" | "coupon" | "user" | "return";
    time: string;
    read: boolean;
}

const initialNotifications: Notification[] = [
    { id: "NOTIF-1", title: "Low Stock Alert", message: 'Product "Kanchipuram Pure Silk" (SKU: SAR-01) is running low. Only 2 items left in stock.', type: "alert", time: new Date(Date.now() - 1000 * 60 * 10).toISOString(), read: false },
    { id: "NOTIF-2", title: "New Order Received", message: "Order #9905 placed by Kavitha M for ₹15,400. Payment verified.", type: "order", time: new Date(Date.now() - 1000 * 60 * 120).toISOString(), read: false },
    { id: "NOTIF-3", title: "Coupon Usage Milestone", message: 'Coupon "SUMMER50" has been used 4,250 times. Approaching limit of 5,000.', type: "coupon", time: new Date(Date.now() - 1000 * 60 * 300).toISOString(), read: true },
    { id: "NOTIF-4", title: "New Customer Registration", message: "Ananya Desai registered an account from Chennai.", type: "user", time: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), read: true },
    { id: "NOTIF-5", title: "Return Requested", message: "Return requested for Order #9904. Reason: Size issue.", type: "return", time: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(), read: false },
];

interface NotificationContextType {
    notifications: Notification[];
    addNotification: (notification: Omit<Notification, "id" | "read" | "time">) => void;
    markAsRead: (id: string) => void;
    markAllAsRead: () => void;
    unreadCount: number;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export function NotificationProvider({ children }: { children: ReactNode }) {
    const [notifications, setNotifications] = useLocalStorage<Notification[]>("admin_notifications", initialNotifications);

    const addNotification = (notificationData: Omit<Notification, "id" | "read" | "time">) => {
        setNotifications(prev => {
            const newId = `NOTIF-${Date.now()}`;
            return [{ ...notificationData, id: newId, read: false, time: new Date().toISOString() }, ...prev];
        });
    };

    const markAsRead = (id: string) => {
        setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    };

    const markAllAsRead = () => {
        setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    };

    const unreadCount = notifications.filter(n => !n.read).length;

    return (
        <NotificationContext.Provider value={{ notifications, addNotification, markAsRead, markAllAsRead, unreadCount }}>
            {children}
        </NotificationContext.Provider>
    );
}

export function useNotifications() {
    const context = useContext(NotificationContext);
    if (context === undefined) {
        throw new Error("useNotifications must be used within a NotificationProvider");
    }
    return context;
}
