import { useEffect, useMemo, useState } from "react";
import { productRepository } from "../../data/container";
import { ALL_CATEGORY } from "../../domain/constants/catalog";
import { filterAndSortProducts } from "../../domain/usecases/catalogUseCases";

export function useProductSearch(initialCategory = ALL_CATEGORY) {
  const [queryText, setQueryText] = useState("");
  const [category, setCategory] = useState(initialCategory || ALL_CATEGORY);
  const [prevInitialCategory, setPrevInitialCategory] = useState(initialCategory);
  const [allProducts, setAllProducts] = useState([]);
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  if (initialCategory !== prevInitialCategory) {
    setPrevInitialCategory(initialCategory);
    if (initialCategory) {
      setCategory(initialCategory);
    }
  }

  // Load available products once and filter locally (eliminates N-fallback Firestore reads & race conditions)
  useEffect(() => {
    let active = true;

    productRepository
      .getAvailableProducts()
      .then((products) => {
        if (!active) return;
        setAllProducts(products);
        setError("");
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setError("Erro ao buscar produtos.");
        setLoading(false);
      });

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
