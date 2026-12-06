import type { CartItem, OrderItem, Product } from "../types.ts";

function parsePositiveInt(value: unknown, fallback = 1): number {
  const parsed = Number.parseInt(String(value), 10);
  return Number.isFinite(parsed) && parsed >= 1 ? parsed : fallback;
}

/**
 * Adds a product to the cart or increments its quantity immutably.
 */
export function addCartItem(
  items: CartItem[],
  product: Product | null | undefined,
  qty = 1
): CartItem[] {
  if (!product || product.id === undefined || product.id === null) {
    return items;
  }
  const inc = parsePositiveInt(qty, 1);
  const index = items.findIndex((item) => item.id === product.id);

  if (index >= 0) {
    return items.map((item, idx) =>
      idx === index ? { ...item, qtd: (Number(item.qtd) || 0) + inc } : item
    );
  }

  return [...items, { ...product, qtd: inc }];
}

/**
 * Decreases an item's quantity, removing it when quantity reaches zero or below.
 */
export function decreaseCartItem(
  items: CartItem[],
  productId: string,
  step = 1
): CartItem[] {
  const dec = parsePositiveInt(step, 1);
  const index = items.findIndex((item) => item.id === productId);
  if (index < 0) return items;

  const nextQty = (Number(items[index].qtd) || 0) - dec;
  if (nextQty <= 0) {
    return items.filter((item) => item.id !== productId);
  }

  return items.map((item, idx) => (idx === index ? { ...item, qtd: nextQty } : item));
}

/**
 * Sets an item's exact quantity, removing it when quantity is <= 0.
 */
export function setCartItemQuantity(
  items: CartItem[],
  productId: string,
  qty: unknown
): CartItem[] {
  const parsed = Number.parseInt(String(qty), 10);
  const normalized = Number.isFinite(parsed) ? Math.max(0, parsed) : 0;

  if (normalized <= 0) {
    return items.filter((item) => item.id !== productId);
  }

  return items.map((item) =>
    item.id === productId ? { ...item, qtd: normalized } : item
  );
}

/**
 * Removes an item from the cart by ID.
 */
export function removeCartItem(items: CartItem[], productId: string): CartItem[] {
  return items.filter((item) => item.id !== productId);
}

/**
 * Computes total unit count across all cart items.
 */
export function calculateCartCount(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + (Number(item.qtd) || 0), 0);
}

/**
 * Computes total price across all cart items.
 */
export function calculateCartTotal(items: CartItem[]): number {
  return items.reduce(
    (sum, item) => sum + (Number(item.preco) || 0) * (Number(item.qtd) || 0),
    0
  );
}

/**
 * Projects cart items into minimal order line items for persistence.
 */
export function buildOrderItemsFromCart(items: CartItem[]): OrderItem[] {
  return items.map((item) => ({
    id: item.id,
    nome: item.nome,
    preco: Number(item.preco) || 0,
    qtd: Number(item.qtd) || 0,
    imagemUrl: item.imagemUrl || null,
  }));
}
