import { useCallback, useEffect, useState } from "react";
import { productRepository } from "../../data/container";
import { groupProductsByCategory } from "../../domain/usecases/catalogUseCases";

export function useHomeCatalog() {
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchCatalog = useCallback(async () => {
    try {
      const products = await productRepository.getAvailableProducts();
      return { sections: groupProductsByCategory(products), error: "" };
    } catch {
      return {
        sections: [],
        error: "Não foi possível carregar os produtos. Verifique sua conexão.",
      };
    }
  }, []);

  const reload = useCallback(async () => {
    setLoading(true);
    setError("");
    const result = await fetchCatalog();
    setSections(result.sections);
    setError(result.error);
    setLoading(false);
  }, [fetchCatalog]);

  useEffect(() => {
    let active = true;
    fetchCatalog().then((result) => {
      if (!active) return;
      setSections(result.sections);
      setError(result.error);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [fetchCatalog]);

  return { sections, loading, error, reload };
}
