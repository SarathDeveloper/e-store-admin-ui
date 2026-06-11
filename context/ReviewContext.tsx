"use client";

import React, { createContext, useContext, ReactNode } from "react";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { mockReviews } from "@/lib/mock-data";

export interface Review {
    id: string;
    product: string;
    customer: string;
    rating: number;
    comment: string;
    date: string;
    status: string;
}

interface ReviewContextType {
    reviews: Review[];
    addReview: (review: Omit<Review, "id">) => void;
    updateReviewStatus: (id: string, status: string) => void;
    deleteReview: (id: string) => void;
}

const ReviewContext = createContext<ReviewContextType | undefined>(undefined);

export function ReviewProvider({ children }: { children: ReactNode }) {
    const [reviews, setReviews] = useLocalStorage<Review[]>("admin_reviews", mockReviews);

    const addReview = (reviewData: Omit<Review, "id">) => {
        setReviews(prev => {
            const newId = `REV-${Math.floor(100 + Math.random() * 900)}`;
            return [{ ...reviewData, id: newId }, ...prev];
        });
    };

    const updateReviewStatus = (id: string, status: string) => {
        setReviews(prev => prev.map(r => r.id === id ? { ...r, status } : r));
    };

    const deleteReview = (id: string) => {
        setReviews(prev => prev.filter(r => r.id !== id));
    };

    return (
        <ReviewContext.Provider value={{ reviews, addReview, updateReviewStatus, deleteReview }}>
            {children}
        </ReviewContext.Provider>
    );
}

export function useReviews() {
    const context = useContext(ReviewContext);
    if (context === undefined) {
        throw new Error("useReviews must be used within a ReviewProvider");
    }
    return context;
}
