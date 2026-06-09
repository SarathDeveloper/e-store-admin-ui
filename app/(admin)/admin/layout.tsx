"use client";
import AdminSidebar from "@/components/admin/admin-sidebar";
import AdminNav from "@/components/admin/admin-nav";
import { AdminProvider, useAdmin } from "@/context/AdminContext";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <AdminProvider>
            <AdminContent>{children}</AdminContent>
        </AdminProvider>
    );
}

function AdminContent({ children }: { children: React.ReactNode }) {
    const { isSidebarOpen } = useAdmin();

    return (
        <div className="min-h-screen bg-[#fcfcfc] flex relative overflow-x-hidden">
            <AdminSidebar />
            <div className={`grow flex flex-col h-screen overflow-y-auto transition-all duration-300 ${isSidebarOpen ? 'md:ml-64' : 'ml-0 md:ml-64'}`}>
                <AdminNav />
                <main className="p-4 md:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
