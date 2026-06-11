"use client";
import AdminSidebar from "@/components/admin/admin-sidebar";
import AdminNav from "@/components/admin/admin-nav";
import { Providers } from "@/context/Providers";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <Providers>
            <AdminContent>{children}</AdminContent>
        </Providers>
    );
}

function AdminContent({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-dvh bg-[#fcfcfc] flex relative overflow-x-hidden">
            <AdminSidebar />
            <div className="flex min-w-0 flex-1 flex-col md:ml-64">
                <AdminNav />
                <main className="flex-1 px-4 py-4 sm:px-6 lg:px-8 lg:py-6">
                    <div className="mx-auto w-full max-w-[1600px]">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
