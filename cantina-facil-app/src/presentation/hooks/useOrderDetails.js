import { useEffect, useState } from "react";
import { orderRepository } from "../../data/container";

export function useOrderDetails(orderId) {
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!orderId) {
      setOrder(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");

    const unsubscribe = orderRepository.subscribeOrderById(
      orderId,
      (nextOrder) => {
        setOrder(nextOrder);
        setLoading(false);
      },
      () => {
        setError("Não foi possível carregar o pedido.");
        setLoading(false);
      }
    );

    return () => unsubscribe?.();
  }, [orderId]);

  return { order, loading, error };
}
