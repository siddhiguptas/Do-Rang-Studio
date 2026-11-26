"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  createCategory,
  updateCategory,
  deleteCategory,
  toggleCategoryActive,
  type AdminCategory,
} from "@/features/categories/admin-actions";
import { DepartmentType } from "@/types";
import {
  FolderPlus,
  Edit2,
  Trash2,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  X,
  Layers,
  Sparkles,
  ArrowUpDown,
  Flower2,
  Palette,
} from "lucide-react";

export function CategoryManager({
  initialCategories,
}: {
  initialCategories: AdminCategory[];
}) {
  const router = useRouter();

  const [categories, setCategories] = useState(initialCategories);
  const [selectedDept, setSelectedDept] = useState<"all" | "crochet" | "pipecleaner" | "art">("all");

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<AdminCategory | null>(null);

  // Form Fields
  const [name, setName] = useState("");
  const [department, setDepartment] = useState<DepartmentType>("crochet");
  const [description, setDescription] = useState("");
  const [sortOrder, setSortOrder] = useState("0");
  const [isActive, setIsActive] = useState(true);

  // Delete Confirm
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const openAddModal = (dept: DepartmentType = "crochet") => {
    setEditingCategory(null);
    setName("");
    setDepartment(dept);
    setDescription("");
    setSortOrder("0");
    setIsActive(true);
    setErrorMsg(null);
    setIsModalOpen(true);
  };

  const openEditModal = (cat: AdminCategory) => {
    setEditingCategory(cat);
    setName(cat.name);
    setDepartment(cat.department);
    setDescription(cat.description || "");
    setSortOrder(cat.sort_order.toString());
    setIsActive(cat.is_active);
    setErrorMsg(null);
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setErrorMsg("Please enter a category name (at least 2 letters).");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      if (editingCategory) {
        const res = await updateCategory(editingCategory.id, {
          name: name.trim(),
          department,
          description: description.trim() || null,
          sort_order: Number(sortOrder) || 0,
          is_active: isActive,
        });
        if (!res.success) {
          setErrorMsg(res.error || "Failed to update category.");
          setIsSubmitting(false);
          return;
        }
      } else {
        const res = await createCategory({
          name: name.trim(),
          department,
          description: description.trim() || null,
          sort_order: Number(sortOrder) || 0,
          is_active: isActive,
        });
        if (!res.success) {
          setErrorMsg(res.error || "Failed to create category.");
          setIsSubmitting(false);
          return;
        }
      }

      setIsModalOpen(false);
      router.refresh();
    } catch (err) {
      console.error(err);
      setErrorMsg("An unexpected error occurred.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    setIsSubmitting(true);
    try {
      const res = await deleteCategory(id);
      if (res.success) {
        setCategories((prev) => prev.filter((c) => c.id !== id));
        setDeletingId(null);
        router.refresh();
      } else {
        alert(res.error || "Failed to delete category.");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to delete category.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleToggleActive = async (cat: AdminCategory) => {
    const nextState = !cat.is_active;
    try {
      setCategories((prev) =>
        prev.map((c) => (c.id === cat.id ? { ...c, is_active: nextState } : c))
      );
      await toggleCategoryActive(cat.id, nextState);
    } catch (err) {
      console.error(err);
      router.refresh();
    }
  };

  const filteredCategories =
    selectedDept === "all"
      ? categories
      : categories.filter((c) => c.department === selectedDept);

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-brown">
            Categories & Departments
          </h2>
          <p className="text-xs sm:text-sm text-brand-muted mt-0.5">
            Organize creations into friendly sections for customers to browse.
          </p>
        </div>

        <button
          type="button"
          onClick={() => openAddModal()}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-terracotta text-white text-xs font-bold hover:bg-brand-terracottaDark transition-all shadow-sm"
        >
          <FolderPlus className="w-4 h-4" />
          <span>Add New Category</span>
        </button>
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
          All ({categories.length})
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
          <span>Crochet ({categories.filter((c) => c.department === "crochet").length})</span>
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
          <span>Pipe Cleaner ({categories.filter((c) => c.department === "pipecleaner").length})</span>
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
          <span>Art Studio ({categories.filter((c) => c.department === "art").length})</span>
        </button>
      </div>

      {/* Categories Cards List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredCategories.map((cat) => (
          <div
            key={cat.id}
            className={`p-5 rounded-3xl bg-white border transition-all shadow-soft flex flex-col justify-between ${
              cat.is_active ? "border-brand-sand" : "border-brand-sand/50 opacity-60"
            }`}
          >
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-brand-sand">
                <span
                  className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full inline-flex items-center gap-1 ${
                    cat.department === "crochet"
                      ? "bg-crochet-light text-crochet-primary"
                      : cat.department === "pipecleaner"
                      ? "bg-brand-yellow/30 text-[#A07931]"
                      : "bg-art-light text-art-primary"
                  }`}
                >
                  {cat.department === "crochet" ? (
                    <>
                      <Flower2 className="w-3 h-3" />
                      <span>Crochet</span>
                    </>
                  ) : cat.department === "pipecleaner" ? (
                    <>
                      <Sparkles className="w-3 h-3" />
                      <span>Pipe Cleaner</span>
                    </>
                  ) : (
                    <>
                      <Palette className="w-3 h-3" />
                      <span>Art</span>
                    </>
                  )}
                </span>

                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-semibold text-brand-muted bg-brand-cream px-2 py-0.5 rounded-md">
                    {cat.product_count} Creations
                  </span>
                  <button
                    type="button"
                    onClick={() => handleToggleActive(cat)}
                    className="p-1 rounded-full text-brand-muted hover:text-brand-brown"
                    title={cat.is_active ? "Hide from website" : "Show on website"}
                  >
                    {cat.is_active ? (
                      <Eye className="w-4 h-4 text-emerald-700" />
                    ) : (
                      <EyeOff className="w-4 h-4 text-brand-muted" />
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-3">
                <h3 className="font-serif text-lg font-bold text-brand-brown">
                  {cat.name}
                </h3>
                <p className="text-xs text-brand-muted mt-1 leading-relaxed">
                  {cat.description || "No description provided."}
                </p>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-brand-sand flex items-center justify-between">
              <span className="text-[11px] text-brand-muted">
                Order: #{cat.sort_order}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => openEditModal(cat)}
                  className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-full bg-brand-creamDark text-brand-brown hover:bg-brand-sand transition-colors"
                >
                  <Edit2 className="w-3.5 h-3.5 text-brand-terracotta" />
                  <span>Edit</span>
                </button>

                <button
                  type="button"
                  onClick={() => setDeletingId(cat.id)}
                  className="p-1.5 rounded-full text-brand-muted hover:text-rose-700 transition-colors"
                  title="Delete category"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleSave}
            className="bg-white rounded-3xl border border-brand-sand p-6 max-w-md w-full space-y-4 shadow-xl animate-fadeIn"
          >
            <div className="flex items-center justify-between pb-3 border-b border-brand-sand">
              <h3 className="font-serif text-lg font-bold text-brand-brown">
                {editingCategory ? "Edit Category" : "Add New Category"}
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-full text-brand-muted hover:text-brand-brown"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-red-50 text-red-700 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-brand-brown uppercase tracking-wider mb-1">
                Category Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Mini Bags & Phone Pouches"
                className="w-full px-3.5 py-2.5 rounded-xl border border-brand-sand text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-brand-brown uppercase tracking-wider mb-1">
                Creative Department
              </label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value as DepartmentType)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-brand-sand text-sm bg-white"
              >
                <option value="crochet">Crochet Corner (Mummy)</option>
                <option value="pipecleaner">Pipe Cleaner Crafts (Mummy)</option>
                <option value="art">Art Studio & Lippan Art (Beti)</option>
                <option value="other">Other Studio Section</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-brand-brown uppercase tracking-wider mb-1">
                Description (Optional)
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Brief summary shown on category headers..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-brand-sand text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-brand-brown uppercase tracking-wider mb-1">
                  Sort Order
                </label>
                <input
                  type="number"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-brand-sand text-sm"
                />
              </div>

              <div className="flex items-center pt-5">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isActive}
                    onChange={(e) => setIsActive(e.target.checked)}
                    className="rounded text-brand-terracotta"
                  />
                  <span className="text-xs font-semibold text-brand-brown">
                    Active & Visible
                  </span>
                </label>
              </div>
            </div>

            <div className="pt-3 flex items-center justify-end gap-2 border-t border-brand-sand">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 rounded-full border border-brand-border text-xs font-semibold text-brand-brown hover:bg-brand-cream"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-5 py-2 rounded-full bg-brand-terracotta text-white text-xs font-bold hover:bg-brand-terracottaDark transition-colors disabled:opacity-50"
              >
                {isSubmitting ? "Saving..." : "Save Category"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Delete Safeguard Modal */}
      {deletingId && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-brand-sand p-6 max-w-sm w-full space-y-4 shadow-xl animate-fadeIn">
            <div className="w-12 h-12 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>

            <div className="text-center">
              <h3 className="font-serif text-lg font-bold text-brand-brown">
                Delete Category?
              </h3>
              <p className="text-xs text-brand-muted mt-1 leading-relaxed">
                Deleting a category will NOT delete your creations. Any items in this category will safely become &ldquo;Uncategorized&rdquo;.
              </p>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setDeletingId(null)}
                className="flex-1 px-4 py-2.5 rounded-full border border-brand-border text-xs font-semibold text-brand-brown hover:bg-brand-cream"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => handleDelete(deletingId)}
                className="flex-1 px-4 py-2.5 rounded-full bg-rose-700 text-white text-xs font-bold hover:bg-rose-800 disabled:opacity-50"
              >
                {isSubmitting ? "Deleting..." : "Yes, Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
