"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  updateProduct,
  deleteProduct,
  type AdminProduct,
} from "@/features/products/admin-actions";
import { compressImageFile } from "@/features/admin/image-compression";
import { DepartmentType, ProductAvailability } from "@/types";
import {
  Camera,
  X,
  Star,
  Loader2,
  Trash2,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  ExternalLink,
} from "lucide-react";
import Link from "next/link";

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
}

export function ProductEditForm({
  product,
  categories,
}: {
  product: AdminProduct;
  categories: CategoryOption[];
}) {
  const router = useRouter();

  // Basic Details
  const [name, setName] = useState(product.name);
  const [description, setDescription] = useState(product.description || "");
  const [price, setPrice] = useState(product.price.toString());
  const [department, setDepartment] = useState<DepartmentType>(product.department);
  const [categoryId, setCategoryId] = useState(product.category_id || "");
  const [availability, setAvailability] = useState<ProductAvailability>(product.availability);
  const [materials, setMaterials] = useState(product.materials || "");
  const [dimensions, setDimensions] = useState(product.dimensions || "");
  const [careInstructions, setCareInstructions] = useState(product.care_instructions || "");
  const [productionDays, setProductionDays] = useState(
    product.estimated_production_days?.toString() || "5"
  );
  const [isFeatured, setIsFeatured] = useState(product.is_featured);
  const [isBestseller, setIsBestseller] = useState(product.is_bestseller);
  const [isPublished, setIsPublished] = useState(product.is_published);

  // Existing Variants
  const [colorVariants, setColorVariants] = useState(
    product.product_variants?.map((v) => v.variant_value).join(", ") || ""
  );

  // Images
  const [images, setImages] = useState<ImageItem[]>(
    product.product_images?.map((img) => ({
      id: img.id,
      url: img.image_url,
      isPrimary: img.is_primary,
    })) || []
  );

  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Photo handlers
  const handlePhotoSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const files = Array.from(e.target.files);

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      let blob: Blob = file;
      try {
        blob = await compressImageFile(file);
      } catch (err) {
        console.warn(err);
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
          url: dataUrl,
          isPrimary: prev.length === 0,
        },
      ]);
    }
  };

  const removePhoto = (id: string) => {
    setImages((prev) => {
      const next = prev.filter((img) => img.id !== id);
      if (next.length > 0 && !next.some((img) => img.isPrimary)) {
        next[0].isPrimary = true;
      }
      return next;
    });
  };

  const setPrimary = (id: string) => {
    setImages((prev) =>
      prev.map((img) => ({
        ...img,
        isPrimary: img.id === id,
      }))
    );
  };

  // Submit Handler
  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (name.trim().length < 3) {
      setErrorMsg("Please provide a valid name (at least 3 characters).");
      return;
    }
    if (!price || isNaN(Number(price))) {
      setErrorMsg("Please provide a valid price in INR.");
      return;
    }
    if (images.length === 0) {
      setErrorMsg("Please keep at least one photograph of the creation.");
      return;
    }

    setIsSaving(true);

    try {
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

      const res = await updateProduct(product.id, {
        name: name.trim(),
        description: description.trim(),
        price: Number(price),
        department,
        category_id: categoryId || null,
        availability,
        materials: materials.trim() || null,
        dimensions: dimensions.trim() || null,
        care_instructions: careInstructions.trim() || null,
        estimated_production_days: Number(productionDays) || 5,
        is_featured: isFeatured,
        is_bestseller: isBestseller,
        is_published: isPublished,
        images: images.map((img) => ({
          image_url: img.url,
          is_primary: img.isPrimary,
        })),
        variants: variantsList,
      });

      if (!res.success) {
        setErrorMsg(res.error || "Failed to update product.");
      } else {
        setSuccessMsg("Changes saved successfully!");
        router.refresh();
      }
    } catch (err) {
      console.error(err);
      setErrorMsg("An error occurred while saving.");
    } finally {
      setIsSaving(false);
    }
  };

  // Delete Handler
  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      const res = await deleteProduct(product.id);
      if (res.success) {
        router.push("/admin/products");
        router.refresh();
      } else {
        setErrorMsg(res.error || "Failed to delete.");
        setIsDeleting(false);
        setShowDeleteConfirm(false);
      }
    } catch (err) {
      console.error(err);
      setErrorMsg("An error occurred while deleting.");
      setIsDeleting(false);
      setShowDeleteConfirm(false);
    }
  };

  const filteredCategories = categories.filter(
    (c) => c.department === department || c.department === "other"
  );

  return (
    <form onSubmit={handleSave} className="max-w-2xl mx-auto space-y-6">
      {/* Top Bar with Storefront link */}
      <div className="flex items-center justify-between">
        <Link
          href="/admin/products"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-muted hover:text-brand-brown"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Creations</span>
        </Link>

        <Link
          href={`/shop/${product.slug}`}
          target="_blank"
          className="inline-flex items-center gap-1 text-xs font-semibold text-brand-terracotta hover:underline"
        >
          <span>View on Website</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Status Messages */}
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

      {/* Main Card */}
      <div className="bg-white rounded-3xl border border-brand-sand p-6 sm:p-8 shadow-soft space-y-6">
        <div>
          <h2 className="font-serif text-2xl font-bold text-brand-brown">
            Edit Creation Details
          </h2>
          <p className="text-xs text-brand-muted mt-1">
            Update pricing, photos, availability, and description.
          </p>
        </div>

        {/* Photos Manager */}
        <div>
          <label className="block text-xs font-semibold text-brand-brown uppercase tracking-wider mb-2">
            Photographs ({images.length})
          </label>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-3">
            {images.map((img) => (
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
                  alt="Product view"
                  className="w-full h-full object-cover"
                />

                {img.isPrimary && (
                  <span className="absolute top-2 left-2 bg-brand-terracotta text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs flex items-center gap-1">
                    <Star className="w-3 h-3 fill-white" />
                    Cover
                  </span>
                )}

                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-2 flex items-center justify-between text-white">
                  {!img.isPrimary ? (
                    <button
                      type="button"
                      onClick={() => setPrimary(img.id)}
                      className="text-[11px] font-medium hover:text-brand-yellow"
                    >
                      Make Cover
                    </button>
                  ) : (
                    <span className="text-[11px] text-brand-yellow font-medium">Main</span>
                  )}

                  <button
                    type="button"
                    onClick={() => removePhoto(img.id)}
                    className="p-1 rounded bg-rose-700/80 hover:bg-rose-700 text-white"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}

            {/* Add Photo Tile */}
            <label className="rounded-2xl border-2 border-dashed border-brand-sand hover:border-brand-terracotta transition-colors flex flex-col items-center justify-center p-4 text-center cursor-pointer aspect-square bg-brand-cream/30">
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handlePhotoSelect}
                className="hidden"
              />
              <Camera className="w-6 h-6 text-brand-terracotta mb-1" />
              <span className="text-xs font-semibold text-brand-brown">Add Photo</span>
            </label>
          </div>
        </div>

        {/* Basic Info */}
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-brand-brown uppercase tracking-wider mb-1.5">
              Title *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-brand-sand text-sm focus:outline-none focus:ring-2 focus:ring-brand-terracotta"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-brand-brown uppercase tracking-wider mb-1.5">
                Department
              </label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value as DepartmentType)}
                className="w-full px-4 py-3 rounded-xl border border-brand-sand text-sm bg-white"
              >
                <option value="crochet">Crochet Creations</option>
                <option value="pipecleaner">Pipe Cleaner Crafts</option>
                <option value="art">Art Studio & Lippan Art</option>
                <option value="other">Other Studio Creations</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-brand-brown uppercase tracking-wider mb-1.5">
                Category
              </label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-brand-sand text-sm bg-white"
              >
                <option value="">None / General</option>
                {filteredCategories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.parent_id ? `  ↳ ${c.name}` : c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-brand-brown uppercase tracking-wider mb-1.5">
                Price (₹) *
              </label>
              <input
                type="number"
                required
                min={0}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-brand-sand text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-brand-brown uppercase tracking-wider mb-1.5">
              Description *
            </label>
            <textarea
              rows={4}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-brand-sand text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-brand-brown uppercase tracking-wider mb-1.5">
                Materials / Medium
              </label>
              <input
                type="text"
                value={materials}
                onChange={(e) => setMaterials(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-brand-sand text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-brand-brown uppercase tracking-wider mb-1.5">
                Dimensions
              </label>
              <input
                type="text"
                value={dimensions}
                onChange={(e) => setDimensions(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-brand-sand text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-brand-brown uppercase tracking-wider mb-1.5">
              Color Choices (Comma separated)
            </label>
            <input
              type="text"
              value={colorVariants}
              onChange={(e) => setColorVariants(e.target.value)}
              placeholder="e.g. Blush Pink, Olive Green, Butter Yellow"
              className="w-full px-4 py-3 rounded-xl border border-brand-sand text-sm"
            />
          </div>

          {/* Availability */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div>
              <label className="block text-xs font-semibold text-brand-brown uppercase tracking-wider mb-1.5">
                Availability Status
              </label>
              <select
                value={availability}
                onChange={(e) => setAvailability(e.target.value as ProductAvailability)}
                className="w-full px-4 py-3 rounded-xl border border-brand-sand text-sm bg-white"
              >
                <option value="made_to_order">Made to Order</option>
                <option value="ready_to_ship">Ready to Ship</option>
                <option value="one_of_a_kind">One of a Kind</option>
                <option value="commission_only">Commission Only</option>
                <option value="sold_out">Sold Out</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-brand-brown uppercase tracking-wider mb-1.5">
                Production Days
              </label>
              <input
                type="number"
                min={1}
                value={productionDays}
                onChange={(e) => setProductionDays(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-brand-sand text-sm"
              />
            </div>
          </div>

          {/* Flags */}
          <div className="flex flex-wrap items-center gap-6 pt-3">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isPublished}
                onChange={(e) => setIsPublished(e.target.checked)}
                className="rounded text-brand-terracotta focus:ring-brand-terracotta"
              />
              <span className="text-xs font-semibold text-brand-brown">
                Published on Website
              </span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
                className="rounded text-brand-terracotta focus:ring-brand-terracotta"
              />
              <span className="text-xs font-semibold text-brand-brown">
                Featured Creation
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
                Bestseller
              </span>
            </label>
          </div>
        </div>

        {/* Action Controls */}
        <div className="pt-6 border-t border-brand-sand flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setShowDeleteConfirm(true)}
            className="text-xs text-rose-700 hover:text-rose-900 font-semibold flex items-center gap-1.5 order-2 sm:order-1"
          >
            <Trash2 className="w-4 h-4" />
            <span>Delete Creation</span>
          </button>

          <button
            type="submit"
            disabled={isSaving}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-brand-terracotta text-white text-xs font-bold hover:bg-brand-terracottaDark transition-all shadow-md disabled:opacity-50 order-1 sm:order-2"
          >
            {isSaving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Saving Changes...</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>Save Changes</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-brand-sand p-6 max-w-sm w-full space-y-4 shadow-xl animate-fadeIn">
            <div className="w-12 h-12 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>

            <div className="text-center">
              <h3 className="font-serif text-lg font-bold text-brand-brown">
                Delete &ldquo;{product.name}&rdquo;?
              </h3>
              <p className="text-xs text-brand-muted mt-1 leading-relaxed">
                Are you sure you want to delete this creation? If it has existing customer order history, it will be safely hidden and marked as archived.
              </p>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                disabled={isDeleting}
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 px-4 py-2.5 rounded-full border border-brand-border text-xs font-semibold text-brand-brown hover:bg-brand-cream"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={isDeleting}
                onClick={handleDelete}
                className="flex-1 px-4 py-2.5 rounded-full bg-rose-700 text-white text-xs font-bold hover:bg-rose-800 disabled:opacity-50"
              >
                {isDeleting ? "Deleting..." : "Yes, Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </form>
  );
}
