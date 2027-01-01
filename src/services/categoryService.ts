import { notFound } from "@tanstack/react-router";
import { apiRequest } from "./http";

export interface CategorySummary {
  id: number;
  name: string;
  slug: string;
  description?: string | null;
}

interface CategoryListResponse {
  data?: CategorySummary[];
}

export async function getCategoryBySlug(slug: string): Promise<CategorySummary> {
  const normalizedSlug = slug.trim().toLowerCase();

  const params = new URLSearchParams({ page: "1", limit: "100", slug: normalizedSlug });
  const result = await apiRequest<CategoryListResponse>(`/categories?${params.toString()}`);

  const category = result.data?.find((item) => item.slug?.toLowerCase() === normalizedSlug);

  if (!category) {
    throw notFound();
  }

  return category;
}
