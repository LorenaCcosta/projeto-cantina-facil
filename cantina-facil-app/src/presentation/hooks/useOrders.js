import { useEffect, useMemo, useState } from "react";
import { orderRepository } from "../../data/container";
import { useAuth } from "../contexts/AuthContext";

export function useOrders() {
  const { uid, authReady } = useAuth();
  const [status, setStatus] = useState("all");
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!authReady) return;

    if (!uid) {
      setOrders([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");

    const unsubscribe = orderRepository.subscribeUserOrders(
      uid,
      (nextOrders) => {
        setOrders(nextOrders);
        setLoading(false);
      },
      () => {
        setError("Não foi possível carregar seus pedidos.");
        setLoading(false);
      }
    );

    return () => unsubscribe?.();
  }, [authReady, uid]);

  const filteredOrders = useMemo(() => {
    if (status === "all") return orders;
    return orders.filter((order) => order.status === status);
  }, [orders, status]);

  return {
    uid,
    authReady,
    orders,
    filteredOrders,
    status,
    setStatus,
    loading,
    error,
  };
}
