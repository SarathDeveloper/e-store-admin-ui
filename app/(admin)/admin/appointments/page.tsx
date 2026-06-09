"use client";

import { useAdmin, AppointmentStatus, Appointment } from "@/context/AdminContext";
import { useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, User } from "lucide-react";

export default function AdminAppointments() {
    const { appointments, updateAppointmentStatus } = useAdmin();
    const [filterStatus, setFilterStatus] = useState<AppointmentStatus | "All">("All");
    const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);

    const filteredAppointments = filterStatus === "All"
        ? appointments
        : appointments.filter(a => a.status === filterStatus);

    const getStatusColorClass = (status: AppointmentStatus) => {
        switch (status) {
            case "Completed": return "bg-green-100 text-green-700 hover:bg-green-200 border-none";
            case "Scheduled": return "bg-blue-100 text-blue-700 hover:bg-blue-200 border-none";
            case "Cancelled": return "bg-red-100 text-red-700 hover:bg-red-200 border-none";
            default: return "";
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div className="flex flex-col gap-2">
                    <h1 className="text-3xl font-serif font-bold text-[#1a1a1a]">Appointment Management</h1>
                    <p className="text-zinc-400 text-sm">Manage boutique consultation and fitting schedule.</p>
                </div>
                <Button className="bg-primary text-white rounded-full px-8 shadow-lg shadow-primary/20 hover:bg-primary/90">
                    New Appointment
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
                            <SelectItem value="Scheduled">Scheduled</SelectItem>
                            <SelectItem value="Completed">Completed</SelectItem>
                            <SelectItem value="Cancelled">Cancelled</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                    Showing {filteredAppointments.length} Appointments
                </div>
            </div>

            <div className="bg-white rounded-[40px] border border-zinc-100 shadow-sm overflow-hidden p-4">
                <div className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableRow className="border-zinc-100 hover:bg-transparent">
                                <TableHead className="font-bold text-zinc-400 uppercase tracking-widest text-xs">ID</TableHead>
                                <TableHead className="font-bold text-zinc-400 uppercase tracking-widest text-xs">Customer</TableHead>
                                <TableHead className="font-bold text-zinc-400 uppercase tracking-widest text-xs">Service</TableHead>
                                <TableHead className="font-bold text-zinc-400 uppercase tracking-widest text-xs">Date & Time</TableHead>
                                <TableHead className="font-bold text-zinc-400 uppercase tracking-widest text-xs">Status</TableHead>
                                <TableHead className="font-bold text-zinc-400 uppercase tracking-widest text-xs text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredAppointments.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={6} className="text-center py-10 text-zinc-400">No appointments found.</TableCell>
                                </TableRow>
                            ) : filteredAppointments.map((apt) => (
                                <TableRow key={apt.id} className="border-zinc-100 hover:bg-zinc-50/50">
                                    <TableCell className="font-medium">{apt.id}</TableCell>
                                    <TableCell>{apt.customerName}</TableCell>
                                    <TableCell className="text-zinc-600">{apt.service}</TableCell>
                                    <TableCell>
                                        <div className="flex flex-col text-sm">
                                            <span className="font-medium text-zinc-700">{apt.date}</span>
                                            <span className="text-xs text-zinc-500">{apt.time}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge className={getStatusColorClass(apt.status)}>
                                            {apt.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="outline" size="sm" className="rounded-xl mr-2 h-8" onClick={() => setSelectedAppointment(apt)}>
                                            Manage
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </div>

            <Dialog open={!!selectedAppointment} onOpenChange={(open) => !open && setSelectedAppointment(null)}>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>Appointment Details</DialogTitle>
                        <DialogDescription>
                            Review and update appointment # {selectedAppointment?.id}
                        </DialogDescription>
                    </DialogHeader>

                    {selectedAppointment && (
                        <div className="space-y-6 py-4">
                            <div className="flex flex-col gap-4 border border-zinc-100 rounded-xl p-5 bg-zinc-50/50">
                                <div className="flex items-center gap-3">
                                    <User className="w-5 h-5 text-zinc-400" />
                                    <div className="text-sm font-medium">{selectedAppointment.customerName}</div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Calendar className="w-5 h-5 text-zinc-400" />
                                    <div className="text-sm font-medium">{selectedAppointment.date}</div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <Clock className="w-5 h-5 text-zinc-400" />
                                    <div className="text-sm font-medium">{selectedAppointment.time}</div>
                                </div>
                                <div className="mt-2 pt-4 border-t border-zinc-200">
                                    <div className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1">Service Type</div>
                                    <div className="font-medium">{selectedAppointment.service}</div>
                                </div>
                            </div>

                            <div className="flex flex-col gap-3">
                                <h4 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">Update Status</h4>
                                <Select
                                    value={selectedAppointment.status}
                                    onValueChange={(val: AppointmentStatus) => {
                                        updateAppointmentStatus(selectedAppointment.id, val);
                                        setSelectedAppointment({ ...selectedAppointment, status: val });
                                    }}
                                >
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Select status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Scheduled">Scheduled</SelectItem>
                                        <SelectItem value="Completed">Completed</SelectItem>
                                        <SelectItem value="Cancelled">Cancelled</SelectItem>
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
