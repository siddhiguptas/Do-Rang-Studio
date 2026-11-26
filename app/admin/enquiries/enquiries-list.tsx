"use client";

import React, { useState } from "react";
import {
  toggleEnquiryRead,
  deleteEnquiry,
  type AdminEnquiry,
} from "@/features/enquiries/admin-actions";
import {
  Mail,
  Phone,
  MessageCircle,
  User,
  CheckCircle2,
  Trash2,
  Inbox,
  Clock,
} from "lucide-react";

export function EnquiriesList({
  initialEnquiries,
}: {
  initialEnquiries: AdminEnquiry[];
}) {
  const [enquiries, setEnquiries] = useState(initialEnquiries);
  const [filter, setFilter] = useState<"all" | "unread" | "read">("all");

  const handleToggleRead = async (enquiry: AdminEnquiry) => {
    const nextState = !enquiry.is_read;
    try {
      setEnquiries((prev) =>
        prev.map((e) => (e.id === enquiry.id ? { ...e, is_read: nextState } : e))
      );
      await toggleEnquiryRead(enquiry.id, nextState);
    } catch (err) {
      console.error(err);
      alert("Failed to update status.");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this inquiry?")) return;
    try {
      setEnquiries((prev) => prev.filter((e) => e.id !== id));
      await deleteEnquiry(id);
    } catch (err) {
      console.error(err);
      alert("Failed to delete inquiry.");
    }
  };

  const filteredEnquiries = enquiries.filter((e) => {
    if (filter === "unread") return !e.is_read;
    if (filter === "read") return e.is_read;
    return true;
  });

  const unreadCount = enquiries.filter((e) => !e.is_read).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-brown">
            Contact & General Inquiries
          </h2>
          <p className="text-xs sm:text-sm text-brand-muted mt-0.5">
            Messages submitted by visitors through your contact page.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-brand-sand text-xs text-brand-brown shadow-xs">
          <Inbox className="w-4 h-4 text-brand-terracotta" />
          <span>{unreadCount} Unread Messages</span>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 text-xs">
        <button
          type="button"
          onClick={() => setFilter("all")}
          className={`px-4 py-2 rounded-full font-semibold transition-colors ${
            filter === "all"
              ? "bg-brand-brown text-white shadow-xs"
              : "bg-white text-brand-muted hover:text-brand-brown border border-brand-sand"
          }`}
        >
          All ({enquiries.length})
        </button>
        <button
          type="button"
          onClick={() => setFilter("unread")}
          className={`px-4 py-2 rounded-full font-semibold transition-colors ${
            filter === "unread"
              ? "bg-brand-terracotta text-white shadow-xs"
              : "bg-white text-brand-muted hover:text-brand-terracotta border border-brand-sand"
          }`}
        >
          Unread ({unreadCount})
        </button>
        <button
          type="button"
          onClick={() => setFilter("read")}
          className={`px-4 py-2 rounded-full font-semibold transition-colors ${
            filter === "read"
              ? "bg-emerald-700 text-white shadow-xs"
              : "bg-white text-brand-muted hover:text-emerald-700 border border-brand-sand"
          }`}
        >
          Replied / Read
        </button>
      </div>

      {/* List */}
      {filteredEnquiries.length === 0 ? (
        <div className="rounded-3xl bg-white border border-brand-sand p-12 text-center text-brand-muted">
          <Inbox className="w-10 h-10 mx-auto mb-3 opacity-40" />
          <h3 className="font-serif text-lg font-bold text-brand-brown">
            No inquiries in this view
          </h3>
          <p className="text-xs mt-1">
            New contact submissions will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredEnquiries.map((enq) => {
            const cleanPhone = enq.phone.replace(/\D/g, "");
            const whatsappChatUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
              `Hello ${enq.name}! This is Do Rang Studio following up on your contact inquiry.`
            )}`;

            return (
              <div
                key={enq.id}
                className={`p-5 sm:p-6 rounded-3xl bg-white border transition-all shadow-soft space-y-4 ${
                  !enq.is_read ? "border-brand-terracotta/70 ring-1 ring-brand-terracotta/20" : "border-brand-sand"
                }`}
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-3 border-b border-brand-sand gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-brand-brown">
                        {enq.name}
                      </span>
                      {!enq.is_read ? (
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-brand-terracotta text-white">
                          New
                        </span>
                      ) : (
                        <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800">
                          Read
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-brand-muted mt-1">
                      <span className="flex items-center gap-1 font-mono">
                        <Phone className="w-3.5 h-3.5" />
                        {enq.phone}
                      </span>
                      {enq.email && (
                        <span className="flex items-center gap-1">
                          <Mail className="w-3.5 h-3.5" />
                          {enq.email}
                        </span>
                      )}
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {new Date(enq.created_at).toLocaleString("en-IN", {
                          dateStyle: "medium",
                          timeStyle: "short",
                        })}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleToggleRead(enq)}
                      className={`text-xs font-semibold px-3 py-1.5 rounded-full border transition-colors ${
                        enq.is_read
                          ? "border-brand-sand text-brand-muted hover:text-brand-brown"
                          : "border-emerald-600 bg-emerald-50 text-emerald-800"
                      }`}
                    >
                      {enq.is_read ? "Mark as Unread" : "Mark as Read"}
                    </button>

                    <a
                      href={whatsappChatUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-700 text-white text-xs font-bold hover:bg-emerald-800 transition-colors shadow-xs"
                      title="Reply on WhatsApp"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleDelete(enq.id)}
                      className="p-1.5 rounded-full text-brand-muted hover:text-rose-700 transition-colors"
                      title="Delete inquiry"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="bg-brand-cream/40 p-4 rounded-2xl text-xs space-y-1">
                  {enq.subject && (
                    <span className="font-bold text-brand-brown block">
                      Subject: {enq.subject}
                    </span>
                  )}
                  <p className="text-brand-brown leading-relaxed whitespace-pre-line">
                    {enq.message}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
