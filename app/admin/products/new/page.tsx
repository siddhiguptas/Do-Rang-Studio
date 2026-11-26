import { getCategoriesForAdmin } from "@/features/products/admin-actions";
import { AddProductWizard } from "./wizard";
import { DepartmentType } from "@/types";

export const revalidate = 0;

export default async function NewProductPage({
  searchParams,
}: {
  searchParams: { dept?: string; type?: string };
}) {
  const categories = await getCategoriesForAdmin();

  const initialDept: DepartmentType | undefined =
    searchParams.dept === "art"
      ? "art"
      : searchParams.dept === "pipecleaner"
      ? "pipecleaner"
      : searchParams.dept === "crochet"
      ? "crochet"
      : undefined;

  const initialType: "crochet" | "art" | "pipecleaner" | "other" | undefined =
    searchParams.type === "pipecleaner" || initialDept === "pipecleaner"
      ? "pipecleaner"
      : initialDept === "art"
      ? "art"
      : initialDept === "crochet"
      ? "crochet"
      : undefined;

  return (
    <div className="py-2">
      <AddProductWizard
        categories={categories}
        initialDepartment={initialDept}
        initialType={initialType}
      />
    </div>
  );
}
