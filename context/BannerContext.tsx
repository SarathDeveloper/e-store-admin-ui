"use client";

import React, { createContext, useContext, ReactNode } from "react";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { mockBanners } from "@/lib/mock-data";

export interface Banner {
    id: string;
    title: string;
    subtitle: string;
    type: string;
    placement: string;
    image: string;
    link: string;
    status: string;
    clicks: number;
    conversion: string;
    position: number;
    cta: string;
    startDate: string;
    endDate: string;
}

interface BannerContextType {
    banners: Banner[];
    addBanner: (banner: Omit<Banner, "id">) => void;
    updateBanner: (id: string, banner: Partial<Banner>) => void;
    deleteBanner: (id: string) => void;
}

const BannerContext = createContext<BannerContextType | undefined>(undefined);

export function BannerProvider({ children }: { children: ReactNode }) {
    const [banners, setBanners] = useLocalStorage<Banner[]>("admin_banners", mockBanners);

    const addBanner = (bannerData: Omit<Banner, "id">) => {
        setBanners(prev => {
            const newId = `BAN-${Math.floor(10 + Math.random() * 90)}`;
            return [{ ...bannerData, id: newId }, ...prev];
        });
    };

    const updateBanner = (id: string, bannerData: Partial<Banner>) => {
        setBanners(prev => prev.map(b => b.id === id ? { ...b, ...bannerData } : b));
    };

    const deleteBanner = (id: string) => {
        setBanners(prev => prev.filter(b => b.id !== id));
    };

    return (
        <BannerContext.Provider value={{ banners, addBanner, updateBanner, deleteBanner }}>
            {children}
        </BannerContext.Provider>
    );
}

export function useBanners() {
    const context = useContext(BannerContext);
    if (context === undefined) {
        throw new Error("useBanners must be used within a BannerProvider");
    }
    return context;
}
