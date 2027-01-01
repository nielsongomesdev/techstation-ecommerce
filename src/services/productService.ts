import { notFound } from "@tanstack/react-router";
import type { Product } from "../interfaces/product";
import { ApiError, apiRequest } from "./http";

export const PRODUCTS_PAGE_SIZE = 9;

interface GetProductsParams {
  page: number;
  limit?: number;
  categorySlug?: string;
  signal?: AbortSignal;
}

export interface ProductListResponse {
  data: Product[];
  total: number;
  page: number;
  limit: number;
}

export async function getProducts({
  page,
  limit = PRODUCTS_PAGE_SIZE,
  categorySlug,
  signal,
}: GetProductsParams): Promise<ProductListResponse> {
  const params = new URLSearchParams({
    page: page.toString(),
    limit: limit.toString(),
  });

  if (categorySlug) params.set("categorySlug", categorySlug);

  return apiRequest<ProductListResponse>(`/products?${params.toString()}`, { signal });
}

export async function getProductDetailById(id: string): Promise<Product> {
  if (!/^\d+$/.test(id)) throw notFound();

  try {
    return await apiRequest<Product>(`/products/${id}`);
  } catch (error) {
    if (error instanceof ApiError && (error.status === 404 || error.status === 400)) {
      throw notFound();
    }

    throw error;
  }
}
