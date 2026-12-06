import { ORDER_STATUS } from "../../../domain/constants/orders";
import { buildOrderItemsFromCart } from "../../../domain/entities/cart";

/**
 * Maps a Firestore order document snapshot to an Order entity.
 */
export function mapDocToOrder(docSnap) {
  const data = docSnap.data() || {};
  return {
    id: docSnap.id,
    userId: data.userId || null,
    status: data.status || ORDER_STATUS.IN_PROGRESS,
    total: Number(data.total) || 0,
    paymentMethod: data.paymentMethod || "",
    createdAt: data.createdAt || null,
    items: Array.isArray(data.items) ? data.items : [],
  };
}

/**
 * Maps order creation input to a Firestore document payload.
 */
export function mapOrderInputToFirestore({
  userId,
  items,
  total,
  paymentMethod,
  createdAt,
}) {
  return {
    userId,
    status: ORDER_STATUS.IN_PROGRESS,
    total: Number(total || 0),
    paymentMethod,
    createdAt,
    items: buildOrderItemsFromCart(items || []),
  };
}
