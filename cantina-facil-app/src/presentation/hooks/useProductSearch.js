import { useEffect, useMemo, useRef, useState } from "react";
import { productRepository } from "../../data/container";
import { ALL_CATEGORY } from "../../domain/constants/catalog";
import { filterAndSortProducts } from "../../domain/usecases/catalogUseCases";

export function useProductSearch(initialCategory = ALL_CATEGORY) {
  const [queryText, setQueryText] = useState("");
  const [category, setCategory] = useState(initialCategory || ALL_CATEGORY);
  const [allProducts, setAllProducts] = useState([]);
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const hasLoadedRef = useRef(false);

  // Sync category when navigating from HomeScreen ("Ver tudo")
  useEffect(() => {
    if (initialCategory) {
      setCategory(initialCategory);
    }
  }, [initialCategory]);

  // Load available products once and filter locally (eliminates N-fallback Firestore reads & race conditions)
  useEffect(() => {
    let active = true;

    async function loadCatalog() {
      if (hasLoadedRef.current) return;
      setLoading(true);
      setError("");
      try {
        const products = await productRepository.getAvailableProducts();
        if (!active) return;
        setAllProducts(products);
        hasLoadedRef.current = true;
      } catch {
        if (!active) return;
        setError("Erro ao buscar produtos.");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadCatalog();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(queryText);
    }, 250);
    return () => clearTimeout(timer);
  }, [queryText]);

  const hasActiveFilter = Boolean(debouncedQuery.trim()) || category !== ALL_CATEGORY;

  const results = useMemo(() => {
    if (!hasActiveFilter) return [];
    return filterAndSortProducts(allProducts, {
      queryText: debouncedQuery,
      category,
    });
  }, [allProducts, debouncedQuery, category, hasActiveFilter]);

  const submitSearchNow = () => {
    setDebouncedQuery(queryText);
  };

  return {
    queryText,
    setQueryText,
    category,
    setCategory,
    results,
    loading,
    error,
    hasActiveFilter,
    submitSearchNow,
  };
}
