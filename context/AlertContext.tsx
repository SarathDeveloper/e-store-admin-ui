"use client";

import React, { createContext, useContext, ReactNode, useState, useCallback } from "react";
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

export type AlertType = "success" | "error" | "info" | "warning";

interface Alert {
    id: string;
    message: string;
    type: AlertType;
    duration?: number;
}

interface AlertContextType {
    showAlert: (message: string, type?: AlertType, duration?: number) => void;
}

const AlertContext = createContext<AlertContextType | undefined>(undefined);

export function AlertProvider({ children }: { children: ReactNode }) {
    const [alerts, setAlerts] = useState<Alert[]>([]);

    const showAlert = useCallback((message: string, type: AlertType = "info", duration: number = 4000) => {
        const id = Math.random().toString(36).substring(2, 9);
        setAlerts((prev) => [...prev, { id, message, type, duration }]);

        if (duration > 0) {
            setTimeout(() => {
                removeAlert(id);
            }, duration);
        }
    }, []);

    const removeAlert = useCallback((id: string) => {
        setAlerts((prev) => prev.filter((alert) => alert.id !== id));
    }, []);

    return (
        <AlertContext.Provider value={{ showAlert }}>
            {children}
            <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 pointer-events-none">
                {alerts.map((alert) => (
                    <div
                        key={alert.id}
                        className={cn(
                            "pointer-events-auto flex items-start gap-3 p-4 rounded-xl shadow-xl border backdrop-blur-md transition-all duration-300 transform translate-y-0 opacity-100 max-w-sm w-full",
                            alert.type === "success" && "bg-emerald-50/95 border-emerald-200 text-emerald-900 dark:bg-emerald-950/95 dark:border-emerald-800 dark:text-emerald-100",
                            alert.type === "error" && "bg-red-50/95 border-red-200 text-red-900 dark:bg-red-950/95 dark:border-red-800 dark:text-red-100",
                            alert.type === "warning" && "bg-amber-50/95 border-amber-200 text-amber-900 dark:bg-amber-950/95 dark:border-amber-800 dark:text-amber-100",
                            alert.type === "info" && "bg-blue-50/95 border-blue-200 text-blue-900 dark:bg-blue-950/95 dark:border-blue-800 dark:text-blue-100"
                        )}
                        style={{
                            animation: "slideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards"
                        }}
                    >
                        <div className="shrink-0 mt-0.5">
                            {alert.type === "success" && <CheckCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />}
                            {alert.type === "error" && <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400" />}
                            {alert.type === "warning" && <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400" />}
                            {alert.type === "info" && <Info className="w-5 h-5 text-blue-600 dark:text-blue-400" />}
                        </div>
                        <div className="flex-1 pr-2">
                            <p className="text-sm font-semibold">{alert.message}</p>
                        </div>
                        <button
                            onClick={() => removeAlert(alert.id)}
                            className="shrink-0 -mt-1 -mr-1 p-1.5 rounded-lg opacity-70 hover:opacity-100 hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                ))}
            </div>
            <style dangerouslySetInnerHTML={{__html: `
                @keyframes slideIn {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
            `}} />
        </AlertContext.Provider>
    );
}

export function useAlert() {
    const context = useContext(AlertContext);
    if (context === undefined) {
        throw new Error("useAlert must be used within an AlertProvider");
    }
    return context;
}
