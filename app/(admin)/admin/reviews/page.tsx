"use client";

import { useState } from "react";
import { Search, Star, CheckCircle, XCircle, Trash2 } from "lucide-react";
import { useReviews } from "@/context/ReviewContext";
import { useAlert } from "@/context/AlertContext";

export default function ReviewsPage() {
    const { reviews, updateReviewStatus, deleteReview } = useReviews();
    const { showAlert } = useAlert();
    const [searchQuery, setSearchQuery] = useState("");

    const filteredReviews = reviews.filter(r => 
        r.product.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.comment.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleApprove = (id: string) => {
        updateReviewStatus(id, "Approved");
        showAlert("Review approved successfully.", "success");
    };

    const handleReject = (id: string) => {
        updateReviewStatus(id, "Rejected");
        showAlert("Review rejected.", "warning");
    };

    const handleDelete = (id: string) => {
        if (confirm("Are you sure you want to delete this review?")) {
            deleteReview(id);
            showAlert("Review deleted.", "info");
        }
    };

    const avgRating = reviews.length > 0 ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1) : "0.0";
    const pendingCount = reviews.filter(r => r.status === "Pending").length;
    const approvalRate = reviews.length > 0 ? ((reviews.filter(r => r.status === "Approved").length / reviews.length) * 100).toFixed(0) + "%" : "0%";

    const renderStars = (rating: number) => {
        return (
            <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-3.5 h-3.5 ${i < rating ? 'fill-amber-400 text-amber-400' : 'fill-zinc-100 text-zinc-200'}`} />
                ))}
            </div>
        );
    };

    return (
        <div className="space-y-6 max-w-7xl mx-auto pb-10">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-[#1a1a1a]">Reviews Management</h1>
                    <p className="text-sm text-zinc-500 mt-1">Moderate customer reviews and product ratings.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white border border-zinc-200 rounded-xl p-4 shadow-sm text-center">
                    <p className="text-sm font-bold text-zinc-500 uppercase">Average Rating</p>
                    <div className="flex items-center justify-center gap-2 mt-2">
                        <span className="text-3xl font-bold text-[#1a1a1a]">{avgRating}</span>
                        <Star className="w-6 h-6 fill-amber-400 text-amber-400" />
                    </div>
                </div>
                <div className="bg-white border border-zinc-200 rounded-xl p-4 shadow-sm text-center">
                    <p className="text-sm font-bold text-zinc-500 uppercase">Total Reviews</p>
                    <h3 className="text-3xl font-bold text-[#1a1a1a] mt-2">{reviews.length}</h3>
                </div>
                <div className="bg-white border border-zinc-200 rounded-xl p-4 shadow-sm text-center">
                    <p className="text-sm font-bold text-zinc-500 uppercase">Pending Moderation</p>
                    <h3 className="text-3xl font-bold text-amber-600 mt-2">{pendingCount}</h3>
                </div>
                <div className="bg-white border border-zinc-200 rounded-xl p-4 shadow-sm text-center">
                    <p className="text-sm font-bold text-zinc-500 uppercase">Approval Rate</p>
                    <h3 className="text-3xl font-bold text-green-600 mt-2">{approvalRate}</h3>
                </div>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white shadow-sm overflow-hidden">
                <div className="p-4 border-b border-zinc-200 flex flex-col sm:flex-row gap-4 items-center justify-between">
                    <div className="relative w-full sm:max-w-md">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                        <input
                            type="text"
                            placeholder="Search reviews or products..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full rounded-lg border border-zinc-200 bg-zinc-50 py-2 pl-10 pr-4 text-sm outline-none transition-all focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-zinc-600">
                        <thead className="bg-zinc-50 text-xs uppercase tracking-wider text-zinc-500 border-b border-zinc-200">
                            <tr>
                                <th className="px-4 py-3 font-semibold">Review</th>
                                <th className="px-4 py-3 font-semibold">Rating</th>
                                <th className="px-4 py-3 font-semibold">Product</th>
                                <th className="px-4 py-3 font-semibold">Date</th>
                                <th className="px-4 py-3 font-semibold">Status</th>
                                <th className="px-4 py-3 font-semibold text-right">Moderation</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-200 bg-white">
                            {filteredReviews.map((review) => (
                                <tr key={review.id} className="hover:bg-zinc-50 transition-colors">
                                    <td className="px-4 py-4 max-w-sm">
                                        <p className="font-bold text-[#1a1a1a] mb-1">{review.customer}</p>
                                        <p className="text-xs text-zinc-500 line-clamp-2">"{review.comment}"</p>
                                    </td>
                                    <td className="px-4 py-4">
                                        {renderStars(review.rating)}
                                    </td>
                                    <td className="px-4 py-4 font-medium text-[#1a1a1a] max-w-[200px] truncate">{review.product}</td>
                                    <td className="px-4 py-4 text-zinc-500">{review.date}</td>
                                    <td className="px-4 py-4">
                                        <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                                            review.status === 'Approved' ? 'bg-green-100 text-green-700' : 
                                            review.status === 'Rejected' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                                        }`}>
                                            {review.status}
                                        </span>
                                    </td>
                                    <td className="px-4 py-4 text-right">
                                        {review.status === 'Pending' ? (
                                            <div className="flex items-center justify-end gap-2">
                                                <button onClick={() => handleApprove(review.id)} className="flex items-center gap-1 text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded hover:bg-green-100 transition-colors">
                                                    <CheckCircle className="w-3.5 h-3.5" /> Approve
                                                </button>
                                                <button onClick={() => handleReject(review.id)} className="flex items-center gap-1 text-xs font-bold text-red-600 bg-red-50 px-2 py-1 rounded hover:bg-red-100 transition-colors">
                                                    <XCircle className="w-3.5 h-3.5" /> Reject
                                                </button>
                                            </div>
                                        ) : (
                                            <button onClick={() => handleDelete(review.id)} className="p-1.5 text-zinc-400 hover:text-red-600 rounded-md hover:bg-red-50 transition-colors"><Trash2 className="h-4 w-4" /></button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                            {filteredReviews.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="px-4 py-8 text-center text-zinc-500">
                                        No reviews found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
