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
    if (!authReady || !uid) return undefined;

    const unsubscribe = orderRepository.subscribeUserOrders(
      uid,
      (nextOrders) => {
        setOrders(nextOrders);
        setError("");
        setLoading(false);
      },
      () => {
        setError("Não foi possível carregar seus pedidos.");
        setLoading(false);
      }
    );

    return () => unsubscribe?.();
  }, [authReady, uid]);

  const activeOrders = useMemo(() => (uid ? orders : []), [uid, orders]);

  const filteredOrders = useMemo(() => {
    if (status === "all") return activeOrders;
    return activeOrders.filter((order) => order.status === status);
  }, [activeOrders, status]);

  const isLoading = !authReady || (Boolean(uid) && loading);

  return {
    uid,
    authReady,
    orders: activeOrders,
    filteredOrders,
    status,
    setStatus,
    loading: isLoading,
    error: uid ? error : "",
  };
}
