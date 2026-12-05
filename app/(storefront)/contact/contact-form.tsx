"use client";

import React, { useState } from "react";
import { submitEnquiry } from "@/features/enquiries/actions";
import { Send, CheckCircle2, AlertCircle, Loader2, MessageCircle } from "lucide-react";
import { useSiteSettings } from "@/components/providers/site-settings-provider";
import { createWhatsAppUrl } from "@/lib/utils";

export function ContactForm() {
  const { whatsappNumber } = useSiteSettings();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setErrorMsg(null);
    setSuccessMsg(null);

    if (name.trim().length < 2) {
      setErrorMsg("Please enter your name.");
      return;
    }
    const cleanPhone = phone.trim().replace(/\D/g, "");
    if (cleanPhone.length < 10) {
      setErrorMsg("Please enter a valid 10-digit phone number.");
      return;
    }
    if (message.trim().length < 10) {
      setErrorMsg("Please write a message with at least 10 letters.");
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await submitEnquiry({
        name: name.trim(),
        phone: cleanPhone,
        email: email.trim() || undefined,
        subject: subject.trim() || undefined,
        message: message.trim(),
      });

      if (!res.success) {
        setErrorMsg(res.error || "Failed to send message.");
      } else {
        setSuccessMsg(res.message || "Thank you! Your message has been sent.");
        setName("");
        setPhone("");
        setEmail("");
        setSubject("");
        setMessage("");
      }
    } catch (err) {
      console.error(err);
      setErrorMsg("Something went wrong. Please connect with us directly on WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-3xl border border-brand-sand p-6 sm:p-8 shadow-soft space-y-4"
    >
      {errorMsg && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {successMsg && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-emerald-600" />
          <span>{successMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-brand-brown uppercase tracking-wider mb-1.5">
            Your Name *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Suman Rao"
            className="w-full px-4 py-3 rounded-xl border border-brand-sand text-sm focus:outline-none focus:ring-2 focus:ring-brand-terracotta"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-brand-brown uppercase tracking-wider mb-1.5">
            Phone / WhatsApp Number *
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g. 9876543210"
            className="w-full px-4 py-3 rounded-xl border border-brand-sand text-sm focus:outline-none focus:ring-2 focus:ring-brand-terracotta font-mono"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-brand-brown uppercase tracking-wider mb-1.5">
            Email (Optional)
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="suman@example.com"
            className="w-full px-4 py-3 rounded-xl border border-brand-sand text-sm focus:outline-none focus:ring-2 focus:ring-brand-terracotta"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-brand-brown uppercase tracking-wider mb-1.5">
            Subject (Optional)
          </label>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="e.g. Workshop inquiry / Studio question"
            className="w-full px-4 py-3 rounded-xl border border-brand-sand text-sm focus:outline-none focus:ring-2 focus:ring-brand-terracotta"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-brand-brown uppercase tracking-wider mb-1.5">
          Your Message *
        </label>
        <textarea
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="How can we help you today? Ask about customized pieces, care tips, or shipping..."
          className="w-full px-4 py-3 rounded-xl border border-brand-sand text-sm focus:outline-none focus:ring-2 focus:ring-brand-terracotta"
        />
      </div>

      <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
        <a
          href={createWhatsAppUrl(whatsappNumber)}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-[#136C3D] hover:text-[#0C4728] font-semibold flex items-center gap-1.5 hover:underline"
        >
          <MessageCircle className="w-4 h-4 text-[#1EBE5D]" />
          <span>Or chat immediately on WhatsApp</span>
        </a>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-brand-terracotta text-white text-xs font-bold hover:bg-brand-terracottaDark transition-all shadow-md disabled:opacity-50"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Sending Message...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Send Message</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
