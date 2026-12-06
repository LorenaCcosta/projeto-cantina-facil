import { ORDER_STATUS } from "../../../domain/constants/orders.ts";
import { buildOrderItemsFromCart } from "../../../domain/entities/cart.ts";
import type { Order, OrderInput, OrderItem } from "../../../domain/types.ts";
import type { DocSnapshotLike } from "./productMapper.ts";

/**
 * Maps a Firestore order document snapshot to an Order entity.
 */
export function mapDocToOrder(docSnap: DocSnapshotLike): Order {
  const data = docSnap.data() || {};
  return {
    id: docSnap.id,
    userId: typeof data.userId === "string" ? data.userId : null,
    status: String(data.status || ORDER_STATUS.IN_PROGRESS),
    total: Number(data.total) || 0,
    paymentMethod: String(data.paymentMethod || ""),
    createdAt: data.createdAt || null,
    items: Array.isArray(data.items) ? (data.items as OrderItem[]) : [],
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
}: OrderInput) {
  return {
    userId,
    status: ORDER_STATUS.IN_PROGRESS,
    total: Number(total || 0),
    paymentMethod,
    createdAt,
    items: buildOrderItemsFromCart(items || []),
  };
}
