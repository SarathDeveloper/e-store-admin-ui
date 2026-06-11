"use client";

import React, { createContext, useContext, ReactNode } from "react";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { mockCoupons } from "@/lib/mock-data";

export interface Coupon {
    id: string;
    code: string;
    type: string;
    value: string;
    expiry: string;
    usageLimit: number;
    used: number;
    status: string;
}

interface CouponContextType {
    coupons: Coupon[];
    addCoupon: (coupon: Omit<Coupon, "id">) => void;
    updateCoupon: (id: string, coupon: Partial<Coupon>) => void;
    deleteCoupon: (id: string) => void;
}

const CouponContext = createContext<CouponContextType | undefined>(undefined);

export function CouponProvider({ children }: { children: ReactNode }) {
    const [coupons, setCoupons] = useLocalStorage<Coupon[]>("admin_coupons", mockCoupons);

    const addCoupon = (couponData: Omit<Coupon, "id">) => {
        setCoupons(prev => {
            const newId = `CPN-${Math.floor(100 + Math.random() * 900)}`;
            return [{ ...couponData, id: newId }, ...prev];
        });
    };

    const updateCoupon = (id: string, couponData: Partial<Coupon>) => {
        setCoupons(prev => prev.map(c => c.id === id ? { ...c, ...couponData } : c));
    };

    const deleteCoupon = (id: string) => {
        setCoupons(prev => prev.filter(c => c.id !== id));
    };

    return (
        <CouponContext.Provider value={{ coupons, addCoupon, updateCoupon, deleteCoupon }}>
            {children}
        </CouponContext.Provider>
    );
}

export function useCoupons() {
    const context = useContext(CouponContext);
    if (context === undefined) {
        throw new Error("useCoupons must be used within a CouponProvider");
    }
    return context;
}
