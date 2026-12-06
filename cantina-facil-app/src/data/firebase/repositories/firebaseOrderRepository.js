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
import { db } from "../firebaseConfig";
import { mapDocToOrder, mapOrderInputToFirestore } from "../mappers/orderMapper";

export const firebaseOrderRepository = {
  async createOrder({ userId, items, total, paymentMethod }) {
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

  subscribeUserOrders(userId, onData, onError) {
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
              orders.sort((a, b) => {
                const ta = a.createdAt?.toMillis?.() ?? 0;
                const tb = b.createdAt?.toMillis?.() ?? 0;
                return tb - ta;
              });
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

  subscribeOrderById(orderId, onData, onError) {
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
