import { useEffect, useState } from "react";
import { orderRepository } from "../../data/container";

export function useOrderDetails(orderId) {
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(Boolean(orderId));
  const [error, setError] = useState("");

  useEffect(() => {
    if (!orderId) return undefined;

    const unsubscribe = orderRepository.subscribeOrderById(
      orderId,
      (nextOrder) => {
        setOrder(nextOrder);
        setError("");
        setLoading(false);
      },
      () => {
        setError("Não foi possível carregar o pedido.");
        setLoading(false);
      }
    );

    return () => unsubscribe?.();
  }, [orderId]);

  return {
    order: orderId ? order : null,
    loading: orderId ? loading : false,
    error: orderId ? error : "",
  };
}
