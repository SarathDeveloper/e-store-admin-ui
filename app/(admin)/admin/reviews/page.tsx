"use client";

import { mockReviews } from "@/lib/mock-data";
import { Search, Filter, Star, CheckCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AdminReviews() {
    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex flex-col gap-2">
                    <h1 className="text-2xl font-bold text-[#1a1a1a]">Product Reviews</h1>
                    <p className="text-zinc-400 text-sm">Moderate and respond to customer reviews.</p>
                </div>
            </div>

            <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm overflow-hidden p-6">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
                    <div className="relative w-full sm:w-96">
                        <Search className="w-4 h-4 text-zinc-400 absolute left-4 top-1/2 -translate-y-1/2" />
                        <input 
                            type="text" 
                            placeholder="Search reviews..." 
                            className="w-full bg-zinc-50 border border-zinc-100 rounded-lg py-2.5 pl-11 pr-4 text-sm outline-none focus:ring-2 ring-primary/20 transition-all" 
                        />
                    </div>
                    <div className="flex gap-2 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0">
                        <Button variant="outline" className="rounded-lg whitespace-nowrap text-zinc-600 bg-zinc-50 border-zinc-200">All Reviews</Button>
                        <Button variant="ghost" className="rounded-lg whitespace-nowrap text-zinc-500 hover:text-zinc-900">Pending</Button>
                        <Button variant="ghost" className="rounded-lg whitespace-nowrap text-zinc-500 hover:text-zinc-900">Approved</Button>
                        <Button variant="outline" className="rounded-lg whitespace-nowrap ml-auto">
                            <Filter className="w-4 h-4 mr-2 text-zinc-500" /> Filter
                        </Button>
                    </div>
                </div>

                <div className="space-y-4">
                    {mockReviews.map((review) => (
                        <div key={review.id} className="border border-zinc-100 rounded-2xl p-5 flex flex-col md:flex-row gap-6 hover:shadow-md transition-shadow bg-white relative group">
                            
                            {/* Left: Product & User */}
                            <div className="w-full md:w-1/4 border-b md:border-b-0 md:border-r border-zinc-100 pb-4 md:pb-0 md:pr-4">
                                <p className="font-bold text-sm text-[#1a1a1a] mb-1 leading-tight">{review.product}</p>
                                <p className="text-xs text-zinc-500 font-medium mb-3">By: <span className="text-zinc-900">{review.customer}</span></p>
                                <div className="text-[10px] text-zinc-400 uppercase tracking-widest font-bold">
                                    {review.date}
                                </div>
                            </div>
                            
                            {/* Middle: Review Content */}
                            <div className="w-full md:w-2/4">
                                <div className="flex gap-1 mb-3">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <Star key={star} className={`w-4 h-4 ${star <= review.rating ? 'text-amber-400 fill-amber-400' : 'text-zinc-200 fill-zinc-200'}`} />
                                    ))}
                                </div>
                                <p className="text-sm text-zinc-600 leading-relaxed italic">
                                    "{review.comment}"
                                </p>
                            </div>
                            
                            {/* Right: Actions */}
                            <div className="w-full md:w-1/4 flex md:flex-col justify-end md:justify-center gap-2 items-end md:items-start">
                                {review.status === "Pending" ? (
                                    <>
                                        <Button className="w-full bg-green-500 hover:bg-green-600 text-white shadow-sm rounded-lg text-xs py-1 h-8">
                                            <CheckCircle className="w-3.5 h-3.5 mr-1.5" /> Approve
                                        </Button>
                                        <Button variant="outline" className="w-full border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700 rounded-lg text-xs py-1 h-8">
                                            <XCircle className="w-3.5 h-3.5 mr-1.5" /> Reject
                                        </Button>
                                    </>
                                ) : (
                                    <div className="flex items-center gap-1.5 text-green-700 font-bold text-xs bg-green-50 px-3 py-1.5 rounded-lg border border-green-200">
                                        <CheckCircle className="w-4 h-4" /> Approved
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
