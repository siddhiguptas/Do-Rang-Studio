import { notFound } from "next/navigation";
import { getProductById, getCategoriesForAdmin } from "@/features/products/admin-actions";
import { ProductEditForm } from "./edit-form";

export const revalidate = 0;

export default async function ProductEditPage({
  params,
}: {
  params: { id: string };
}) {
  const [product, categories] = await Promise.all([
    getProductById(params.id),
    getCategoriesForAdmin(),
  ]);

  if (!product) {
    notFound();
  }

  return (
    <div className="py-2">
      <ProductEditForm product={product} categories={categories} />
    </div>
  );
}
