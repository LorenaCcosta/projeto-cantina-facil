import { ORDER_STATUS } from "../../../domain/constants/orders.ts";
import { buildOrderItemsFromCart } from "../../../domain/entities/cart.ts";
import type {
  Order,
  OrderInput,
  OrderItem,
  OrderStatus,
  PaymentMethodId,
} from "../../../domain/types.ts";
import type { DocSnapshotLike } from "./productMapper.ts";

const VALID_ORDER_STATUSES = new Set<string>([
  ORDER_STATUS.IN_PROGRESS,
  ORDER_STATUS.COMPLETED,
  ORDER_STATUS.CANCELED,
]);

const VALID_PAYMENT_METHODS = new Set<string>(["wallet", "pix", "money", "card"]);

function toOrderStatus(value: unknown): OrderStatus {
  if (typeof value === "string" && VALID_ORDER_STATUSES.has(value)) {
    return value as OrderStatus;
  }
  return ORDER_STATUS.IN_PROGRESS;
}

function toPaymentMethod(value: unknown): PaymentMethodId | "" {
  if (typeof value === "string" && VALID_PAYMENT_METHODS.has(value)) {
    return value as PaymentMethodId;
  }
  return "";
}

/**
 * Maps a Firestore order document snapshot to an Order entity.
 */
export function mapDocToOrder(docSnap: DocSnapshotLike): Order {
  const data = docSnap.data() || {};
  return {
    id: docSnap.id,
    userId: typeof data.userId === "string" ? data.userId : null,
    status: toOrderStatus(data.status),
    total: Number(data.total) || 0,
    paymentMethod: toPaymentMethod(data.paymentMethod),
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
