import { useCallback, useEffect, useState } from "react";
import { productRepository } from "../../data/container";
import { groupProductsByCategory } from "../../domain/usecases/catalogUseCases";

export function useHomeCatalog() {
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadProducts = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const products = await productRepository.getAvailableProducts();
      setSections(groupProductsByCategory(products));
    } catch {
      setSections([]);
      setError("Não foi possível carregar os produtos. Verifique sua conexão.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  return { sections, loading, error, reload: loadProducts };
}
