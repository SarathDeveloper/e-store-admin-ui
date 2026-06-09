"use client";

import { useAdmin, PickupStatus, Pickup } from "@/context/AdminContext";
import { useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { MapPin, Truck } from "lucide-react";

export default function AdminPickups() {
    const { pickups, updatePickupStatus } = useAdmin();
    const [filterStatus, setFilterStatus] = useState<PickupStatus | "All">("All");
    const [selectedPickup, setSelectedPickup] = useState<Pickup | null>(null);

    const filteredPickups = filterStatus === "All"
        ? pickups
        : pickups.filter(p => p.status === filterStatus);

    const getStatusColorClass = (status: PickupStatus) => {
        switch (status) {
            case "Completed": return "bg-green-100 text-green-700 hover:bg-green-200 border-none";
            case "Assigned": return "bg-blue-100 text-blue-700 hover:bg-blue-200 border-none";
            case "Pending": return "bg-amber-100 text-amber-700 hover:bg-amber-200 border-none";
            default: return "";
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div className="flex flex-col gap-2">
                    <h1 className="text-3xl font-serif font-bold text-[#1a1a1a]">Pickup Schedule</h1>
                    <p className="text-zinc-400 text-sm">Manage home pickup requests for tailoring materials.</p>
                </div>
                <Button className="bg-primary text-white rounded-full px-8 shadow-lg shadow-primary/20 hover:bg-primary/90">
                    Schedule Pickup
                </Button>
            </div>

            <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-6 rounded-[32px] border border-zinc-100 shadow-sm">
                <div className="flex items-center gap-4 w-full md:w-auto">
                    <Select value={filterStatus} onValueChange={(val) => setFilterStatus(val as any)}>
                        <SelectTrigger className="w-[180px] rounded-xl border-zinc-200 h-10">
                            <SelectValue placeholder="Filter by status" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="All">All Statuses</SelectItem>
                            <SelectItem value="Pending">Pending</SelectItem>
                            <SelectItem value="Assigned">Assigned</SelectItem>
                            <SelectItem value="Completed">Completed</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                    Showing {filteredPickups.length} Pickups
                </div>
            </div>

            <div className="bg-white rounded-[40px] border border-zinc-100 shadow-sm overflow-hidden p-4">
                <Table>
                    <TableHeader>
                        <TableRow className="border-zinc-100 hover:bg-transparent">
                            <TableHead className="font-bold text-zinc-400 uppercase tracking-widest text-xs">ID</TableHead>
                            <TableHead className="font-bold text-zinc-400 uppercase tracking-widest text-xs">Customer</TableHead>
                            <TableHead className="font-bold text-zinc-400 uppercase tracking-widest text-xs">Address</TableHead>
                            <TableHead className="font-bold text-zinc-400 uppercase tracking-widest text-xs">Schedule</TableHead>
                            <TableHead className="font-bold text-zinc-400 uppercase tracking-widest text-xs">Assigned</TableHead>
                            <TableHead className="font-bold text-zinc-400 uppercase tracking-widest text-xs">Status</TableHead>
                            <TableHead className="font-bold text-zinc-400 uppercase tracking-widest text-xs text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredPickups.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={7} className="text-center py-10 text-zinc-400">No pickups scheduled.</TableCell>
                            </TableRow>
                        ) : filteredPickups.map((pickup) => (
                            <TableRow key={pickup.id} className="border-zinc-100 hover:bg-zinc-50/50">
                                <TableCell className="font-medium">{pickup.id}</TableCell>
                                <TableCell>{pickup.customerName}</TableCell>
                                <TableCell className="max-w-[200px] truncate" title={pickup.address}>
                                    <div className="flex items-center gap-2">
                                        <MapPin className="w-4 h-4 text-zinc-300 shrink-0" />
                                        <span className="truncate">{pickup.address}</span>
                                    </div>
                                </TableCell>
                                <TableCell>
                                    <div className="flex flex-col text-sm">
                                        <span className="font-medium text-zinc-700">{pickup.date}</span>
                                        <span className="text-xs text-zinc-500">{pickup.time}</span>
                                    </div>
                                </TableCell>
                                <TableCell className="text-zinc-600">
                                    {pickup.assignedTo || <span className="text-amber-600/60 font-medium">Unassigned</span>}
                                </TableCell>
                                <TableCell>
                                    <Badge className={getStatusColorClass(pickup.status)}>
                                        {pickup.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    <Button variant="outline" size="sm" className="rounded-xl mr-2 h-8" onClick={() => setSelectedPickup(pickup)}>
                                        Manage
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>

            <Dialog open={!!selectedPickup} onOpenChange={(open) => !open && setSelectedPickup(null)}>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>Pickup Request Details</DialogTitle>
                        <DialogDescription>
                            Review and assign pickup #{selectedPickup?.id}
                        </DialogDescription>
                    </DialogHeader>

                    {selectedPickup && (
                        <div className="space-y-6 py-4">
                            <div className="flex flex-col gap-4 border border-zinc-100 rounded-xl p-5 bg-zinc-50/50">
                                <div className="text-sm font-medium"><span className="text-zinc-500 w-24 inline-block">Customer:</span> {selectedPickup.customerName}</div>
                                <div className="text-sm font-medium flex items-start">
                                    <span className="text-zinc-500 w-24 inline-block shrink-0">Address:</span>
                                    <span className="leading-relaxed">{selectedPickup.address}</span>
                                </div>
                                <div className="text-sm font-medium"><span className="text-zinc-500 w-24 inline-block">Schedule:</span> {selectedPickup.date} | {selectedPickup.time}</div>
                            </div>

                            <div className="flex flex-col gap-3">
                                <h4 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">Update Assignment</h4>
                                <div className="flex items-center gap-3">
                                    <Truck className="w-5 h-5 text-zinc-400" />
                                    <Select
                                        value={selectedPickup.assignedTo || "unassigned"}
                                        onValueChange={(val: string) => {
                                            const newAssignee = val === "unassigned" ? undefined : val;
                                            const newStatus = val === "unassigned" ? "Pending" : (selectedPickup.status === "Pending" ? "Assigned" : selectedPickup.status);
                                            updatePickupStatus(selectedPickup.id, newStatus, newAssignee);
                                            setSelectedPickup({ ...selectedPickup, assignedTo: newAssignee, status: newStatus });
                                        }}
                                    >
                                        <SelectTrigger className="w-full">
                                            <SelectValue placeholder="Assign Staff" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="unassigned">Unassigned</SelectItem>
                                            <SelectItem value="Driver Ramesh">Driver Ramesh</SelectItem>
                                            <SelectItem value="Driver Kumar">Driver Kumar</SelectItem>
                                            <SelectItem value="Tailor Mani">Tailor Mani</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <div className="flex flex-col gap-3">
                                <h4 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">Update Status</h4>
                                <Select
                                    value={selectedPickup.status}
                                    onValueChange={(val: PickupStatus) => {
                                        updatePickupStatus(selectedPickup.id, val, selectedPickup.assignedTo);
                                        setSelectedPickup({ ...selectedPickup, status: val });
                                    }}
                                >
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Select status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Pending">Pending</SelectItem>
                                        <SelectItem value="Assigned">Assigned</SelectItem>
                                        <SelectItem value="Completed">Completed</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    )}
                </DialogContent>
            </Dialog>

        </div>
    );
}
