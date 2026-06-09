"use client";

import { mockRoles } from "@/lib/mock-data";
import { Plus, Shield, Users, Edit2, MoreVertical } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AdminRoles() {
    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex flex-col gap-2">
                    <h1 className="text-2xl font-bold text-[#1a1a1a]">Admin Roles & Permissions</h1>
                    <p className="text-zinc-400 text-sm">Manage staff access and control authority levels.</p>
                </div>
                <Button className="bg-primary text-white rounded-lg px-6 shadow-sm hover:bg-primary/90">
                    <Plus className="w-4 h-4 mr-2" /> Create New Role
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockRoles.map((role) => (
                    <div key={role.id} className="bg-white border border-zinc-100 rounded-2xl p-6 shadow-sm flex flex-col hover:border-zinc-200 transition-all group relative">
                        <div className="flex justify-between items-start mb-4">
                            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                                <Shield className="w-5 h-5" />
                            </div>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-400 hover:text-zinc-900 rounded-lg">
                                <MoreVertical className="w-4 h-4" />
                            </Button>
                        </div>
                        
                        <div className="mb-6">
                            <h3 className="text-lg font-bold text-[#1a1a1a] mb-1">{role.name}</h3>
                            <div className="flex items-center gap-2 text-xs font-bold text-zinc-500 uppercase tracking-widest">
                                <Users className="w-3.5 h-3.5" />
                                <span>{role.users} {role.users === 1 ? 'User' : 'Users'}</span>
                            </div>
                        </div>
                        
                        <div className="grow">
                            <p className="text-xs font-bold text-zinc-400 mb-3 uppercase tracking-widest">Permissions</p>
                            <div className="flex flex-wrap gap-2">
                                {role.permissions.map((perm, idx) => (
                                    <span key={idx} className="bg-zinc-50 border border-zinc-200 text-zinc-600 px-3 py-1 rounded-md text-xs font-medium">
                                        {perm}
                                    </span>
                                ))}
                                {role.permissions.length < 5 && role.permissions[0] !== "All Access" && (
                                    <span className="bg-zinc-50 border border-dashed border-zinc-300 text-zinc-400 px-3 py-1 rounded-md text-xs font-medium cursor-pointer hover:bg-zinc-100 hover:text-zinc-600 transition-colors flex items-center">
                                        <Plus className="w-3 h-3 mr-1" /> Add
                                    </span>
                                )}
                            </div>
                        </div>

                        <div className="mt-6 pt-4 border-t border-zinc-100 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <span className="text-xs text-zinc-400 font-medium">Last updated: 2 days ago</span>
                            <Button variant="ghost" size="sm" className="h-8 text-primary hover:bg-primary/5 rounded-lg text-xs font-bold">
                                <Edit2 className="w-3 h-3 mr-1.5" /> Edit Role
                            </Button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
