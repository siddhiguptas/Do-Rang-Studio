"use client";

import React, { useState } from "react";
import { submitCommissionRequest } from "@/features/commissions/actions";
import { Sparkles, MessageCircle, Upload, CheckCircle2, AlertCircle, X, Loader2, Flower2, Palette } from "lucide-react";
import { useSiteSettings } from "@/components/providers/site-settings-provider";
import { createWhatsAppUrl } from "@/lib/utils";

export function CommissionForm() {
  const { whatsappNumber } = useSiteSettings();
  const [department, setDepartment] = useState<"crochet" | "art">("crochet");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [description, setDescription] = useState("");
  const [preferredColors, setPreferredColors] = useState("");
  const [budget, setBudget] = useState("");
  const [deadline, setDeadline] = useState("");
  const [previewImages, setPreviewImages] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successResult, setSuccessResult] = useState<{
    whatsappUrl: string;
    commissionId?: string;
  } | null>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const files = Array.from(e.target.files);
    files.slice(0, 3).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setPreviewImages((prev) => [...prev, event.target!.result as string].slice(0, 4));
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    setPreviewImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (name.trim().length < 2) {
      setErrorMsg("Please enter your name.");
      return;
    }
    if (phone.trim().replace(/\D/g, "").length < 10) {
      setErrorMsg("Please provide a valid 10-digit WhatsApp number.");
      return;
    }
    if (description.trim().length < 10) {
      setErrorMsg("Please tell us a little more about what you would like crafted (at least 10 characters).");
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await submitCommissionRequest({
        customer_name: name,
        customer_phone: phone,
        customer_email: email || undefined,
        department,
        description,
        preferred_colors: preferredColors || null,
        budget: budget || null,
        deadline: deadline || null,
        reference_image_urls: [], // In full cloud setup, uploads to supabase storage
      });

      if (res.success && res.whatsappUrl) {
        setSuccessResult({
          whatsappUrl: res.whatsappUrl,
          commissionId: res.commissionId,
        });
      } else {
        // Fallback WhatsApp direct URL if database is empty/offline
        const fallbackMsg =
          `🎨 *CUSTOM COMMISSION INQUIRY — DO RANG STUDIO*\n\n` +
          `Hello! I'd love to request a custom commission:\n` +
          `• Department: ${department === "crochet" ? "Crochet Corner" : "Art Studio"}\n` +
          `• Name: ${name}\n` +
          `• Phone: ${phone}\n` +
          (budget ? `• Budget: ${budget}\n` : "") +
          (deadline ? `• Needed by: ${deadline}\n` : "") +
          (preferredColors ? `• Colors: ${preferredColors}\n` : "") +
          `\nDetails: "${description}"\n\nLooking forward to speaking with you!`;
        setSuccessResult({
          whatsappUrl: createWhatsAppUrl(whatsappNumber, fallbackMsg),
        });
      }
    } catch (err) {
      console.error(err);
      setErrorMsg("Something went wrong. You can also chat directly with us on WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (successResult) {
    return (
      <div className="bg-white rounded-3xl border border-brand-sand p-8 text-center space-y-6 shadow-soft">
        <div className="w-16 h-16 rounded-full bg-[#EAF9EE] text-[#1EBE5D] flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <div>
          <h2 className="font-serif text-2xl font-bold text-brand-charcoal">
            Commission Request Created!
          </h2>
          <p className="text-sm text-brand-muted mt-2 max-w-md mx-auto">
            Your custom request has been recorded. Click below to open WhatsApp and share your reference photos directly with our studio!
          </p>
        </div>

        <div className="pt-2 flex flex-col gap-3 max-w-sm mx-auto">
          <a
            href={successResult.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#25D366] text-white rounded-full font-semibold hover:bg-[#20BA5C] transition-all text-sm shadow-md"
          >
            <MessageCircle className="w-5 h-5" />
            Continue on WhatsApp
          </a>

          <button
            type="button"
            onClick={() => {
              setSuccessResult(null);
              setDescription("");
              setPreviewImages([]);
            }}
            className="text-xs text-brand-muted hover:text-brand-charcoal underline"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-brand-sand p-6 sm:p-8 shadow-soft space-y-6">
      {errorMsg && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Department Selection */}
      <div>
        <label className="block text-xs font-semibold text-brand-charcoal uppercase tracking-wider mb-2">
          Choose Creative Department
        </label>
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setDepartment("crochet")}
            className={`p-4 rounded-2xl text-left border-2 transition-all ${
              department === "crochet"
                ? "border-crochet-primary bg-crochet-light/50 font-semibold"
                : "border-brand-sand bg-white hover:border-crochet-primary/50 text-brand-muted"
            }`}
          >
            <span className="flex items-center gap-1.5 text-xs font-bold text-crochet-primary">
              <Flower2 className="w-3.5 h-3.5 text-crochet-primary" />
              <span>Crochet Corner</span>
            </span>
            <span className="text-[11px] text-brand-muted mt-1 block">
              Bouquets, mini bags, charms, jewellery
            </span>
          </button>

          <button
            type="button"
            onClick={() => setDepartment("art")}
            className={`p-4 rounded-2xl text-left border-2 transition-all ${
              department === "art"
                ? "border-art-primary bg-art-light/50 font-semibold"
                : "border-brand-sand bg-white hover:border-art-primary/50 text-brand-muted"
            }`}
          >
            <span className="flex items-center gap-1.5 text-xs font-bold text-art-primary">
              <Palette className="w-3.5 h-3.5 text-art-primary" />
              <span>Art Studio</span>
            </span>
            <span className="text-[11px] text-brand-muted mt-1 block">
              Portraits, sketches, Pichwai, mandalas
            </span>
          </button>
        </div>
      </div>

      {/* Customer Contact */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-brand-charcoal uppercase tracking-wider mb-1.5">
            Your Full Name *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Radhika Sharma"
            className="w-full px-4 py-3 rounded-xl border border-brand-sand text-sm focus:outline-none focus:ring-2 focus:ring-brand-charcoal"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-brand-charcoal uppercase tracking-wider mb-1.5">
            WhatsApp Number *
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g. 9876543210"
            className="w-full px-4 py-3 rounded-xl border border-brand-sand text-sm focus:outline-none focus:ring-2 focus:ring-brand-charcoal"
          />
        </div>
      </div>

      {/* Description */}
      <div>
        <label className="block text-xs font-semibold text-brand-charcoal uppercase tracking-wider mb-1.5">
          Describe What You Would Like Us to Make *
        </label>
        <textarea
          required
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder={
            department === "crochet"
              ? "e.g. A mixed bouquet with 5 sunflowers, lavender sprigs and 2 pink tulips wrapped in rustic brown paper for a birthday..."
              : "e.g. A detailed graphite A4 portrait of my grandparents from their anniversary photo with fine shading..."
          }
          className="w-full px-4 py-3 rounded-xl border border-brand-sand text-sm focus:outline-none focus:ring-2 focus:ring-brand-charcoal"
        />
      </div>

      {/* Color Preferences & Budget */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-semibold text-brand-charcoal uppercase tracking-wider mb-1.5">
            Color Palette
          </label>
          <input
            type="text"
            value={preferredColors}
            onChange={(e) => setPreferredColors(e.target.value)}
            placeholder="e.g. Dusty rose & sage"
            className="w-full px-4 py-3 rounded-xl border border-brand-sand text-sm focus:outline-none focus:ring-2 focus:ring-brand-charcoal"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-brand-charcoal uppercase tracking-wider mb-1.5">
            Approx. Budget (₹)
          </label>
          <input
            type="text"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            placeholder="e.g. ₹1,500 - ₹2,500"
            className="w-full px-4 py-3 rounded-xl border border-brand-sand text-sm focus:outline-none focus:ring-2 focus:ring-brand-charcoal"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-brand-charcoal uppercase tracking-wider mb-1.5">
            Needed By (Date / Occasion)
          </label>
          <input
            type="text"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            placeholder="e.g. Dec 15th (Anniversary)"
            className="w-full px-4 py-3 rounded-xl border border-brand-sand text-sm focus:outline-none focus:ring-2 focus:ring-brand-charcoal"
          />
        </div>
      </div>

      {/* Reference Images */}
      <div>
        <label className="block text-xs font-semibold text-brand-charcoal uppercase tracking-wider mb-1.5">
          Reference Photos (Optional)
        </label>
        <div className="rounded-2xl border border-dashed border-brand-sand p-5 text-center bg-brand-cream/30 hover:bg-brand-cream/60 transition-colors cursor-pointer relative">
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleFileSelect}
            className="absolute inset-0 opacity-0 cursor-pointer"
          />
          <Upload className="w-5 h-5 text-brand-muted mx-auto mb-1.5" />
          <p className="text-xs font-medium text-brand-charcoal">
            Tap to select reference photos
          </p>
          <p className="text-[11px] text-brand-muted mt-0.5">
            You can also send high-resolution photos directly in the WhatsApp chat.
          </p>
        </div>

        {/* Thumbnail Previews */}
        {previewImages.length > 0 && (
          <div className="flex gap-2.5 mt-3">
            {previewImages.map((src, i) => (
              <div key={i} className="relative w-16 h-16 rounded-xl overflow-hidden border border-brand-sand">
                <img src={src} alt="Preview" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => removeImage(i)}
                  className="absolute top-1 right-1 bg-black/60 text-white rounded-full p-0.5"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Submit Button */}
      <div className="pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#25D366] text-white rounded-full font-semibold hover:bg-[#20BA5C] transition-all text-sm shadow-sm disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Recording Your Request...
            </>
          ) : (
            <>
              <MessageCircle className="w-4 h-4" />
              Submit & Discuss on WhatsApp
            </>
          )}
        </button>
      </div>
    </form>
  );
}
