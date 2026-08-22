"use client";

import { useState, useMemo } from "react";
import { Search, Eye, Trash2, Mail, Phone, Calendar, MessageSquare, CheckCircle, Clock } from "lucide-react";
import ConfirmationModal from "@/components/common/ConfirmationModal";
import StatCard from "@/components/common/StatCard";
import type { Enquiry, EnquiryStatus, EnquiryNote } from "@/types/enquiry";
import { initialEnquiries } from "@/constants/data/enquiry";

const getStatusStyles = (status: EnquiryStatus) => {
  switch (status) {
    case "New":
      return "bg-blue-100 text-blue-800 border-blue-200 focus:border-blue-400";
    case "Open / In Progress":
      return "bg-amber-100 text-amber-800 border-amber-200 focus:border-amber-400";
    case "Connected":
      return "bg-purple-100 text-purple-800 border-purple-200 focus:border-purple-400";
    case "Converted":
      return "bg-emerald-100 text-emerald-800 border-emerald-200 focus:border-emerald-400";
    case "Closed":
      return "bg-brand-beige-dark text-brand-muted-green border-brand-border/40 focus:border-brand-muted-green";
    default:
      return "bg-gray-100 text-gray-800 border-gray-200";
  }
};

export default function EnquiryPage() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>(initialEnquiries);
  const [search, setSearch] = useState("");

  // Modal / Detail States
  const [viewingEnquiry, setViewingEnquiry] = useState<Enquiry | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [enquiryToDelete, setEnquiryToDelete] = useState<Enquiry | null>(null);
  const [newNoteText, setNewNoteText] = useState("");

  // Statistics Calculation
  const stats = useMemo(() => {
    const total = enquiries.length;
    const newCount = enquiries.filter((e) => e.status === "New").length;
    const openInProg = enquiries.filter((e) => e.status === "Open / In Progress").length;
    const converted = enquiries.filter((e) => e.status === "Converted").length;

    return { total, newCount, openInProg, converted };
  }, [enquiries]);

  // Filtering Table Rows
  const filteredEnquiries = useMemo(() => {
    return enquiries.filter((e) =>
      e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.email.toLowerCase().includes(search.toLowerCase()) ||
      e.id.toLowerCase().includes(search.toLowerCase()) ||
      e.message.toLowerCase().includes(search.toLowerCase())
    );
  }, [enquiries, search]);

  // Handlers
  const handleOpenDeleteModal = (enq: Enquiry) => {
    setEnquiryToDelete(enq);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = () => {
    if (enquiryToDelete) {
      setEnquiries((prev) => prev.filter((e) => e.id !== enquiryToDelete.id));
      setIsDeleteModalOpen(false);
      setEnquiryToDelete(null);
      // Close details if the viewing one is deleted
      if (viewingEnquiry?.id === enquiryToDelete.id) {
        setViewingEnquiry(null);
      }
    }
  };

  const handleStatusChange = (id: string, newStatus: EnquiryStatus) => {
    setEnquiries((prev) =>
      prev.map((e) => (e.id === id ? { ...e, status: newStatus } : e))
    );
    if (viewingEnquiry && viewingEnquiry.id === id) {
      setViewingEnquiry((prev) => (prev ? { ...prev, status: newStatus } : null));
    }
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteText.trim() || !viewingEnquiry) return;

    const newNote: EnquiryNote = {
      id: `note-${Date.now()}`,
      text: newNoteText.trim(),
      createdDate: new Date().toISOString().split("T")[0],
    };

    setEnquiries((prev) =>
      prev.map((enq) => {
        if (enq.id === viewingEnquiry.id) {
          const updatedNotes = [newNote, ...enq.notes];
          setViewingEnquiry({ ...enq, notes: updatedNotes });
          return { ...enq, notes: updatedNotes };
        }
        return enq;
      })
    );
    setNewNoteText("");
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6">
      {/* Stats Cards Section */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={MessageSquare} label="Total Enquiries" value={stats.total.toString()} />
        <StatCard icon={Clock} label="New Enquiries" value={stats.newCount.toString()} />
        <StatCard icon={Clock} label="Open / In Progress" value={stats.openInProg.toString()} />
        <StatCard icon={CheckCircle} label="Converted" value={stats.converted.toString()} />
      </section>

      {/* Main Table Section */}
      <section className="rounded-2xl border border-brand-border/30 bg-brand-white shadow-sm">
        <div className="flex flex-col gap-4 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-brand-green">Customer Enquiries</h2>
            <p className="mt-1 text-sm text-brand-muted-green">
              Review and manage incoming customer questions, bulk quote queries, and issues.
            </p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <label className="relative">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-brand-muted-green"
              />
              <input
                aria-label="Search enquiries"
                className="w-full rounded-lg border border-brand-border/50 bg-brand-white py-2 pl-9 pr-3 text-sm text-brand-green outline-none placeholder:text-brand-muted-green focus:border-brand-green sm:w-60"
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search enquiries..."
                value={search}
              />
            </label>
          </div>
        </div>

        {/* Enquiries Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-260 border-collapse text-left text-sm">
            <thead className="border-y border-brand-border/30 bg-brand-beige/50 text-xs uppercase tracking-wide text-brand-muted-green">
              <tr>
                <th className="px-5 py-3 font-semibold sm:px-6">ID</th>
                <th className="px-5 py-3 font-semibold">Name</th>
                <th className="px-5 py-3 font-semibold">Email</th>
                <th className="px-5 py-3 font-semibold">Phone</th>
                <th className="px-5 py-3 font-semibold">Message Preview</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 font-semibold sm:px-6">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border/20">
              {filteredEnquiries.map((enquiry) => (
                <tr className="text-brand-green hover:bg-brand-beige/10" key={enquiry.id}>
                  <td className="whitespace-nowrap px-5 py-4 font-semibold sm:px-6">
                    {enquiry.id}
                  </td>
                  <td className="px-5 py-4 font-medium whitespace-nowrap">{enquiry.name}</td>
                  <td className="px-5 py-4 whitespace-nowrap text-brand-muted-green">{enquiry.email}</td>
                  <td className="px-5 py-4 whitespace-nowrap text-brand-muted-green">{enquiry.phone}</td>
                  <td className="px-5 py-4 min-w-64 max-w-96 truncate text-brand-muted-green">
                    {enquiry.message}
                  </td>
                  <td className="px-5 py-4 whitespace-nowrap">
                    <select
                      aria-label={`Change status for ${enquiry.name}`}
                      className={`rounded-lg border px-2.5 py-1 text-xs font-semibold outline-none transition-colors cursor-pointer ${getStatusStyles(enquiry.status)}`}
                      value={enquiry.status}
                      onChange={(e) => handleStatusChange(enquiry.id, e.target.value as EnquiryStatus)}
                    >
                      <option value="New">New</option>
                      <option value="Open / In Progress">Open / In Progress</option>
                      <option value="Connected">Connected</option>
                      <option value="Converted">Converted</option>
                      <option value="Closed">Closed</option>
                    </select>
                  </td>
                  <td className="px-5 py-4 sm:px-6 whitespace-nowrap">
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => setViewingEnquiry(enquiry)}
                        className="p-1.5 text-brand-muted-green hover:text-brand-green hover:bg-brand-beige/40 rounded transition-colors"
                        title="View Details"
                        type="button"
                      >
                        <Eye className="size-4.5" />
                      </button>
                      <button
                        onClick={() => handleOpenDeleteModal(enquiry)}
                        className="p-1.5 text-red-600 hover:text-red-700 hover:bg-red-50/50 rounded transition-colors"
                        title="Delete"
                        type="button"
                      >
                        <Trash2 className="size-4.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredEnquiries.length === 0 && (
          <p className="p-6 text-center text-sm text-brand-muted-green">
            No enquiries match your search.
          </p>
        )}
      </section>

      {/* View Detail Drawer/Modal */}
      {viewingEnquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-end">
          {/* Backdrop */}
          <div
            onClick={() => setViewingEnquiry(null)}
            className="absolute inset-0 bg-brand-green-dark/60 backdrop-blur-sm transition-opacity duration-300"
            aria-hidden="true"
          />

          {/* Side Drawer Container */}
          <div className="relative z-10 h-full w-full max-w-lg bg-brand-white p-6 shadow-2xl overflow-y-auto animate-in slide-in-from-right duration-350">
            <div className="flex items-center justify-between border-b border-brand-border/20 pb-4">
              <div>
                <span className="text-xs font-bold text-brand-muted-green tracking-wider uppercase">
                  {viewingEnquiry.id}
                </span>
                <h3 className="text-xl font-bold text-brand-green-dark">Enquiry Details</h3>
              </div>
              <button
                onClick={() => setViewingEnquiry(null)}
                className="text-brand-muted-green hover:text-brand-green text-sm font-semibold"
              >
                Close
              </button>
            </div>

            {/* Customer Details Card */}
            <div className="mt-6 space-y-4 rounded-xl bg-brand-beige/25 p-4 border border-brand-border/20">
              <h4 className="font-semibold text-brand-green">Contact Information</h4>
              <div className="space-y-2 text-sm text-brand-green-dark">
                <div className="flex items-center gap-2">
                  <span className="font-medium min-w-20">Name:</span>
                  <span>{viewingEnquiry.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-medium min-w-20">Email:</span>
                  <a href={`mailto:${viewingEnquiry.email}`} className="text-brand-green hover:underline flex items-center gap-1.5">
                    <Mail className="h-3.5 w-3.5" />
                    {viewingEnquiry.email}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-medium min-w-20">Phone:</span>
                  <a href={`tel:${viewingEnquiry.phone}`} className="text-brand-green hover:underline flex items-center gap-1.5">
                    <Phone className="h-3.5 w-3.5" />
                    {viewingEnquiry.phone}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-medium min-w-20">Received:</span>
                  <span className="flex items-center gap-1.5 text-brand-muted-green">
                    <Calendar className="h-3.5 w-3.5" />
                    {viewingEnquiry.createdDate}
                  </span>
                </div>
              </div>
            </div>

            {/* Message Body */}
            <div className="mt-6 space-y-2">
              <h4 className="font-semibold text-brand-green">Customer Message</h4>
              <blockquote className="rounded-xl border-l-4 border-brand-green bg-brand-beige/10 p-4 text-sm text-brand-muted-green italic leading-relaxed">
                "{viewingEnquiry.message}"
              </blockquote>
            </div>

            {/* Status Modification */}
            <div className="mt-6 space-y-2">
              <h4 className="font-semibold text-brand-green">Change Status</h4>
              <select
                aria-label="Enquiry Status"
                className={`w-full rounded-xl border px-3 py-2.5 text-sm font-semibold outline-none transition-colors cursor-pointer ${getStatusStyles(viewingEnquiry.status)}`}
                value={viewingEnquiry.status}
                onChange={(e) => handleStatusChange(viewingEnquiry.id, e.target.value as EnquiryStatus)}
              >
                <option value="New">New</option>
                <option value="Open / In Progress">Open / In Progress</option>
                <option value="Connected">Connected</option>
                <option value="Converted">Converted</option>
                <option value="Closed">Closed</option>
              </select>
            </div>

            {/* Note Adding Textarea Section */}
            <div className="mt-8 border-t border-brand-border/20 pt-6 space-y-4">
              <h4 className="font-semibold text-brand-green">Follow-up Notes</h4>

              <form onSubmit={handleAddNote} className="space-y-3">
                <textarea
                  required
                  rows={3}
                  className="w-full rounded-xl border border-brand-border/50 bg-brand-white p-3 text-sm text-brand-green outline-none placeholder:text-brand-muted-green focus:border-brand-green focus:ring-1 focus:ring-brand-green/30"
                  placeholder="Type a new comment or action note..."
                  value={newNoteText}
                  onChange={(e) => setNewNoteText(e.target.value)}
                />
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="rounded-lg bg-brand-green px-4 py-2 text-xs font-semibold text-brand-white shadow-sm hover:bg-brand-green-dark transition-all active:scale-98"
                  >
                    Add Note
                  </button>
                </div>
              </form>

              {/* Note Log List */}
              <div className="space-y-3 mt-4">
                {viewingEnquiry.notes.length === 0 ? (
                  <p className="text-xs text-brand-muted-green text-center py-4">No follow-up notes recorded.</p>
                ) : (
                  viewingEnquiry.notes.map((note) => (
                    <div key={note.id} className="rounded-xl border border-brand-border/20 p-3 bg-brand-beige/10 space-y-1.5">
                      <p className="text-xs text-brand-green-dark leading-relaxed font-medium">
                        {note.text}
                      </p>
                      <time className="block text-[10px] text-brand-muted-green text-right">
                        {note.createdDate}
                      </time>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      <ConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setEnquiryToDelete(null);
        }}
        onConfirm={handleConfirmDelete}
        title="Delete Enquiry"
        message={`Are you sure you want to delete enquiry ID "${enquiryToDelete?.id}" from customer "${enquiryToDelete?.name}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        type="danger"
      />
    </div>
  );
}
