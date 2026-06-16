import type { Product, ProductCategory } from "@/types";

export const PRODUCT_CATEGORY_ORDER: ProductCategory[] = [
  "content",
  "creative",
  "development",
  "marketing",
  "services",
];

export const PRODUCT_CATEGORY_LABEL: Record<ProductCategory, string> = {
  content: "Content Services",
  creative: "Creative Services",
  development: "Development",
  marketing: "Digital Marketing",
  services: "Services",
};

export const productCategory = (p: Product): ProductCategory => p.category ?? "services";

export const productMargin = (p: Product): number =>
  p.price > 0 ? Math.round(((p.price - p.cost) / p.price) * 100) : 0;
