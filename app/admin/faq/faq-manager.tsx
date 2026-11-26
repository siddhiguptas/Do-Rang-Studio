"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  createFaq,
  updateFaq,
  deleteFaq,
  toggleFaqActive,
} from "@/features/settings/faq-actions";
import { FAQItem, DepartmentType } from "@/types";
import {
  HelpCircle,
  Plus,
  Edit2,
  Trash2,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  X,
} from "lucide-react";

export function FaqManager({ initialFaqs }: { initialFaqs: FAQItem[] }) {
  const router = useRouter();

  const [faqs, setFaqs] = useState(initialFaqs);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingFaq, setEditingFaq] = useState<FAQItem | null>(null);

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [department, setDepartment] = useState<DepartmentType>("other");
  const [sortOrder, setSortOrder] = useState("0");
  const [isActive, setIsActive] = useState(true);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const openAddModal = () => {
    setEditingFaq(null);
    setQuestion("");
    setAnswer("");
    setDepartment("other");
    setSortOrder((faqs.length + 1).toString());
    setIsActive(true);
    setErrorMsg(null);
    setIsModalOpen(true);
  };

  const openEditModal = (faq: FAQItem) => {
    setEditingFaq(faq);
    setQuestion(faq.question);
    setAnswer(faq.answer);
    setDepartment(faq.department);
    setSortOrder(faq.sort_order.toString());
    setIsActive(faq.is_active);
    setErrorMsg(null);
    setIsModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (question.trim().length < 5 || answer.trim().length < 5) {
      setErrorMsg("Please enter both a valid question and answer.");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      if (editingFaq) {
        const res = await updateFaq(editingFaq.id, {
          question: question.trim(),
          answer: answer.trim(),
          department,
          sort_order: Number(sortOrder) || 0,
          is_active: isActive,
        });
        if (!res.success) {
          setErrorMsg(res.error || "Failed to update FAQ.");
          setIsSubmitting(false);
          return;
        }
      } else {
        const res = await createFaq({
          question: question.trim(),
          answer: answer.trim(),
          department,
          sort_order: Number(sortOrder) || 0,
          is_active: isActive,
        });
        if (!res.success) {
          setErrorMsg(res.error || "Failed to create FAQ.");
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
    if (!confirm("Are you sure you want to delete this FAQ question?")) return;
    try {
      setFaqs((prev) => prev.filter((f) => f.id !== id));
      await deleteFaq(id);
    } catch (err) {
      console.error(err);
      alert("Failed to delete FAQ.");
    }
  };

  const handleToggle = async (faq: FAQItem) => {
    const nextState = !faq.is_active;
    try {
      setFaqs((prev) =>
        prev.map((f) => (f.id === faq.id ? { ...f, is_active: nextState } : f))
      );
      await toggleFaqActive(faq.id, nextState);
    } catch (err) {
      console.error(err);
      router.refresh();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-brown">
            Frequently Asked Questions
          </h2>
          <p className="text-xs sm:text-sm text-brand-muted mt-0.5">
            Add or edit answers to common customer questions about crochet, portraits, shipping, and care.
          </p>
        </div>

        <button
          type="button"
          onClick={openAddModal}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-terracotta text-white text-xs font-bold hover:bg-brand-terracottaDark transition-all shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Add FAQ Question</span>
        </button>
      </div>

      {/* FAQ Cards */}
      {faqs.length === 0 ? (
        <div className="rounded-3xl bg-white border border-brand-sand p-12 text-center text-brand-muted">
          <HelpCircle className="w-10 h-10 mx-auto mb-3 opacity-40" />
          <h3 className="font-serif text-lg font-bold text-brand-brown">
            No FAQ questions added yet
          </h3>
          <p className="text-xs mt-1">
            Tap &ldquo;Add FAQ Question&rdquo; to build your help center.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {faqs.map((faq) => (
            <div
              key={faq.id}
              className={`p-5 rounded-3xl bg-white border transition-all shadow-soft flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                faq.is_active ? "border-brand-sand" : "border-brand-sand/50 opacity-60"
              }`}
            >
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                      faq.department === "crochet"
                        ? "bg-crochet-light text-crochet-primary"
                        : faq.department === "art"
                        ? "bg-art-light text-art-primary"
                        : "bg-brand-cream text-brand-brown"
                    }`}
                  >
                    {faq.department}
                  </span>
                  <span className="text-[11px] text-brand-muted">
                    Order: #{faq.sort_order}
                  </span>
                </div>

                <h4 className="font-serif text-sm sm:text-base font-bold text-brand-brown">
                  {faq.question}
                </h4>

                <p className="text-xs text-brand-muted line-clamp-2 leading-relaxed">
                  {faq.answer}
                </p>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto justify-end flex-shrink-0">
                <button
                  type="button"
                  onClick={() => handleToggle(faq)}
                  className="p-1.5 rounded-full text-brand-muted hover:text-brand-brown"
                  title={faq.is_active ? "Hide FAQ" : "Show FAQ"}
                >
                  {faq.is_active ? (
                    <Eye className="w-4 h-4 text-emerald-700" />
                  ) : (
                    <EyeOff className="w-4 h-4 text-brand-muted" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => openEditModal(faq)}
                  className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-full bg-brand-creamDark text-brand-brown hover:bg-brand-sand"
                >
                  <Edit2 className="w-3.5 h-3.5 text-brand-terracotta" />
                  <span>Edit</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleDelete(faq.id)}
                  className="p-1.5 rounded-full text-brand-muted hover:text-rose-700"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleSave}
            className="bg-white rounded-3xl border border-brand-sand p-6 max-w-lg w-full space-y-4 shadow-xl animate-fadeIn"
          >
            <div className="flex items-center justify-between pb-3 border-b border-brand-sand">
              <h3 className="font-serif text-lg font-bold text-brand-brown">
                {editingFaq ? "Edit FAQ" : "Add FAQ Question"}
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
                Question *
              </label>
              <input
                type="text"
                required
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="e.g. How long does an everlasting bouquet last?"
                className="w-full px-3.5 py-2.5 rounded-xl border border-brand-sand text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-brand-brown uppercase tracking-wider mb-1">
                  Department
                </label>
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value as DepartmentType)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-brand-sand text-sm bg-white"
                >
                  <option value="crochet">🌸 Crochet & Pipe Cleaner Crafts</option>
                  <option value="art">🎨 Art Studio & Lippan Art</option>
                  <option value="other">📦 Ordering / General FAQ</option>
                </select>
              </div>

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
            </div>

            <div>
              <label className="block text-xs font-semibold text-brand-brown uppercase tracking-wider mb-1">
                Answer *
              </label>
              <textarea
                rows={4}
                required
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Write a clear, friendly answer..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-brand-sand text-sm"
              />
            </div>

            <div className="flex items-center gap-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="rounded text-brand-terracotta"
                />
                <span className="text-xs font-semibold text-brand-brown">
                  Active and visible on FAQ page
                </span>
              </label>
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
                {isSubmitting ? "Saving..." : "Save Question"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
