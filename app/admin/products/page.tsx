import { getAdminProducts } from "@/features/products/admin-actions";
import { formatCurrency } from "@/lib/utils";
import { ProductAvailabilitySelector } from "./availability-selector";
import { Package, ExternalLink, Plus, Edit2, Sparkles, Flower2, Palette } from "lucide-react";
import Link from "next/link";

export const revalidate = 0;

export default async function AdminProductsPage({
  searchParams,
}: {
  searchParams: { dept?: string };
}) {
  const allProducts = await getAdminProducts();

  const isPipeCleanerProduct = (p: (typeof allProducts)[0]) =>
    Boolean(
      p.department === "pipecleaner" ||
      p.categories?.name.toLowerCase().includes("pipe cleaner") ||
      p.name.toLowerCase().includes("pipe cleaner")
    );

  const pipeCleanerProducts = allProducts.filter(isPipeCleanerProduct);
  const crochetOnlyProducts = allProducts.filter(
    (p) => p.department === "crochet" && !isPipeCleanerProduct(p)
  );
  const artProducts = allProducts.filter((p) => p.department === "art");

  const selectedDept = searchParams.dept || "all";
  const products =
    selectedDept === "all"
      ? allProducts
      : selectedDept === "pipecleaner" || selectedDept === "pipe-cleaner"
      ? pipeCleanerProducts
      : selectedDept === "crochet"
      ? crochetOnlyProducts
      : selectedDept === "art"
      ? artProducts
      : allProducts.filter((p) => p.department === selectedDept);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand-brown">
            Handmade Catalog
          </h2>
          <p className="text-xs sm:text-sm text-brand-muted mt-0.5">
            Manage your crochet bouquets, pipe cleaner crafts, portraits & Lippan art, stock availability, and prices.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/admin/products/new"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-terracotta text-white text-xs font-bold hover:bg-brand-terracottaDark transition-all shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Add a Creation</span>
          </Link>
        </div>
      </div>

      {/* Department Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
        <Link
          href="/admin/products"
          className={`px-4 py-2 rounded-full font-semibold transition-colors ${
            selectedDept === "all"
              ? "bg-brand-brown text-white shadow-xs"
              : "bg-white text-brand-muted hover:text-brand-brown border border-brand-sand"
          }`}
        >
          All Creations ({allProducts.length})
        </Link>
        <Link
          href="/admin/products?dept=crochet"
          className={`px-4 py-2 rounded-full font-semibold transition-colors inline-flex items-center gap-1.5 ${
            selectedDept === "crochet"
              ? "bg-crochet-primary text-white shadow-xs"
              : "bg-white text-brand-muted hover:text-crochet-primary border border-brand-sand"
          }`}
        >
          <Flower2 className="w-3.5 h-3.5" />
          <span>Crochet Corner ({crochetOnlyProducts.length})</span>
        </Link>
        <Link
          href="/admin/products?dept=pipecleaner"
          className={`px-4 py-2 rounded-full font-semibold transition-colors inline-flex items-center gap-1.5 ${
            selectedDept === "pipecleaner" || selectedDept === "pipe-cleaner"
              ? "bg-[#D99A45] text-white shadow-xs"
              : "bg-white text-brand-muted hover:text-[#D99A45] border border-brand-sand"
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Pipe Cleaner Crafts ({pipeCleanerProducts.length})</span>
        </Link>
        <Link
          href="/admin/products?dept=art"
          className={`px-4 py-2 rounded-full font-semibold transition-colors inline-flex items-center gap-1.5 ${
            selectedDept === "art"
              ? "bg-art-primary text-white shadow-xs"
              : "bg-white text-brand-muted hover:text-art-primary border border-brand-sand"
          }`}
        >
          <Palette className="w-3.5 h-3.5" />
          <span>Art Studio & Lippan ({artProducts.length})</span>
        </Link>
      </div>

      {/* Product List */}
      {products.length === 0 ? (
        <div className="rounded-3xl bg-white border border-brand-border p-12 text-center text-brand-muted space-y-4">
          <Package className="w-12 h-12 mx-auto text-brand-muted/40" />
          <div>
            <h3 className="font-serif text-lg font-bold text-brand-brown">
              No creations found in this view
            </h3>
            <p className="text-xs text-brand-muted mt-1">
              Start by adding your first creation with our easy guided wizard!
            </p>
          </div>
          <Link
            href="/admin/products/new"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-terracotta text-white text-xs font-bold hover:bg-brand-terracottaDark transition-all shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Add a Creation</span>
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-brand-border divide-y divide-brand-borderLight shadow-soft overflow-hidden">
          {products.map((p) => {
            const primaryImg =
              p.product_images?.find((i) => i.is_primary)?.image_url ||
              p.product_images?.[0]?.image_url;

            return (
              <div
                key={p.id}
                className="p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-brand-cream/30 transition-colors"
              >
                {/* Product Info */}
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-16 h-16 rounded-2xl bg-brand-creamDark overflow-hidden flex-shrink-0 border border-brand-border relative">
                    {primaryImg ? (
                      <img
                        src={primaryImg}
                        alt={p.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-brand-muted">
                        <Package className="w-6 h-6 opacity-40" />
                      </div>
                    )}
                    {!p.is_published && (
                      <span className="absolute bottom-1 right-1 bg-black/70 text-white text-[9px] font-bold px-1 rounded">
                        Draft
                      </span>
                    )}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full inline-flex items-center gap-1 ${
                          isPipeCleanerProduct(p)
                            ? "bg-[#FDF8EE] text-[#B3741E] border border-[#D99A45]/30"
                            : p.department === "crochet"
                            ? "bg-crochet-light text-crochet-primary"
                            : "bg-art-light text-art-primary"
                        }`}
                      >
                        {isPipeCleanerProduct(p) ? (
                          <>
                            <Sparkles className="w-2.5 h-2.5" />
                            <span>Pipe Cleaner</span>
                          </>
                        ) : p.department === "crochet" ? (
                          <>
                            <Flower2 className="w-2.5 h-2.5" />
                            <span>Crochet</span>
                          </>
                        ) : (
                          <>
                            <Palette className="w-2.5 h-2.5" />
                            <span>Art & Lippan</span>
                          </>
                        )}
                      </span>
                      {p.categories?.name && (
                        <span className="text-xs text-brand-muted truncate">
                          • {p.categories.name}
                        </span>
                      )}
                    </div>

                    <h4 className="font-serif text-sm sm:text-base font-bold text-brand-brown truncate mt-0.5">
                      {p.name}
                    </h4>

                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs font-semibold text-brand-terracotta">
                        {formatCurrency(p.price)}
                      </span>
                      {p.is_featured && (
                        <span className="text-[10px] text-amber-800 bg-amber-50 px-1.5 py-0.5 rounded-md font-medium">
                          ★ Featured
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Status & Actions */}
                <div className="flex items-center gap-2.5 w-full sm:w-auto justify-between sm:justify-end">
                  <ProductAvailabilitySelector
                    productId={p.id}
                    initialAvailability={p.availability}
                  />

                  <Link
                    href={`/admin/products/${p.id}/edit`}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-brand-creamDark text-brand-brown text-xs font-semibold hover:bg-brand-sand transition-colors"
                    title="Edit creation"
                  >
                    <Edit2 className="w-3.5 h-3.5 text-brand-terracotta" />
                    <span>Edit</span>
                  </Link>

                  <Link
                    href={`/shop/${p.slug}`}
                    target="_blank"
                    className="p-2 rounded-full text-brand-muted hover:text-brand-brown hover:bg-brand-creamDark transition-colors"
                    title="View Product Page"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
