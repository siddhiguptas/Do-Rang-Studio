import { Product, DepartmentType } from "@/types";

export interface ProductFilters {
  department?: DepartmentType;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  inStockOnly?: boolean;
  searchQuery?: string;
}
