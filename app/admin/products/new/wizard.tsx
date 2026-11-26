"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { createProduct } from "@/features/products/admin-actions";
import { compressImageFile } from "@/features/admin/image-compression";
import { DepartmentType, ProductAvailability } from "@/types";
import {
  Sparkles,
  Camera,
  Upload,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  X,
  Star,
  Eye,
  Loader2,
  Package,
  Layers,
  Heart,
  Palette,
  Clock,
  IndianRupee,
  Flower2,
} from "lucide-react";
import { formatCurrency } from "@/lib/utils";

interface CategoryOption {
  id: string;
  name: string;
  slug: string;
  department: DepartmentType;
  parent_id?: string | null;
}

interface ImageItem {
  id: string;
  url: string;
  isPrimary: boolean;
  name: string;
}

export function AddProductWizard({
  categories,
  initialDepartment,
  initialType,
}: {
  categories: CategoryOption[];
  initialDepartment?: DepartmentType;
  initialType?: "crochet" | "art" | "pipecleaner" | "other";
}) {
  const router = useRouter();

  // Wizard Step (1 to 5)
  const [currentStep, setCurrentStep] = useState<number>(1);

  // STEP 1: What are you adding?
  const [creationType, setCreationType] = useState<
    "crochet" | "art" | "pipecleaner" | "other"
  >(
    initialType ||
    (initialDepartment === "art"
      ? "art"
      : initialDepartment === "crochet"
      ? "crochet"
      : "crochet")
  );

  // Derived department
  const department: DepartmentType =
    creationType === "art"
      ? "art"
      : creationType === "pipecleaner"
      ? "pipecleaner"
      : creationType === "crochet"
      ? "crochet"
      : "other";

  // STEP 2: Photographs
  const [images, setImages] = useState<ImageItem[]>([]);
  const [isCompressing, setIsCompressing] = useState<boolean>(false);

  // STEP 3: Details
  const [name, setName] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [categoryId, setCategoryId] = useState<string>("");
  const [price, setPrice] = useState<string>("");
  const [originalPrice, setOriginalPrice] = useState<string>("");
  const [materials, setMaterials] = useState<string>("");
  const [dimensions, setDimensions] = useState<string>("");
  const [careInstructions, setCareInstructions] = useState<string>("");
  const [colorVariants, setColorVariants] = useState<string>("");

  // STEP 4: Availability & Stock
  const [availability, setAvailability] =
    useState<ProductAvailability>("made_to_order");
  const [stockQuantity, setStockQuantity] = useState<string>("1");
  const [productionDays, setProductionDays] = useState<string>("5");
  const [isFeatured, setIsFeatured] = useState<boolean>(false);
  const [isBestseller, setIsBestseller] = useState<boolean>(false);

  // UI state
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Filtered categories for current department
  const departmentCategories = categories.filter(
    (c) => c.department === department || c.department === "other"
  );

  // Handle Photo Selection
  const handlePhotoSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    setIsCompressing(true);
    setErrorMsg(null);

    const files = Array.from(e.target.files);

    try {
      const newImages: ImageItem[] = [];

      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        let compressedBlob: Blob = file;

        try {
          // Pre-upload WebP compression to protect storage quota
          compressedBlob = await compressImageFile(file, {
            maxWidth: 1600,
            maxHeight: 1600,
            quality: 0.82,
          });
        } catch (compressionErr) {
          console.warn("Fallback to raw file:", compressionErr);
        }

        const dataUrl = await new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result as string);
          reader.readAsDataURL(compressedBlob);
        });

        newImages.push({
          id: `${Date.now()}_${i}_${Math.random().toString(36).substring(2, 6)}`,
          url: dataUrl,
          isPrimary: images.length === 0 && i === 0,
          name: file.name,
        });
      }

      setImages((prev) => {
        const combined = [...prev, ...newImages];
        // Ensure at least one primary
        if (!combined.some((img) => img.isPrimary) && combined.length > 0) {
          combined[0].isPrimary = true;
        }
        return combined;
      });
    } catch (err) {
      console.error(err);
      setErrorMsg("Failed to process one or more images. Please try again.");
    } finally {
      setIsCompressing(false);
    }
  };

  const removePhoto = (id: string) => {
    setImages((prev) => {
      const remaining = prev.filter((img) => img.id !== id);
      if (remaining.length > 0 && !remaining.some((img) => img.isPrimary)) {
        remaining[0].isPrimary = true;
      }
      return remaining;
    });
  };

  const setPrimaryPhoto = (id: string) => {
    setImages((prev) =>
      prev.map((img) => ({
        ...img,
        isPrimary: img.id === id,
      }))
    );
  };

  const movePhoto = (index: number, direction: "left" | "right") => {
    setImages((prev) => {
      const targetIndex = direction === "left" ? index - 1 : index + 1;
      if (targetIndex < 0 || targetIndex >= prev.length) return prev;
      const copy = [...prev];
      const [moved] = copy.splice(index, 1);
      copy.splice(targetIndex, 0, moved);
      return copy;
    });
  };

  // Step Validation before Next
  const validateAndProceed = () => {
    setErrorMsg(null);

    if (currentStep === 2) {
      if (images.length === 0) {
        setErrorMsg("Please upload at least one photograph of your creation.");
        return;
      }
    }

    if (currentStep === 3) {
      if (name.trim().length < 3) {
        setErrorMsg("Please give your creation a clear title (at least 3 letters).");
        return;
      }
      if (!price || isNaN(Number(price)) || Number(price) <= 0) {
        setErrorMsg("Please enter a valid price in INR (e.g. 1200).");
        return;
      }
      if (description.trim().length < 10) {
        setErrorMsg("Please write a short description (at least 10 letters).");
        return;
      }
    }

    setCurrentStep((prev) => Math.min(prev + 1, 5));
  };

  // Submit Handler
  const handleFinalSubmit = async (publishNow: boolean) => {
    setErrorMsg(null);
    setIsSubmitting(true);

    try {
      // Parse variants if any
      const variantsList = colorVariants
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
        .map((val) => ({
          name: "Color",
          variant_value: val,
          price_adjustment: 0,
          is_available: true,
        }));

      const res = await createProduct({
        name: name.trim(),
        description: description.trim(),
        price: Number(price),
        original_price: originalPrice ? Number(originalPrice) : null,
        category_id: categoryId || null,
        department,
        creator_label:
          creationType === "crochet"
            ? "Crochet Collection"
            : creationType === "pipecleaner"
            ? "Pipe Cleaner Crafts"
            : creationType === "art"
            ? "Art Studio & Lippan"
            : "Handmade by Do Rang Studio",
        availability,
        stock_quantity: stockQuantity ? Number(stockQuantity) : null,
        is_made_to_order: availability === "made_to_order",
        estimated_production_days: Number(productionDays) || 5,
        materials: materials.trim() || null,
        dimensions: dimensions.trim() || null,
        care_instructions: careInstructions.trim() || null,
        customization_available: true,
        is_featured: isFeatured,
        is_bestseller: isBestseller,
        is_published: publishNow,
        images: images.map((img) => ({
          image_url: img.url,
          alt_text: name,
          is_primary: img.isPrimary,
        })),
        variants: variantsList,
      });

      if (!res.success) {
        setErrorMsg(res.error || "Failed to save creation. Please check the fields.");
        setIsSubmitting(false);
        return;
      }

      // Success: redirect to products dashboard
      router.push("/admin/products");
      router.refresh();
    } catch (err) {
      console.error(err);
      setErrorMsg("An unexpected error occurred. Please try again.");
      setIsSubmitting(false);
    }
  };

  const selectedCategoryName =
    departmentCategories.find((c) => c.id === categoryId)?.name || "Uncategorized";

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Friendly Wizard Step Indicator */}
      <div className="bg-white rounded-3xl border border-brand-sand p-4 sm:p-5 shadow-soft">
        <div className="flex items-center justify-between text-xs font-semibold text-brand-muted mb-3 px-1">
          <span>Step {currentStep} of 5</span>
          <span className="text-brand-brown">
            {currentStep === 1 && "What are you adding?"}
            {currentStep === 2 && "Photographs"}
            {currentStep === 3 && "Creation Details"}
            {currentStep === 4 && "Availability & Stock"}
            {currentStep === 5 && "Preview & Publish"}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-brand-sand/50 h-2 rounded-full overflow-hidden">
          <div
            className="h-full bg-brand-terracotta transition-all duration-300 rounded-full"
            style={{ width: `${(currentStep / 5) * 100}%` }}
          />
        </div>
      </div>

      {/* Global Error Banner */}
      {errorMsg && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2 animate-fadeIn">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* STEP 1: What are you adding? */}
      {currentStep === 1 && (
        <div className="bg-white rounded-3xl border border-brand-sand p-6 sm:p-8 shadow-soft space-y-6 animate-fadeIn">
          <div>
            <h2 className="font-serif text-2xl font-bold text-brand-brown">
              What are you creating today?
            </h2>
            <p className="text-xs sm:text-sm text-brand-muted mt-1">
              Select the creative craft so we can prepare the right details for you.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <button
              type="button"
              onClick={() => setCreationType("crochet")}
              className={`p-5 rounded-2xl text-left border-2 transition-all flex flex-col justify-between ${
                creationType === "crochet"
                  ? "border-crochet-primary bg-crochet-light/50 shadow-sm"
                  : "border-brand-sand hover:border-crochet-primary/40 bg-white"
              }`}
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-crochet-light flex items-center justify-center text-crochet-primary mb-3">
                  <Flower2 className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-base font-bold text-brand-brown">
                  Crochet Creation
                </h3>
                <p className="text-xs text-brand-muted mt-1 leading-relaxed">
                  Everlasting yarn bouquets, daisy pouches, bags, jewelry, keychains, hair accessories.
                </p>
              </div>
              <span className="text-[11px] font-semibold text-crochet-primary mt-3">
                Crochet Corner →
              </span>
            </button>

            <button
              type="button"
              onClick={() => setCreationType("pipecleaner")}
              className={`p-5 rounded-2xl text-left border-2 transition-all flex flex-col justify-between ${
                creationType === "pipecleaner"
                  ? "border-[#D99A45] bg-[#FDF8EE] shadow-sm"
                  : "border-brand-sand hover:border-[#D99A45]/40 bg-white"
              }`}
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-[#FDF8EE] flex items-center justify-center text-[#B3741E] mb-3">
                  <Sparkles className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-base font-bold text-brand-brown">
                  Pipe Cleaner Craft & Bouquet
                </h3>
                <p className="text-xs text-brand-muted mt-1 leading-relaxed">
                  Fuzzy tulip bouquets, everlasting desk pots, sunflower stems, plush charms.
                </p>
              </div>
              <span className="text-[11px] font-semibold text-[#B3741E] mt-3">
                Pipe Cleaner Crafts →
              </span>
            </button>

            <button
              type="button"
              onClick={() => setCreationType("art")}
              className={`p-5 rounded-2xl text-left border-2 transition-all flex flex-col justify-between ${
                creationType === "art"
                  ? "border-art-primary bg-art-light/50 shadow-sm"
                  : "border-brand-sand hover:border-art-primary/40 bg-white"
              }`}
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-art-light flex items-center justify-center text-art-primary mb-3">
                  <Palette className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-base font-bold text-brand-brown">
                  Artwork, Portraits & Lippan
                </h3>
                <p className="text-xs text-brand-muted mt-1 leading-relaxed">
                  Charcoal & pencil portraits, sketches, traditional Lippan mud-and-mirror relief murals.
                </p>
              </div>
              <span className="text-[11px] font-semibold text-art-primary mt-3">
                Art Studio & Lippan →
              </span>
            </button>

            <button
              type="button"
              onClick={() => setCreationType("other")}
              className={`p-5 rounded-2xl text-left border-2 transition-all flex flex-col justify-between ${
                creationType === "other"
                  ? "border-brand-terracotta bg-brand-cream shadow-sm"
                  : "border-brand-sand hover:border-brand-terracotta/40 bg-white"
              }`}
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-brand-creamDark flex items-center justify-center text-brand-terracotta mb-3">
                  <Layers className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-base font-bold text-brand-brown">
                  Other Handmade Craft
                </h3>
                <p className="text-xs text-brand-muted mt-1 leading-relaxed">
                  Unique creative pieces, bespoke studio gifts, custom bespoke sets.
                </p>
              </div>
              <span className="text-[11px] font-semibold text-brand-terracotta mt-3">
                Studio Special →
              </span>
            </button>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={() => setCurrentStep(2)}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-brand-terracotta text-white text-sm font-semibold hover:bg-brand-terracottaDark transition-all shadow-sm"
            >
              <span>Continue to Photographs</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: Add photographs */}
      {currentStep === 2 && (
        <div className="bg-white rounded-3xl border border-brand-sand p-6 sm:p-8 shadow-soft space-y-6 animate-fadeIn">
          <div>
            <h2 className="font-serif text-2xl font-bold text-brand-brown">
              Add Photographs
            </h2>
            <p className="text-xs sm:text-sm text-brand-muted mt-1">
              Select clear, natural-light photos from your phone gallery or camera. We automatically optimize them for fast loading.
            </p>
          </div>

          {/* Upload Button Area */}
          <div className="rounded-3xl border-2 border-dashed border-brand-sand hover:border-brand-terracotta transition-colors p-8 text-center bg-brand-cream/30 relative cursor-pointer">
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handlePhotoSelect}
              className="absolute inset-0 opacity-0 cursor-pointer"
            />
            {isCompressing ? (
              <div className="flex flex-col items-center justify-center py-2">
                <Loader2 className="w-8 h-8 text-brand-terracotta animate-spin mb-2" />
                <p className="text-xs font-semibold text-brand-brown">
                  Optimizing photos for your website...
                </p>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-white shadow-soft flex items-center justify-center mb-3 text-brand-terracotta">
                  <Camera className="w-6 h-6" />
                </div>
                <p className="text-sm font-semibold text-brand-brown">
                  Tap to take photos or choose from phone gallery
                </p>
                <p className="text-xs text-brand-muted mt-1">
                  You can upload multiple angles. The first photo will be your cover image.
                </p>
              </div>
            )}
          </div>

          {/* Photos Grid & Management */}
          {images.length > 0 && (
            <div className="space-y-3">
              <span className="text-xs font-semibold text-brand-muted uppercase tracking-wider block">
                Uploaded Photos ({images.length}) • Tap star to choose cover
              </span>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {images.map((img, idx) => (
                  <div
                    key={img.id}
                    className={`relative rounded-2xl overflow-hidden border-2 aspect-square group bg-brand-creamDark ${
                      img.isPrimary
                        ? "border-brand-terracotta ring-2 ring-brand-terracotta/20"
                        : "border-brand-sand"
                    }`}
                  >
                    <img
                      src={img.url}
                      alt="Creation angle"
                      className="w-full h-full object-cover"
                    />

                    {/* Primary Badge */}
                    {img.isPrimary && (
                      <span className="absolute top-2 left-2 bg-brand-terracotta text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs flex items-center gap-1">
                        <Star className="w-3 h-3 fill-white" />
                        Cover
                      </span>
                    )}

                    {/* Controls Overlay */}
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-2 flex items-center justify-between text-white">
                      {!img.isPrimary ? (
                        <button
                          type="button"
                          onClick={() => setPrimaryPhoto(img.id)}
                          className="text-[11px] font-medium hover:text-brand-yellow flex items-center gap-1"
                          title="Set as main cover"
                        >
                          <Star className="w-3.5 h-3.5" />
                          <span>Make Cover</span>
                        </button>
                      ) : (
                        <span className="text-[11px] text-brand-yellow font-medium">Main</span>
                      )}

                      <div className="flex items-center gap-1">
                        {idx > 0 && (
                          <button
                            type="button"
                            onClick={() => movePhoto(idx, "left")}
                            className="p-1 rounded bg-black/40 hover:bg-black/60 text-xs"
                            title="Move left"
                          >
                            ←
                          </button>
                        )}
                        {idx < images.length - 1 && (
                          <button
                            type="button"
                            onClick={() => movePhoto(idx, "right")}
                            className="p-1 rounded bg-black/40 hover:bg-black/60 text-xs"
                            title="Move right"
                          >
                            →
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => removePhoto(img.id)}
                          className="p-1 rounded bg-rose-700/80 hover:bg-rose-700 text-white"
                          title="Remove photo"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="pt-4 flex items-center justify-between border-t border-brand-sand">
            <button
              type="button"
              onClick={() => setCurrentStep(1)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-brand-muted hover:text-brand-brown"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>

            <button
              type="button"
              onClick={validateAndProceed}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-brand-terracotta text-white text-sm font-semibold hover:bg-brand-terracottaDark transition-all shadow-sm"
            >
              <span>Continue to Details</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: Tell us about it */}
      {currentStep === 3 && (
        <div className="bg-white rounded-3xl border border-brand-sand p-6 sm:p-8 shadow-soft space-y-5 animate-fadeIn">
          <div>
            <h2 className="font-serif text-2xl font-bold text-brand-brown">
              Tell us about this creation
            </h2>
            <p className="text-xs sm:text-sm text-brand-muted mt-1">
              Provide a name, price, and friendly description that customers will read.
            </p>
          </div>

          {/* Name & Category */}
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-brand-brown uppercase tracking-wider mb-1.5">
                Creation Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={
                  department === "crochet"
                    ? "e.g. Everlasting Sunflower & Lavender Bouquet"
                    : "e.g. Devotional Shrinathji Pichwai Artwork"
                }
                className="w-full px-4 py-3 rounded-xl border border-brand-sand text-sm focus:outline-none focus:ring-2 focus:ring-brand-terracotta"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-brand-brown uppercase tracking-wider mb-1.5">
                  Category
                </label>
                <select
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-brand-sand text-sm focus:outline-none focus:ring-2 focus:ring-brand-terracotta bg-white"
                >
                  <option value="">Select a category</option>
                  {departmentCategories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.parent_id ? `  ↳ ${c.name}` : c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-brand-brown uppercase tracking-wider mb-1.5">
                  Price in INR (₹) *
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-3.5 text-brand-muted text-sm font-semibold">
                    ₹
                  </span>
                  <input
                    type="number"
                    required
                    min={0}
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="1250"
                    className="w-full pl-8 pr-4 py-3 rounded-xl border border-brand-sand text-sm focus:outline-none focus:ring-2 focus:ring-brand-terracotta"
                  />
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-semibold text-brand-brown uppercase tracking-wider mb-1.5">
                Description & Story *
              </label>
              <textarea
                rows={4}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={
                  creationType === "crochet"
                    ? "Describe the crochet flowers included, how it's wrapped, and why it makes a timeless gift..."
                    : creationType === "pipecleaner"
                    ? "Describe the fuzzy pipe cleaner bouquet arrangement, tulip colors, desk pot size, or charms..."
                    : "Describe the artistic technique, medium used (charcoal, pencil, Lippan mud-mirror relief), and emotion..."
                }
                className="w-full px-4 py-3 rounded-xl border border-brand-sand text-sm focus:outline-none focus:ring-2 focus:ring-brand-terracotta"
              />
            </div>

            {/* Department Adaptive Craft Details */}
            <div className="p-4 rounded-2xl bg-brand-cream/40 border border-brand-sand space-y-3">
              <span className="text-xs font-bold text-brand-brown block">
                Craft Details (Optional)
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-brand-muted mb-1">
                    {creationType === "crochet"
                      ? "Yarn & Materials"
                      : creationType === "pipecleaner"
                      ? "Pipe Cleaner & Craft Materials"
                      : "Art Medium, Paper & Mirrors"}
                  </label>
                  <input
                    type="text"
                    value={materials}
                    onChange={(e) => setMaterials(e.target.value)}
                    placeholder={
                      creationType === "crochet"
                        ? "e.g. Combed milk cotton yarn, floral wire"
                        : creationType === "pipecleaner"
                        ? "e.g. Velvet chenille pipe cleaners, wooden floral stems"
                        : "e.g. Vine charcoal, Fabriano 300gsm paper, or Lippan clay & mirrors"
                    }
                    className="w-full px-3 py-2 rounded-lg border border-brand-sand text-xs bg-white focus:outline-none focus:ring-1 focus:ring-brand-terracotta"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-brand-muted mb-1">
                    Dimensions / Size
                  </label>
                  <input
                    type="text"
                    value={dimensions}
                    onChange={(e) => setDimensions(e.target.value)}
                    placeholder={
                      department === "crochet"
                        ? "e.g. 14 in height, 8 in width"
                        : "e.g. A4 (21 x 29.7 cm)"
                    }
                    className="w-full px-3 py-2 rounded-lg border border-brand-sand text-xs bg-white focus:outline-none focus:ring-1 focus:ring-brand-terracotta"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-brand-muted mb-1">
                  Color Options (Comma separated)
                </label>
                <input
                  type="text"
                  value={colorVariants}
                  onChange={(e) => setColorVariants(e.target.value)}
                  placeholder="e.g. Pastel Pink, Butter Yellow, Warm Cream"
                  className="w-full px-3 py-2 rounded-lg border border-brand-sand text-xs bg-white focus:outline-none focus:ring-1 focus:ring-brand-terracotta"
                />
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="pt-4 flex items-center justify-between border-t border-brand-sand">
            <button
              type="button"
              onClick={() => setCurrentStep(2)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-brand-muted hover:text-brand-brown"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>

            <button
              type="button"
              onClick={validateAndProceed}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-brand-terracotta text-white text-sm font-semibold hover:bg-brand-terracottaDark transition-all shadow-sm"
            >
              <span>Continue to Availability</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: Availability */}
      {currentStep === 4 && (
        <div className="bg-white rounded-3xl border border-brand-sand p-6 sm:p-8 shadow-soft space-y-6 animate-fadeIn">
          <div>
            <h2 className="font-serif text-2xl font-bold text-brand-brown">
              Availability & Orders
            </h2>
            <p className="text-xs sm:text-sm text-brand-muted mt-1">
              Choose how you will fulfill this item for customers.
            </p>
          </div>

          {/* Availability Options */}
          <div className="space-y-2.5">
            {[
              {
                id: "made_to_order",
                title: "Made to Order (Recommended)",
                desc: "You handcraft each piece after the customer confirms their WhatsApp order.",
              },
              {
                id: "ready_to_ship",
                title: "Ready to Ship",
                desc: "Already completed in the studio and ready to box immediately.",
              },
              {
                id: "one_of_a_kind",
                title: "One of a Kind",
                desc: "An exclusive, singular creation. Only 1 available.",
              },
              {
                id: "commission_only",
                title: "Commission Only",
                desc: "Shows as an inquiry showcase. Customers click to discuss custom size/palette.",
              },
              {
                id: "sold_out",
                title: "Sold Out",
                desc: "Showcase on website but cannot be added to cart currently.",
              },
            ].map((opt) => (
              <label
                key={opt.id}
                onClick={() => setAvailability(opt.id as ProductAvailability)}
                className={`flex items-start gap-3 p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                  availability === opt.id
                    ? "border-brand-terracotta bg-brand-cream"
                    : "border-brand-sand bg-white hover:border-brand-sand/80"
                }`}
              >
                <input
                  type="radio"
                  name="availability"
                  checked={availability === opt.id}
                  onChange={() => {}}
                  className="mt-1 text-brand-terracotta focus:ring-brand-terracotta"
                />
                <div>
                  <span className="font-serif text-sm font-bold text-brand-brown block">
                    {opt.title}
                  </span>
                  <span className="text-xs text-brand-muted mt-0.5 block">
                    {opt.desc}
                  </span>
                </div>
              </label>
            ))}
          </div>

          {/* Production timeline & Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div>
              <label className="block text-xs font-semibold text-brand-brown uppercase tracking-wider mb-1.5">
                Estimated Production Days
              </label>
              <input
                type="number"
                min={1}
                value={productionDays}
                onChange={(e) => setProductionDays(e.target.value)}
                placeholder="5"
                className="w-full px-4 py-3 rounded-xl border border-brand-sand text-sm focus:outline-none focus:ring-2 focus:ring-brand-terracotta"
              />
            </div>

            <div className="space-y-2 pt-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isFeatured}
                  onChange={(e) => setIsFeatured(e.target.checked)}
                  className="rounded text-brand-terracotta focus:ring-brand-terracotta"
                />
                <span className="text-xs font-semibold text-brand-brown">
                  Feature on Homepage
                </span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isBestseller}
                  onChange={(e) => setIsBestseller(e.target.checked)}
                  className="rounded text-brand-terracotta focus:ring-brand-terracotta"
                />
                <span className="text-xs font-semibold text-brand-brown">
                  Mark as Studio Bestseller
                </span>
              </label>
            </div>
          </div>

          {/* Navigation */}
          <div className="pt-4 flex items-center justify-between border-t border-brand-sand">
            <button
              type="button"
              onClick={() => setCurrentStep(3)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-brand-muted hover:text-brand-brown"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>

            <button
              type="button"
              onClick={validateAndProceed}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-brand-terracotta text-white text-sm font-semibold hover:bg-brand-terracottaDark transition-all shadow-sm"
            >
              <span>Preview Creation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 5: Preview & Publish */}
      {currentStep === 5 && (
        <div className="bg-white rounded-3xl border border-brand-sand p-6 sm:p-8 shadow-soft space-y-6 animate-fadeIn">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full inline-block mb-2">
              Step 5 • Ready to go live!
            </span>
            <h2 className="font-serif text-2xl font-bold text-brand-brown">
              Preview Your Creation
            </h2>
            <p className="text-xs sm:text-sm text-brand-muted mt-1">
              Here is how your creation will appear to customers on your website.
            </p>
          </div>

          {/* Live Product Card Mockup */}
          <div className="max-w-sm mx-auto rounded-3xl overflow-hidden border border-brand-sand bg-white shadow-soft">
            <div className="relative aspect-square bg-brand-creamDark overflow-hidden">
              {images.find((i) => i.isPrimary)?.url ? (
                <img
                  src={images.find((i) => i.isPrimary)!.url}
                  alt={name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-brand-muted">
                  <Package className="w-12 h-12 opacity-40" />
                </div>
              )}

              {/* Department Badge */}
              <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs text-[10px] font-bold px-2.5 py-1 rounded-full text-brand-brown shadow-xs uppercase tracking-wider inline-flex items-center gap-1">
                {creationType === "crochet" ? (
                  <>
                    <Flower2 className="w-3 h-3 text-crochet-primary" />
                    <span>Crochet</span>
                  </>
                ) : creationType === "pipecleaner" ? (
                  <>
                    <Sparkles className="w-3 h-3 text-[#B3741E]" />
                    <span>Pipe Cleaner</span>
                  </>
                ) : creationType === "art" ? (
                  <>
                    <Palette className="w-3 h-3 text-art-primary" />
                    <span>Art & Lippan</span>
                  </>
                ) : (
                  <>
                    <Layers className="w-3 h-3 text-brand-terracotta" />
                    <span>Studio Special</span>
                  </>
                )}
              </span>

              {isBestseller && (
                <span className="absolute top-3 right-3 bg-brand-yellow text-brand-brown text-[10px] font-bold px-2.5 py-1 rounded-full shadow-xs">
                  Bestseller
                </span>
              )}
            </div>

            <div className="p-5 space-y-3">
              <span className="text-[11px] text-brand-muted block">
                {selectedCategoryName}
              </span>

              <h3 className="font-serif text-lg font-bold text-brand-brown leading-tight">
                {name || "Untitled Creation"}
              </h3>

              <p className="text-xs text-brand-muted line-clamp-2 leading-relaxed">
                {description || "No description provided."}
              </p>

              <div className="pt-2 flex items-center justify-between border-t border-brand-sand">
                <span className="font-serif text-lg font-bold text-brand-terracotta">
                  {formatCurrency(Number(price) || 0)}
                </span>
                <span className="text-[11px] font-medium text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full capitalize">
                  {availability.replace(/_/g, " ")}
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-brand-sand">
            <button
              type="button"
              disabled={isSubmitting}
              onClick={() => setCurrentStep(4)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-brand-muted hover:text-brand-brown order-2 sm:order-1"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Edit</span>
            </button>

            <div className="flex items-center gap-3 w-full sm:w-auto order-1 sm:order-2">
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => handleFinalSubmit(false)}
                className="flex-1 sm:flex-initial px-5 py-3 rounded-full border border-brand-border text-xs font-semibold text-brand-brown hover:bg-brand-cream transition-colors disabled:opacity-50"
              >
                Save as Draft
              </button>

              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => handleFinalSubmit(true)}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-emerald-700 text-white text-xs font-bold hover:bg-emerald-800 transition-all shadow-md disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Publishing...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Publish Now</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
