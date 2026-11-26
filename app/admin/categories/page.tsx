import { getAllCategoriesAdmin } from "@/features/categories/admin-actions";
import { CategoryManager } from "./category-manager";

export const revalidate = 0;

export default async function AdminCategoriesPage() {
  const categories = await getAllCategoriesAdmin();

  return (
    <div className="py-2">
      <CategoryManager initialCategories={categories} />
    </div>
  );
}
