"use client";

import React, { useState } from "react";
import { submitCommissionRequest } from "@/features/commissions/actions";
import { compressImageFile } from "@/features/admin/image-compression";
import {
  Sparkles,
  MessageCircle,
  Upload,
  CheckCircle2,
  AlertCircle,
  X,
  Loader2,
  Camera,
  Heart,
  Palette,
  Clock,
  ShieldCheck,
  Flower2,
} from "lucide-react";
import { useSiteSettings } from "@/components/providers/site-settings-provider";
import { createWhatsAppUrl } from "@/lib/utils";

interface ReferenceImage {
  id: string;
  dataUrl: string;
  name: string;
}

export function CustomOrderForm() {
  const { whatsappNumber } = useSiteSettings();
  const [department, setDepartment] = useState<"crochet" | "pipecleaner" | "art">("crochet");
  const [creationType, setCreationType] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [preferredColors, setPreferredColors] = useState<string>("");
  const [budget, setBudget] = useState<string>("");
  const [deadline, setDeadline] = useState<string>("");
  const [additionalNotes, setAdditionalNotes] = useState<string>("");

  const [images, setImages] = useState<ReferenceImage[]>([]);
  const [isCompressing, setIsCompressing] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [submittedResult, setSubmittedResult] = useState<{
    whatsappUrl: string;
    commissionId?: string;
  } | null>(null);

  // Photo Select with Client-Side WebP Compression
  const handlePhotoSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    setIsCompressing(true);
    setErrorMsg(null);

    const files = Array.from(e.target.files).slice(0, 4);

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      let blob: Blob = file;
      try {
        blob = await compressImageFile(file, { maxWidth: 1400, quality: 0.8 });
      } catch (err) {
        console.warn("Fallback to raw file:", err);
      }

      const dataUrl = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.readAsDataURL(blob);
      });

      setImages((prev) => [
        ...prev,
        {
          id: `${Date.now()}_${i}`,
          dataUrl,
          name: file.name,
        },
      ].slice(0, 5));
    }

    setIsCompressing(false);
  };

  const removePhoto = (id: string) => {
    setImages((prev) => prev.filter((img) => img.id !== id));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return; // Duplicate protection
    setErrorMsg(null);

    if (name.trim().length < 2) {
      setErrorMsg("Please enter your name.");
      return;
    }
    const cleanPhone = phone.trim().replace(/\D/g, "");
    if (cleanPhone.length < 10) {
      setErrorMsg("Please provide a valid 10-digit WhatsApp number.");
      return;
    }
    if (description.trim().length < 10) {
      setErrorMsg("Please share a little more about your idea (at least 10 letters).");
      return;
    }

    setIsSubmitting(true);

    try {
      const deptValue: "crochet" | "art" | "other" =
        department === "pipecleaner" ? "crochet" : department;
      const craftTypeValue =
        department === "pipecleaner"
          ? (creationType ? `Pipe Cleaner Craft: ${creationType}` : "Pipe Cleaner Craft")
          : creationType.trim();

      const res = await submitCommissionRequest({
        customer_name: name.trim(),
        customer_phone: cleanPhone,
        customer_email: email.trim() || undefined,
        department: deptValue,
        creation_type: craftTypeValue || undefined,
        description: description.trim(),
        preferred_colors: preferredColors.trim() || null,
        budget: budget.trim() || null,
        deadline: deadline.trim() || null,
        additional_notes: additionalNotes.trim() || null,
        reference_image_urls: images.map((i) => i.dataUrl),
      });

      if (res.success && res.whatsappUrl) {
        setSubmittedResult({
          whatsappUrl: res.whatsappUrl,
          commissionId: res.commissionId,
        });
      } else {
        const deptLabel =
          department === "crochet"
            ? "Crochet Corner"
            : department === "pipecleaner"
            ? "Pipe Cleaner Crafts"
            : "Art Studio & Lippan Art";

        // Fallback WhatsApp message
        const fallbackMsg =
          `*CUSTOM COMMISSION INQUIRY — DO RANG STUDIO*\n\n` +
          `Hello! I'd love to request a custom commission:\n\n` +
          `• *Department:* ${deptLabel}\n` +
          (craftTypeValue ? `• *Creation Type:* ${craftTypeValue}\n` : "") +
          `• *My Name:* ${name}\n` +
          `• *WhatsApp:* ${phone}\n` +
          (budget ? `• *Budget:* ${budget}\n` : "") +
          (deadline ? `• *Target Date:* ${deadline}\n` : "") +
          (preferredColors ? `• *Colors:* ${preferredColors}\n` : "") +
          `\n*My Idea:*\n"${description}"\n\n` +
          (additionalNotes ? `*Notes:* ${additionalNotes}\n\n` : "") +
          `Looking forward to collaborating with you!`;
        setSubmittedResult({
          whatsappUrl: createWhatsAppUrl(whatsappNumber, fallbackMsg),
        });
      }
    } catch (err) {
      console.error(err);
      setErrorMsg("Something went wrong while submitting. You can chat with us directly on WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Reassuring Success Confirmation Card
  if (submittedResult) {
    return (
      <div className="bg-white rounded-3xl border border-brand-sand p-8 sm:p-10 text-center space-y-6 shadow-soft animate-fadeIn max-w-xl mx-auto">
        <div className="w-16 h-16 rounded-full bg-[#EAF9EE] text-[#1EBE5D] flex items-center justify-center mx-auto shadow-inner">
          <CheckCircle2 className="w-9 h-9" />
        </div>

        <div>
          <span className="text-xs font-bold text-[#136C3D] uppercase tracking-wider bg-[#EAF9EE] px-3 py-1 rounded-full">
            Inquiry Recorded Successfully
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-brown mt-3">
            Thank you, {name}!
          </h2>
          <p className="text-xs sm:text-sm text-brand-muted mt-2 leading-relaxed">
            Your custom request has been recorded. Click below to open WhatsApp where we can discuss color palettes, yarn choices, or review your photos together!
          </p>
        </div>

        {images.length > 0 && (
          <div className="p-3.5 rounded-2xl bg-brand-cream/50 border border-brand-sand text-xs text-brand-muted flex items-center justify-center gap-1.5">
            <Camera className="w-4 h-4 text-brand-terracotta flex-shrink-0" />
            <span>{images.length} reference photo(s) prepared. You can also send high-resolution originals directly in WhatsApp.</span>
          </div>
        )}

        <div className="pt-2 flex flex-col gap-3">
          <a
            href={submittedResult.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#25D366] text-white rounded-full font-bold hover:bg-[#20BA5C] transition-all text-sm shadow-md"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Chat on WhatsApp Now</span>
          </a>

          <button
            type="button"
            onClick={() => {
              setSubmittedResult(null);
              setDescription("");
              setImages([]);
            }}
            className="text-xs text-brand-muted hover:text-brand-brown underline"
          >
            Submit Another Custom Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-3xl border border-brand-sand p-6 sm:p-10 shadow-soft space-y-6 max-w-2xl mx-auto"
    >
      {errorMsg && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Department Switch */}
      <div>
        <label className="block text-xs font-semibold text-brand-brown uppercase tracking-wider mb-2">
          1. Choose Creative Department *
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            type="button"
            onClick={() => setDepartment("crochet")}
            className={`p-4 rounded-2xl text-left border-2 transition-all ${
              department === "crochet"
                ? "border-crochet-primary bg-crochet-light/50 font-semibold shadow-xs"
                : "border-brand-sand bg-white hover:border-crochet-primary/50 text-brand-muted"
            }`}
          >
            <span className="flex items-center gap-1.5 text-xs font-bold text-crochet-primary">
              <Flower2 className="w-4 h-4 text-crochet-primary" />
              <span>Crochet Corner</span>
            </span>
            <span className="text-[11px] text-brand-muted mt-1 block">
              Bouquets, hair clips, phone bags, charms
            </span>
          </button>

          <button
            type="button"
            onClick={() => setDepartment("pipecleaner")}
            className={`p-4 rounded-2xl text-left border-2 transition-all ${
              department === "pipecleaner"
                ? "border-[#D99A45] bg-[#FDF8EE] font-semibold shadow-xs"
                : "border-brand-sand bg-white hover:border-[#D99A45]/50 text-brand-muted"
            }`}
          >
            <span className="flex items-center gap-1.5 text-xs font-bold text-[#B3741E]">
              <Sparkles className="w-4 h-4 text-[#B3741E]" />
              <span>Pipe Cleaner Crafts</span>
            </span>
            <span className="text-[11px] text-brand-muted mt-1 block">
              Velvety bouquets, tulip pots, plush charms
            </span>
          </button>

          <button
            type="button"
            onClick={() => setDepartment("art")}
            className={`p-4 rounded-2xl text-left border-2 transition-all ${
              department === "art"
                ? "border-art-primary bg-art-light/50 font-semibold shadow-xs"
                : "border-brand-sand bg-white hover:border-art-primary/50 text-brand-muted"
            }`}
          >
            <span className="flex items-center gap-1.5 text-xs font-bold text-art-primary">
              <Palette className="w-4 h-4 text-art-primary" />
              <span>Art Studio & Lippan</span>
            </span>
            <span className="text-[11px] text-brand-muted mt-1 block">
              Charcoal portraits, sketches, Lippan art
            </span>
          </button>
        </div>
      </div>

      {/* Creation Type */}
      <div>
        <label className="block text-xs font-semibold text-brand-brown uppercase tracking-wider mb-1.5">
          What type of piece are you imagining?
        </label>
        <input
          type="text"
          value={creationType}
          onChange={(e) => setCreationType(e.target.value)}
          placeholder={
            department === "crochet"
              ? "e.g. Wedding Bouquet, Mini Phone Bag, Sunflower Hair Clip"
              : department === "pipecleaner"
              ? "e.g. Fuzzy Pastel Tulip Bouquet, Sunflower Desk Pot, Plush Keychain"
              : "e.g. A4 Couple Portrait, Traditional Lippan Mirror Mural, Eye Sketch"
          }
          className="w-full px-4 py-3 rounded-xl border border-brand-sand text-sm focus:outline-none focus:ring-2 focus:ring-brand-terracotta"
        />
      </div>

      {/* Customer Info */}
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
            placeholder="e.g. Ananya Mehra"
            className="w-full px-4 py-3 rounded-xl border border-brand-sand text-sm focus:outline-none focus:ring-2 focus:ring-brand-terracotta"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-brand-brown uppercase tracking-wider mb-1.5">
            WhatsApp Phone Number *
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g. 9876543210"
            className="w-full px-4 py-3 rounded-xl border border-brand-sand text-sm focus:outline-none focus:ring-2 focus:ring-brand-terracotta"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-brand-brown uppercase tracking-wider mb-1.5">
          Email Address (Optional)
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="ananya@example.com"
          className="w-full px-4 py-3 rounded-xl border border-brand-sand text-sm focus:outline-none focus:ring-2 focus:ring-brand-terracotta"
        />
      </div>

      {/* Description of Idea */}
      <div>
        <label className="block text-xs font-semibold text-brand-brown uppercase tracking-wider mb-1.5">
          Describe Your Idea *
        </label>
        <textarea
          rows={4}
          required
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder={
            department === "crochet"
              ? "Tell us about the colors, specific flowers, size, wrapping paper style, or the special occasion..."
              : department === "pipecleaner"
              ? "Tell us about the fuzzy bouquet arrangement, tulip/bloom colors, desk pot size, or gift wrapping..."
              : "Tell us about the subject, style (pencil, charcoal, Lippan mud-mirror mural), size, framing, or background..."
          }
          className="w-full px-4 py-3 rounded-xl border border-brand-sand text-sm focus:outline-none focus:ring-2 focus:ring-brand-terracotta"
        />
      </div>

      {/* Details: Colors, Budget, Deadline */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        <div>
          <label className="block text-[11px] font-semibold text-brand-brown uppercase tracking-wider mb-1.5">
            Preferred Colors
          </label>
          <input
            type="text"
            value={preferredColors}
            onChange={(e) => setPreferredColors(e.target.value)}
            placeholder="e.g. Sage green & cream"
            className="w-full px-3 py-2.5 rounded-xl border border-brand-sand text-xs focus:outline-none focus:ring-1 focus:ring-brand-terracotta"
          />
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-brand-brown uppercase tracking-wider mb-1.5">
            Estimated Budget
          </label>
          <input
            type="text"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            placeholder="e.g. ₹1,500 - ₹2,500"
            className="w-full px-3 py-2.5 rounded-xl border border-brand-sand text-xs focus:outline-none focus:ring-1 focus:ring-brand-terracotta"
          />
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-brand-brown uppercase tracking-wider mb-1.5">
            Needed By (Date)
          </label>
          <input
            type="text"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            placeholder="e.g. Dec 20 (Birthday)"
            className="w-full px-3 py-2.5 rounded-xl border border-brand-sand text-xs focus:outline-none focus:ring-1 focus:ring-brand-terracotta"
          />
        </div>
      </div>

      {/* Reference Images Upload */}
      <div>
        <label className="block text-xs font-semibold text-brand-brown uppercase tracking-wider mb-1.5">
          Reference Images / Inspiration Photos (Optional)
        </label>
        <div className="rounded-2xl border-2 border-dashed border-brand-sand hover:border-brand-terracotta transition-colors p-6 text-center bg-brand-cream/30 relative cursor-pointer">
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handlePhotoSelect}
            className="absolute inset-0 opacity-0 cursor-pointer"
          />
          {isCompressing ? (
            <div className="flex flex-col items-center">
              <Loader2 className="w-6 h-6 text-brand-terracotta animate-spin mb-1" />
              <span className="text-xs text-brand-muted">Preparing reference images...</span>
            </div>
          ) : (
            <div>
              <Upload className="w-6 h-6 text-brand-muted mx-auto mb-1.5" />
              <p className="text-xs font-bold text-brand-brown">
                Tap to attach reference images
              </p>
              <p className="text-[11px] text-brand-muted mt-0.5">
                From phone camera or gallery. You can also send high-res files directly on WhatsApp.
              </p>
            </div>
          )}
        </div>

        {/* Previews */}
        {images.length > 0 && (
          <div className="flex flex-wrap gap-2.5 mt-3">
            {images.map((img) => (
              <div
                key={img.id}
                className="relative w-16 h-16 rounded-xl overflow-hidden border border-brand-sand shadow-xs"
              >
                <img src={img.dataUrl} alt="Reference" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => removePhoto(img.id)}
                  className="absolute top-1 right-1 bg-black/70 text-white rounded-full p-0.5"
                  title="Remove"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Additional Notes */}
      <div>
        <label className="block text-xs font-semibold text-brand-brown uppercase tracking-wider mb-1.5">
          Any Additional Notes or Requests?
        </label>
        <input
          type="text"
          value={additionalNotes}
          onChange={(e) => setAdditionalNotes(e.target.value)}
          placeholder="e.g. Include a handwritten gift card with 'Happy Birthday Maa'..."
          className="w-full px-4 py-3 rounded-xl border border-brand-sand text-sm focus:outline-none focus:ring-2 focus:ring-brand-terracotta"
        />
      </div>

      {/* Submit Button */}
      <div className="pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#25D366] text-white rounded-full font-bold hover:bg-[#20BA5C] transition-all text-sm shadow-md disabled:opacity-50"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Submitting Your Request...</span>
            </>
          ) : (
            <>
              <MessageCircle className="w-5 h-5" />
              <span>Submit & Open WhatsApp Discussion</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
