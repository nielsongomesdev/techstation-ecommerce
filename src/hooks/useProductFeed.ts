import { useCallback, useEffect, useRef, useState } from "react";
import type { Product } from "../interfaces/product";
import { getProducts } from "../services/productService";

type FeedStatus = "loading" | "ready" | "error";

interface FeedState {
  products: Product[];
  status: FeedStatus;
  hasMore: boolean;
  nextPage: number;
  isLoadingMore: boolean;
  loadMoreFailed: boolean;
}

const initialState: FeedState = {
  products: [],
  status: "loading",
  hasMore: false,
  nextPage: 1,
  isLoadingMore: false,
  loadMoreFailed: false,
};

export function useProductFeed(categorySlug?: string) {
  const [state, setState] = useState<FeedState>(initialState);
  const [reloadKey, setReloadKey] = useState(0);
  const controllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    controllerRef.current?.abort();
    controllerRef.current = controller;

    getProducts({ page: 1, categorySlug, signal: controller.signal })
      .then((response) => {
        if (controller.signal.aborted) return;

        setState({
          products: response.data,
          status: "ready",
          hasMore: response.page * response.limit < response.total,
          nextPage: 2,
          isLoadingMore: false,
          loadMoreFailed: false,
        });
      })
      .catch(() => {
        if (controller.signal.aborted) return;

        setState({ ...initialState, status: "error" });
      });

    return () => controller.abort();
  }, [categorySlug, reloadKey]);

  const retry = useCallback(() => {
    setState(initialState);
    setReloadKey((key) => key + 1);
  }, []);

  const loadMore = useCallback(async () => {
    if (state.isLoadingMore || !state.hasMore) return;

    const controller = new AbortController();
    controllerRef.current?.abort();
    controllerRef.current = controller;

    setState((current) => ({ ...current, isLoadingMore: true, loadMoreFailed: false }));

    try {
      const response = await getProducts({ page: state.nextPage, categorySlug, signal: controller.signal });

      if (controller.signal.aborted) return;

      setState((current) => ({
        ...current,
        products: [...current.products, ...response.data],
        hasMore: response.page * response.limit < response.total,
        nextPage: current.nextPage + 1,
        isLoadingMore: false,
      }));
    } catch {
      if (controller.signal.aborted) return;

      setState((current) => ({ ...current, isLoadingMore: false, loadMoreFailed: true }));
    }
  }, [categorySlug, state.hasMore, state.isLoadingMore, state.nextPage]);

  return {
    products: state.products,
    status: state.status,
    hasMore: state.hasMore,
    isLoadingMore: state.isLoadingMore,
    loadMoreFailed: state.loadMoreFailed,
    loadMore,
    retry,
  };
}
