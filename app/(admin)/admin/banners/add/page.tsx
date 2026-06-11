"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, UploadCloud, CheckCircle2 } from "lucide-react";
import { useBanners } from "@/context/BannerContext";
import { useNotifications } from "@/context/NotificationContext";
import { useAlert } from "@/context/AlertContext";

export default function AddBannerPage() {
    const router = useRouter();
    const { addBanner } = useBanners();
    const { addNotification } = useNotifications();
    const { showAlert } = useAlert();

    const [formData, setFormData] = useState({
        title: "",
        subtitle: "",
        cta: "",
        link: "",
        type: "Image",
        placement: "Homepage Hero",
        position: 1,
        status: "Active",
        startDate: "",
        endDate: ""
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = () => {
        if (!formData.title || !formData.placement) {
            showAlert("Please provide a title and placement.", "warning");
            return;
        }

        addBanner({
            title: formData.title,
            subtitle: formData.subtitle,
            type: formData.type,
            placement: formData.placement,
            image: "/images/placeholder.png", // Mocked image
            link: formData.link,
            status: formData.status,
            clicks: 0,
            conversion: "0.0%",
            position: Number(formData.position) || 1,
            cta: formData.cta,
            startDate: formData.startDate,
            endDate: formData.endDate
        });

        addNotification({
            title: "Banner Created",
            message: `Banner "${formData.title}" has been successfully created.`,
            type: "alert"
        });

        showAlert(`Banner "${formData.title}" added successfully!`, "success");

        router.push("/admin/banners");
    };

    return (
        <div className="space-y-6 max-w-5xl mx-auto pb-10">
            <div className="flex items-center gap-4">
                <Link href="/admin/banners" className="p-2 rounded-full hover:bg-zinc-100 transition-colors">
                    <ArrowLeft className="h-5 w-5 text-zinc-600" />
                </Link>
                <div>
                    <h1 className="text-2xl font-bold text-[#1a1a1a]">Add New Banner</h1>
                    <p className="text-sm text-zinc-500 mt-1">Create a new promotional banner for the storefront.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    {/* Basic Info */}
                    <div className="rounded-xl border border-zinc-200 bg-white shadow-sm p-6 space-y-4">
                        <h2 className="text-lg font-bold text-[#1a1a1a] mb-4">Banner Details</h2>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <label className="text-sm font-bold text-[#1a1a1a]">Title</label>
                                <input name="title" value={formData.title} onChange={handleChange} type="text" placeholder="e.g. Summer Sale 2026" className="w-full rounded-lg border border-zinc-200 bg-zinc-50 py-2 px-3 text-sm outline-none transition-all focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-sm font-bold text-[#1a1a1a]">Subtitle</label>
                                <input name="subtitle" value={formData.subtitle} onChange={handleChange} type="text" placeholder="e.g. Up to 50% Off" className="w-full rounded-lg border border-zinc-200 bg-zinc-50 py-2 px-3 text-sm outline-none transition-all focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <label className="text-sm font-bold text-[#1a1a1a]">CTA Text</label>
                                <input name="cta" value={formData.cta} onChange={handleChange} type="text" placeholder="e.g. Shop Now" className="w-full rounded-lg border border-zinc-200 bg-zinc-50 py-2 px-3 text-sm outline-none transition-all focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                            </div>
                            <div className="space-y-1.5">
                                <label className="text-sm font-bold text-[#1a1a1a]">CTA URL</label>
                                <input name="link" value={formData.link} onChange={handleChange} type="text" placeholder="e.g. /collections/summer" className="w-full rounded-lg border border-zinc-200 bg-zinc-50 py-2 px-3 text-sm outline-none transition-all focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                            </div>
                        </div>
                    </div>

                    {/* Image Upload */}
                    <div className="rounded-xl border border-zinc-200 bg-white shadow-sm p-6 space-y-4">
                        <h2 className="text-lg font-bold text-[#1a1a1a] mb-4">Media</h2>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-[#1a1a1a]">Desktop Image</label>
                                <div className="border-2 border-dashed border-zinc-200 rounded-xl p-8 flex flex-col items-center justify-center bg-zinc-50 cursor-pointer hover:bg-zinc-100 transition-colors">
                                    <UploadCloud className="w-8 h-8 text-zinc-400 mb-3" />
                                    <p className="text-sm font-bold text-[#1a1a1a]">Upload Image</p>
                                    <p className="text-xs text-zinc-500 mt-1">1920 x 800px recommended</p>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-[#1a1a1a]">Mobile Image</label>
                                <div className="border-2 border-dashed border-zinc-200 rounded-xl p-8 flex flex-col items-center justify-center bg-zinc-50 cursor-pointer hover:bg-zinc-100 transition-colors">
                                    <UploadCloud className="w-8 h-8 text-zinc-400 mb-3" />
                                    <p className="text-sm font-bold text-[#1a1a1a]">Upload Image</p>
                                    <p className="text-xs text-zinc-500 mt-1">800 x 1200px recommended</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    {/* Status & Schedule */}
                    <div className="rounded-xl border border-zinc-200 bg-white shadow-sm p-6 space-y-4">
                        <h2 className="text-lg font-bold text-[#1a1a1a] mb-4">Settings</h2>
                        
                        <div className="space-y-1.5">
                            <label className="text-sm font-bold text-[#1a1a1a]">Status</label>
                            <select name="status" value={formData.status} onChange={handleChange} className="w-full rounded-lg border border-zinc-200 bg-zinc-50 py-2 px-3 text-sm outline-none transition-all focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500">
                                <option>Active</option>
                                <option>Scheduled</option>
                                <option>Draft</option>
                                <option>Inactive</option>
                            </select>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-sm font-bold text-[#1a1a1a]">Placement</label>
                            <select name="placement" value={formData.placement} onChange={handleChange} className="w-full rounded-lg border border-zinc-200 bg-zinc-50 py-2 px-3 text-sm outline-none transition-all focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500">
                                <option>Homepage Hero</option>
                                <option>Homepage Middle</option>
                                <option>Category Top</option>
                            </select>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-sm font-bold text-[#1a1a1a]">Position</label>
                            <input name="position" value={formData.position} onChange={handleChange} type="number" placeholder="1" className="w-full rounded-lg border border-zinc-200 bg-zinc-50 py-2 px-3 text-sm outline-none transition-all focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                        </div>
                    </div>

                    <div className="rounded-xl border border-zinc-200 bg-white shadow-sm p-6 space-y-4">
                        <h2 className="text-lg font-bold text-[#1a1a1a] mb-4">Schedule</h2>
                        
                        <div className="space-y-1.5">
                            <label className="text-sm font-bold text-[#1a1a1a]">Start Date</label>
                            <input name="startDate" value={formData.startDate} onChange={handleChange} type="date" className="w-full rounded-lg border border-zinc-200 bg-zinc-50 py-2 px-3 text-sm outline-none transition-all focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-sm font-bold text-[#1a1a1a]">End Date</label>
                            <input name="endDate" value={formData.endDate} onChange={handleChange} type="date" className="w-full rounded-lg border border-zinc-200 bg-zinc-50 py-2 px-3 text-sm outline-none transition-all focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500" />
                        </div>
                    </div>

                    <button onClick={handleSubmit} className="w-full flex items-center justify-center gap-2 rounded-lg bg-indigo-600 py-3 text-sm font-bold text-white transition-colors hover:bg-indigo-700">
                        <CheckCircle2 className="w-4 h-4" />
                        Save Banner
                    </button>
                </div>
            </div>
        </div>
    );
}
