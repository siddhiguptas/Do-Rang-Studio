"use client";

import React, { useState } from "react";
import {
  updateCommissionStatus,
  updateCommissionNotes,
  type CommissionWithImages,
} from "@/features/commissions/admin-actions";
import {
  MessageSquare,
  MessageCircle,
  Calendar,
  User,
  Phone,
  Mail,
  Clock,
  Sparkles,
  Save,
  CheckCircle2,
  FileText,
  Image as ImageIcon,
  Flower2,
  Palette,
} from "lucide-react";

const STATUS_LABELS: Record<
  CommissionWithImages["status"],
  { label: string; color: string }
> = {
  new: { label: "New Inquiry", color: "bg-blue-100 text-blue-800" },
  in_discussion: { label: "Reviewing / Quoted", color: "bg-purple-100 text-purple-800" },
  accepted: { label: "Accepted", color: "bg-emerald-100 text-emerald-800" },
  in_progress: { label: "In Progress", color: "bg-amber-100 text-amber-800" },
  completed: { label: "Completed", color: "bg-green-100 text-green-900" },
  declined: { label: "Declined / Cancelled", color: "bg-gray-100 text-gray-700" },
};

export function RequestsView({
  initialRequests,
}: {
  initialRequests: CommissionWithImages[];
}) {
  const [requests, setRequests] = useState(initialRequests);
  const [selectedDept, setSelectedDept] = useState<"all" | "crochet" | "pipecleaner" | "art">("all");
  const [notesState, setNotesState] = useState<Record<string, string>>(() => {
    const map: Record<string, string> = {};
    initialRequests.forEach((r) => {
      map[r.id] = r.private_admin_notes || "";
    });
    return map;
  });
  const [savingNoteId, setSavingNoteId] = useState<string | null>(null);
  const [savedNoteSuccessId, setSavedNoteSuccessId] = useState<string | null>(null);

  const handleStatusChange = async (
    id: string,
    status: CommissionWithImages["status"]
  ) => {
    try {
      setRequests((prev) =>
        prev.map((r) => (r.id === id ? { ...r, status } : r))
      );
      await updateCommissionStatus(id, status);
    } catch (err) {
      console.error(err);
      alert("Failed to update status. Please try again.");
    }
  };

  const handleSaveNotes = async (id: string) => {
    setSavingNoteId(id);
    setSavedNoteSuccessId(null);
    try {
      await updateCommissionNotes(id, notesState[id] || "");
      setSavedNoteSuccessId(id);
      setTimeout(() => setSavedNoteSuccessId(null), 2500);
    } catch (err) {
      console.error(err);
      alert("Failed to save admin notes.");
    } finally {
      setSavingNoteId(null);
    }
  };

  const filteredRequests =
    selectedDept === "all"
      ? requests
      : requests.filter((r) => r.department === selectedDept);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-brown">
            Custom Commission Requests
          </h2>
          <p className="text-xs sm:text-sm text-brand-muted mt-0.5">
            Review customer bespoke inquiries, manage statuses, save private studio notes, and chat directly on WhatsApp.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-brand-border text-xs text-brand-brown shadow-xs">
          <MessageSquare className="w-4 h-4 text-brand-terracotta" />
          <span>{requests.length} Total Requests</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <button
          type="button"
          onClick={() => setSelectedDept("all")}
          className={`px-4 py-2 rounded-full font-semibold transition-colors ${
            selectedDept === "all"
              ? "bg-brand-brown text-white shadow-xs"
              : "bg-white text-brand-muted hover:text-brand-brown border border-brand-sand"
          }`}
        >
          All Requests ({requests.length})
        </button>
        <button
          type="button"
          onClick={() => setSelectedDept("crochet")}
          className={`px-4 py-2 rounded-full font-semibold transition-colors inline-flex items-center gap-1.5 ${
            selectedDept === "crochet"
              ? "bg-crochet-primary text-white shadow-xs"
              : "bg-white text-brand-muted hover:text-crochet-primary border border-brand-sand"
          }`}
        >
          <Flower2 className="w-3.5 h-3.5" />
          <span>Crochet ({requests.filter((r) => r.department === "crochet" && !r.description.toLowerCase().includes("pipe cleaner")).length})</span>
        </button>
        <button
          type="button"
          onClick={() => setSelectedDept("pipecleaner")}
          className={`px-4 py-2 rounded-full font-semibold transition-colors inline-flex items-center gap-1.5 ${
            selectedDept === "pipecleaner"
              ? "bg-[#D99A45] text-white shadow-xs"
              : "bg-white text-brand-muted hover:text-[#D99A45] border border-brand-sand"
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Pipe Cleaner ({requests.filter((r) => r.department === "pipecleaner" || r.description.toLowerCase().includes("pipe cleaner")).length})</span>
        </button>
        <button
          type="button"
          onClick={() => setSelectedDept("art")}
          className={`px-4 py-2 rounded-full font-semibold transition-colors inline-flex items-center gap-1.5 ${
            selectedDept === "art"
              ? "bg-art-primary text-white shadow-xs"
              : "bg-white text-brand-muted hover:text-art-primary border border-brand-sand"
          }`}
        >
          <Palette className="w-3.5 h-3.5" />
          <span>Art Studio ({requests.filter((r) => r.department === "art").length})</span>
        </button>
      </div>

      {/* Requests List */}
      {filteredRequests.length === 0 ? (
        <div className="rounded-3xl bg-white border border-brand-sand p-12 text-center text-brand-muted">
          <MessageSquare className="w-10 h-10 mx-auto mb-3 opacity-40" />
          <h3 className="font-serif text-lg font-bold text-brand-brown">
            No commission requests in this view
          </h3>
          <p className="text-xs mt-1">
            When visitors submit a bespoke request via the Custom Orders page, it will be listed here.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {filteredRequests.map((req) => {
            const cleanPhone = req.customer_phone.replace(/\D/g, "");
            const whatsappChatUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
              `Hello ${req.customer_name}! This is Do Rang Studio regarding your custom ${req.department === "crochet" ? "crochet" : "art"} request.`
            )}`;

            return (
              <div
                key={req.id}
                className="rounded-3xl bg-white border border-brand-sand p-5 sm:p-6 shadow-soft space-y-4"
              >
                {/* Top Bar */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-brand-sand gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-xs font-semibold px-2.5 py-1 rounded-full inline-flex items-center gap-1.5 ${
                          req.department === "pipecleaner" || req.description.toLowerCase().includes("pipe cleaner")
                            ? "bg-[#FDF8EE] text-[#B3741E] border border-[#D99A45]/30"
                            : req.department === "crochet"
                            ? "bg-crochet-light text-crochet-primary"
                            : "bg-art-light text-art-primary"
                        }`}
                      >
                        {req.department === "pipecleaner" || req.description.toLowerCase().includes("pipe cleaner") ? (
                          <>
                            <Sparkles className="w-3 h-3 text-[#B3741E]" />
                            <span>Pipe Cleaner Craft</span>
                          </>
                        ) : req.department === "crochet" ? (
                          <>
                            <Flower2 className="w-3 h-3 text-crochet-primary" />
                            <span>Crochet Corner</span>
                          </>
                        ) : (
                          <>
                            <Palette className="w-3 h-3 text-art-primary" />
                            <span>Art Studio & Lippan</span>
                          </>
                        )}
                      </span>
                      <span className="text-xs text-brand-muted">
                        {new Date(req.created_at).toLocaleString("en-IN", {
                          dateStyle: "medium",
                          timeStyle: "short",
                        })}
                      </span>
                    </div>

                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-brand-muted">
                      <span className="flex items-center gap-1 font-bold text-brand-brown">
                        <User className="w-3.5 h-3.5 text-brand-terracotta" />
                        {req.customer_name}
                      </span>
                      <span className="flex items-center gap-1 font-mono">
                        <Phone className="w-3.5 h-3.5" />
                        {req.customer_phone}
                      </span>
                      {req.customer_email && (
                        <span className="flex items-center gap-1">
                          <Mail className="w-3.5 h-3.5" />
                          {req.customer_email}
                        </span>
                      )}
                      {req.deadline && (
                        <span className="flex items-center gap-1 text-amber-800 font-semibold">
                          <Calendar className="w-3.5 h-3.5" />
                          Target: {req.deadline}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Actions & Status */}
                  <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
                    <select
                      value={req.status}
                      onChange={(e) =>
                        handleStatusChange(
                          req.id,
                          e.target.value as CommissionWithImages["status"]
                        )
                      }
                      className={`text-xs font-bold px-3 py-1.5 rounded-full border border-transparent cursor-pointer transition-all ${
                        STATUS_LABELS[req.status]?.color || "bg-gray-100 text-gray-800"
                      }`}
                    >
                      <option value="new">New Inquiry</option>
                      <option value="in_discussion">Reviewing / Quoted</option>
                      <option value="accepted">Accepted</option>
                      <option value="in_progress">In Progress</option>
                      <option value="completed">Completed</option>
                      <option value="declined">Declined / Cancelled</option>
                    </select>

                    <a
                      href={whatsappChatUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-700 text-white text-xs font-bold hover:bg-emerald-800 transition-colors shadow-xs"
                      title="Reply on WhatsApp"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Chat</span>
                    </a>
                  </div>
                </div>

                {/* Customer Idea Details */}
                <div className="bg-brand-cream/40 p-4 rounded-2xl text-xs space-y-2">
                  <div className="text-brand-brown leading-relaxed whitespace-pre-line font-medium">
                    {req.description}
                  </div>

                  <div className="flex flex-wrap gap-4 pt-2 text-[11px] text-brand-muted border-t border-brand-sand/60">
                    {req.preferred_colors && (
                      <span><strong>Colors:</strong> {req.preferred_colors}</span>
                    )}
                    {req.budget && (
                      <span><strong>Budget:</strong> {req.budget}</span>
                    )}
                  </div>
                </div>

                {/* Reference Photos if Uploaded */}
                {req.commission_images && req.commission_images.length > 0 && (
                  <div>
                    <span className="text-[11px] font-bold text-brand-brown uppercase tracking-wider block mb-2 flex items-center gap-1">
                      <ImageIcon className="w-3.5 h-3.5 text-brand-terracotta" />
                      <span>Attached Reference Images ({req.commission_images.length})</span>
                    </span>
                    <div className="flex flex-wrap gap-2.5">
                      {req.commission_images.map((img) => (
                        <a
                          key={img.id}
                          href={img.image_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-20 h-20 rounded-xl overflow-hidden border border-brand-sand hover:opacity-90 transition-opacity relative group"
                        >
                          <img
                            src={img.image_url}
                            alt="Reference"
                            className="w-full h-full object-cover"
                          />
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {/* Private Admin Notes */}
                <div className="pt-2 border-t border-brand-sand/60">
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-[11px] font-bold text-brand-brown uppercase tracking-wider flex items-center gap-1">
                      <FileText className="w-3.5 h-3.5 text-brand-muted" />
                      <span>Private Studio Notes (Only visible to makers)</span>
                    </label>

                    {savedNoteSuccessId === req.id && (
                      <span className="text-[10px] text-emerald-700 font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Saved!</span>
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={notesState[req.id] || ""}
                      onChange={(e) =>
                        setNotesState((prev) => ({
                          ...prev,
                          [req.id]: e.target.value,
                        }))
                      }
                      placeholder="e.g. Quoted ₹2,200 on WhatsApp. Promised dispatch by Friday..."
                      className="flex-1 px-3 py-2 rounded-xl border border-brand-sand text-xs focus:outline-none focus:ring-1 focus:ring-brand-terracotta bg-white"
                    />

                    <button
                      type="button"
                      disabled={savingNoteId === req.id}
                      onClick={() => handleSaveNotes(req.id)}
                      className="px-3 py-2 rounded-xl bg-brand-creamDark text-brand-brown text-xs font-bold hover:bg-brand-sand transition-colors flex items-center gap-1 disabled:opacity-50"
                      title="Save note"
                    >
                      <Save className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Save</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
