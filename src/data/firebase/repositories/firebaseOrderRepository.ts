import {
  addDoc,
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  where,
} from "firebase/firestore";
import type { Order, OrderInput, OrderRepository } from "../../../domain/types.ts";
import { db } from "../firebaseConfig.ts";
import { mapDocToOrder, mapOrderInputToFirestore } from "../mappers/orderMapper.ts";

function getMillis(ts: unknown): number {
  if (
    typeof ts === "object" &&
    ts !== null &&
    typeof (ts as { toMillis?: () => number }).toMillis === "function"
  ) {
    return (ts as { toMillis: () => number }).toMillis();
  }
  return 0;
}

export const firebaseOrderRepository: OrderRepository = {
  async createOrder({
    userId,
    items,
    total,
    paymentMethod,
  }: Omit<OrderInput, "createdAt">): Promise<string> {
    const payload = mapOrderInputToFirestore({
      userId,
      items,
      total,
      paymentMethod,
      createdAt: serverTimestamp(),
    });
    const ref = await addDoc(collection(db, "pedidos"), payload);
    return ref.id;
  },

  subscribeUserOrders(
    userId: string,
    onData: (orders: Order[]) => void,
    onError?: (error: unknown) => void
  ): () => void {
    if (!userId) {
      onData([]);
      return () => {};
    }

    const colRef = collection(db, "pedidos");
    const orderedQuery = query(
      colRef,
      where("userId", "==", userId),
      orderBy("createdAt", "desc")
    );

    let activeUnsub = () => {};

    activeUnsub = onSnapshot(
      orderedQuery,
      (snap) => {
        onData(snap.docs.map(mapDocToOrder));
      },
      (err) => {
        // Fallback when composite index (userId + createdAt) is missing in Firestore
        if (err?.code === "failed-precondition") {
          activeUnsub();
          const fallbackQuery = query(colRef, where("userId", "==", userId));
          activeUnsub = onSnapshot(
            fallbackQuery,
            (snap2) => {
              const orders = snap2.docs.map(mapDocToOrder);
              orders.sort((a, b) => getMillis(b.createdAt) - getMillis(a.createdAt));
              onData(orders);
            },
            (fallbackErr) => onError?.(fallbackErr)
          );
          return;
        }
        onError?.(err);
      }
    );

    return () => activeUnsub();
  },

  subscribeOrderById(
    orderId: string,
    onData: (order: Order | null) => void,
    onError?: (error: unknown) => void
  ): () => void {
    if (!orderId) {
      onData(null);
      return () => {};
    }

    const ref = doc(db, "pedidos", orderId);
    return onSnapshot(
      ref,
      (snap) => {
        onData(snap.exists() ? mapDocToOrder(snap) : null);
      },
      (err) => onError?.(err)
    );
  },
};
