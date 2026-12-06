import React, { createContext, useCallback, useContext, useMemo, useState } from "react";
import {
  addCartItem,
  calculateCartCount,
  calculateCartTotal,
  decreaseCartItem,
  removeCartItem,
  setCartItemQuantity,
} from "../../domain/entities/cart";

const CartStateContext = createContext(null);
const CartActionsContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  const addItem = useCallback((product, qty = 1) => {
    setItems((prev) => addCartItem(prev, product, qty));
  }, []);

  const decrease = useCallback((id, step = 1) => {
    setItems((prev) => decreaseCartItem(prev, id, step));
  }, []);

  const setQty = useCallback((id, qty) => {
    setItems((prev) => setCartItemQuantity(prev, id, qty));
  }, []);

  const removeItem = useCallback((id) => {
    setItems((prev) => removeCartItem(prev, id));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const count = useMemo(() => calculateCartCount(items), [items]);
  const total = useMemo(() => calculateCartTotal(items), [items]);

  const stateValue = useMemo(
    () => ({ items, count, total }),
    [items, count, total]
  );

  const actionsValue = useMemo(
    () => ({ addItem, decrease, setQty, removeItem, clear }),
    [addItem, decrease, setQty, removeItem, clear]
  );

  return (
    <CartActionsContext.Provider value={actionsValue}>
      <CartStateContext.Provider value={stateValue}>
        {children}
      </CartStateContext.Provider>
    </CartActionsContext.Provider>
  );
}

export function useCartState() {
  const ctx = useContext(CartStateContext);
  if (!ctx) throw new Error("useCartState deve ser usado dentro de CartProvider");
  return ctx;
}

export function useCartActions() {
  const ctx = useContext(CartActionsContext);
  if (!ctx) throw new Error("useCartActions deve ser usado dentro de CartProvider");
  return ctx;
}

export function useCart() {
  return { ...useCartState(), ...useCartActions() };
}
