"use client";

import { useAdmin, EnquiryStatus, Enquiry } from "@/context/AdminContext";
import { useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Mail, CalendarDays, ExternalLink } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function AdminEnquiries() {
    const { enquiries, updateEnquiryStatus } = useAdmin();
    const [filterStatus, setFilterStatus] = useState<EnquiryStatus | "All">("All");
    const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);

    const filteredEnquiries = filterStatus === "All"
        ? enquiries
        : enquiries.filter(e => e.status === filterStatus);

    const getStatusColorClass = (status: EnquiryStatus) => {
        switch (status) {
            case "Resolved": return "bg-green-100 text-green-700 hover:bg-green-200 border-none";
            case "Read": return "bg-blue-100 text-blue-700 hover:bg-blue-200 border-none";
            case "New": return "bg-red-100 text-red-700 hover:bg-red-200 border-none";
            default: return "";
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div className="flex flex-col gap-2">
                    <h1 className="text-3xl font-serif font-bold text-[#1a1a1a]">Customer Enquiries</h1>
                    <p className="text-zinc-400 text-sm">Manage messages and consultation requests from the website.</p>
                </div>
            </div>

            <div className="flex flex-col md:flex-row gap-4 items-center bg-white p-6 rounded-[32px] border border-zinc-100 shadow-sm">
                <div className="flex gap-2">
                    <Button
                        variant={filterStatus === "All" ? "default" : "outline"}
                        className="rounded-full"
                        onClick={() => setFilterStatus("All")}
                    >
                        All
                    </Button>
                    <Button
                        variant={filterStatus === "New" ? "default" : "outline"}
                        className="rounded-full"
                        onClick={() => setFilterStatus("New")}
                    >
                        New
                    </Button>
                    <Button
                        variant={filterStatus === "Read" ? "default" : "outline"}
                        className="rounded-full"
                        onClick={() => setFilterStatus("Read")}
                    >
                        Read
                    </Button>
                    <Button
                        variant={filterStatus === "Resolved" ? "default" : "outline"}
                        className="rounded-full"
                        onClick={() => setFilterStatus("Resolved")}
                    >
                        Resolved
                    </Button>
                </div>
            </div>

            <div className="bg-white rounded-[40px] border border-zinc-100 shadow-sm overflow-hidden p-4">
                <Table>
                    <TableHeader>
                        <TableRow className="border-zinc-100 hover:bg-transparent">
                            <TableHead className="font-bold text-zinc-400 uppercase tracking-widest text-xs">Customer</TableHead>
                            <TableHead className="font-bold text-zinc-400 uppercase tracking-widest text-xs">Email</TableHead>
                            <TableHead className="font-bold text-zinc-400 uppercase tracking-widest text-xs">Message Preview</TableHead>
                            <TableHead className="font-bold text-zinc-400 uppercase tracking-widest text-xs">Date</TableHead>
                            <TableHead className="font-bold text-zinc-400 uppercase tracking-widest text-xs">Status</TableHead>
                            <TableHead className="font-bold text-zinc-400 uppercase tracking-widest text-xs text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredEnquiries.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} className="text-center py-10 text-zinc-400">No enquiries found.</TableCell>
                            </TableRow>
                        ) : filteredEnquiries.map((enquiry) => (
                            <TableRow
                                key={enquiry.id}
                                className={`border-zinc-100 hover:bg-zinc-50/50 cursor-pointer ${enquiry.status === 'New' ? 'bg-zinc-50/80 font-medium' : ''}`}
                                onClick={() => {
                                    if (enquiry.status === "New") updateEnquiryStatus(enquiry.id, "Read");
                                    setSelectedEnquiry({ ...enquiry, status: enquiry.status === "New" ? "Read" : enquiry.status });
                                }}
                            >
                                <TableCell className="font-medium text-[#1a1a1a]">{enquiry.customerName}</TableCell>
                                <TableCell className="text-zinc-600">
                                    <div className="flex items-center gap-2">
                                        <Mail className="w-3 h-3 text-zinc-400" />
                                        {enquiry.email}
                                    </div>
                                </TableCell>
                                <TableCell className="max-w-[300px] truncate text-zinc-500">
                                    {enquiry.message}
                                </TableCell>
                                <TableCell className="text-zinc-500">
                                    {enquiry.date}
                                </TableCell>
                                <TableCell>
                                    <Badge className={getStatusColorClass(enquiry.status)}>
                                        {enquiry.status === "New" && <span className="w-1.5 h-1.5 rounded-full bg-red-600 mr-1.5 animate-pulse" />}
                                        {enquiry.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    <Button variant="ghost" size="icon" className="rounded-xl text-zinc-400 hover:text-[#1a1a1a]">
                                        <ExternalLink className="w-4 h-4" />
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>

            <Dialog open={!!selectedEnquiry} onOpenChange={(open) => !open && setSelectedEnquiry(null)}>
                <DialogContent className="sm:max-w-[500px]">
                    <DialogHeader>
                        <DialogTitle>Enquiry Details</DialogTitle>
                        <DialogDescription>
                            From {selectedEnquiry?.customerName}
                        </DialogDescription>
                    </DialogHeader>

                    {selectedEnquiry && (
                        <div className="space-y-6 py-4">
                            <div className="flex flex-col gap-4 border border-zinc-100 rounded-xl p-5 bg-zinc-50/50">
                                <div className="flex items-center justify-between">
                                    <div className="text-sm font-bold text-[#1a1a1a]">{selectedEnquiry.customerName}</div>
                                    <div className="text-xs text-zinc-500 flex items-center gap-1">
                                        <CalendarDays className="w-3 h-3" />
                                        {selectedEnquiry.date}
                                    </div>
                                </div>
                                <div className="text-sm">
                                    <a href={`mailto:${selectedEnquiry.email}`} className="text-primary hover:underline flex items-center gap-2">
                                        <Mail className="w-4 h-4" />
                                        {selectedEnquiry.email}
                                    </a>
                                </div>
                                <div className="pt-4 border-t border-zinc-200">
                                    <p className="text-sm text-zinc-700 leading-relaxed whitespace-pre-wrap">
                                        {selectedEnquiry.message}
                                    </p>
                                </div>
                            </div>

                            <div className="flex flex-col gap-3">
                                <h4 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">Update Status</h4>
                                <Select
                                    value={selectedEnquiry.status}
                                    onValueChange={(val: EnquiryStatus) => {
                                        updateEnquiryStatus(selectedEnquiry.id, val);
                                        setSelectedEnquiry({ ...selectedEnquiry, status: val });
                                    }}
                                >
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Select status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="New">New</SelectItem>
                                        <SelectItem value="Read">Read</SelectItem>
                                        <SelectItem value="Resolved">Resolved</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    )}

                    <DialogFooter>
                        <Button variant="outline" onClick={() => setSelectedEnquiry(null)}>Close</Button>
                        <a href={`mailto:${selectedEnquiry?.email}`}>
                            <Button>Reply via Email</Button>
                        </a>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

        </div>
    );
}
