"use client";

import React, { ReactNode } from "react";
import { ProductProvider } from "./ProductContext";
import { OrderProvider } from "./OrderContext";
import { CustomerProvider } from "./CustomerContext";
import { BannerProvider } from "./BannerContext";
import { CouponProvider } from "./CouponContext";
import { ReviewProvider } from "./ReviewContext";
import { CategoryProvider } from "./CategoryContext";
import { NotificationProvider } from "./NotificationContext";
import { AdminProvider } from "./AdminContext";
import { AlertProvider } from "./AlertContext";

export function Providers({ children }: { children: ReactNode }) {
    return (
        <AlertProvider>
            <AdminProvider>
                <NotificationProvider>
                    <ProductProvider>
                        <OrderProvider>
                            <CustomerProvider>
                                <BannerProvider>
                                    <CouponProvider>
                                        <ReviewProvider>
                                            <CategoryProvider>
                                                {children}
                                            </CategoryProvider>
                                        </ReviewProvider>
                                    </CouponProvider>
                                </BannerProvider>
                            </CustomerProvider>
                        </OrderProvider>
                    </ProductProvider>
                </NotificationProvider>
            </AdminProvider>
        </AlertProvider>
    );
}
