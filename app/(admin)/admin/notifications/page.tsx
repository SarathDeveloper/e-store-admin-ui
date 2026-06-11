"use client";

import { Bell, ShoppingBag, Package, Tag, UserPlus, AlertTriangle, Check } from "lucide-react";
import { useNotifications, Notification } from "@/context/NotificationContext";

export default function NotificationsPage() {
    const { notifications, markAllAsRead, markAsRead } = useNotifications();

    const getIconForType = (type: string) => {
        switch(type) {
            case "alert": return <AlertTriangle className="w-5 h-5" />;
            case "order": return <ShoppingBag className="w-5 h-5" />;
            case "coupon": return <Tag className="w-5 h-5" />;
            case "user": return <UserPlus className="w-5 h-5" />;
            case "return": return <Package className="w-5 h-5" />;
            default: return <Bell className="w-5 h-5" />;
        }
    };

    const getColorForType = (type: string) => {
        switch(type) {
            case "alert": return "bg-rose-100 text-rose-600";
            case "order": return "bg-indigo-100 text-indigo-600";
            case "coupon": return "bg-amber-100 text-amber-600";
            case "user": return "bg-green-100 text-green-600";
            case "return": return "bg-orange-100 text-orange-600";
            default: return "bg-zinc-100 text-zinc-600";
        }
    };

    const getBgForType = (type: string, read: boolean) => {
        if (read) return "hover:bg-zinc-50 bg-white";
        switch(type) {
            case "alert": return "bg-rose-50/30 hover:bg-zinc-50";
            case "return": return "bg-orange-50/30 hover:bg-zinc-50";
            default: return "bg-zinc-50 hover:bg-zinc-100";
        }
    };

    const formatTime = (timeStr: string) => {
        const time = new Date(timeStr);
        const now = new Date();
        const diffMs = now.getTime() - time.getTime();
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMins / 60);
        const diffDays = Math.floor(diffHours / 24);

        if (diffMins < 60) return `${diffMins || 1} mins ago`;
        if (diffHours < 24) return `${diffHours} hours ago`;
        if (diffDays === 1) return `1 day ago`;
        return `${diffDays} days ago`;
    };

    return (
        <div className="space-y-6 max-w-4xl mx-auto pb-10">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-[#1a1a1a]">Notification Center</h1>
                    <p className="text-sm text-zinc-500 mt-1">System alerts and store activity feed.</p>
                </div>
                <button onClick={markAllAsRead} className="text-sm font-bold text-indigo-600 hover:underline">Mark all as read</button>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white shadow-sm overflow-hidden">
                <div className="divide-y divide-zinc-100">
                    {notifications.length === 0 ? (
                        <div className="p-6 text-center text-zinc-500">No notifications.</div>
                    ) : (
                        notifications.map((notification: Notification) => (
                            <div key={notification.id} className={`p-4 sm:p-6 flex gap-4 transition-colors ${getBgForType(notification.type, notification.read)}`}>
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${getColorForType(notification.type)}`}>
                                    {getIconForType(notification.type)}
                                </div>
                                <div className="grow">
                                    <div className="flex items-center justify-between mb-1">
                                        <h3 className={`font-bold ${!notification.read ? "text-[#1a1a1a]" : "text-zinc-600"}`}>{notification.title}</h3>
                                        <span className="text-xs text-zinc-400">{formatTime(notification.time)}</span>
                                    </div>
                                    <p className={`text-sm ${!notification.read ? "text-zinc-800 font-medium" : "text-zinc-500"}`}>{notification.message}</p>
                                    
                                    {!notification.read && (
                                        <div className="mt-3 flex items-center gap-2">
                                            <button onClick={() => markAsRead(notification.id)} className="flex items-center gap-1 text-xs font-bold text-zinc-500 hover:text-indigo-600 transition-colors">
                                                <Check className="w-3.5 h-3.5" /> Mark as read
                                            </button>
                                        </div>
                                    )}
                                </div>
                                {!notification.read && (
                                    <div className="w-2 h-2 rounded-full bg-indigo-600 shrink-0 self-center"></div>
                                )}
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
