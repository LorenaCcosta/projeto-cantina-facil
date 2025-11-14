import React, { createContext, useContext, useMemo, useState, useCallback } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  // item: { id, nome, descricao?, preco, imagemUrl, qtd }
  const [items, setItems] = useState([]);

  const addItem = useCallback((produto, qtd = 1) => {
    const inc = Number.isFinite(Number(qtd)) ? Math.max(1, parseInt(qtd, 10)) : 1;
    setItems(prev => {
      const i = prev.findIndex(p => p.id === produto.id);
      if (i >= 0) {
        const copy = [...prev];
        copy[i] = { ...copy[i], qtd: (Number(copy[i].qtd) || 0) + inc };
        return copy;
      }
      return [...prev, { ...produto, qtd: inc }];
    });
  }, []);

  const decrease = useCallback((id, step = 1) => {
    const dec = Number.isFinite(Number(step)) ? Math.max(1, parseInt(step, 10)) : 1;
    setItems(prev => {
      const i = prev.findIndex(p => p.id === id);
      if (i < 0) return prev;
      const copy = [...prev];
      const novaQtd = (Number(copy[i].qtd) || 0) - dec;
      if (novaQtd <= 0) {
        copy.splice(i, 1); // remove quando zera
      } else {
        copy[i] = { ...copy[i], qtd: novaQtd };
      }
      return copy;
    });
  }, []);

  const setQty = useCallback((id, qtd) => {
    const n = Math.max(0, parseInt(qtd, 10) || 0);
    setItems(prev => {
      const i = prev.findIndex(p => p.id === id);
      if (i < 0) return prev;
      const copy = [...prev];
      if (n <= 0) {
        copy.splice(i, 1);
      } else {
        copy[i] = { ...copy[i], qtd: n };
      }
      return copy;
    });
  }, []);

  const removeItem = useCallback((id) => {
    setItems(prev => prev.filter(p => p.id !== id));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const count = useMemo(() => items.reduce((a, it) => a + (Number(it.qtd) || 0), 0), [items]);

  const total = useMemo(
    () => items.reduce((s, it) => s + (Number(it.preco) || 0) * (Number(it.qtd) || 0), 0),
    [items]
  );

  const value = useMemo(
    () => ({ items, addItem, decrease, setQty, removeItem, clear, count, total }),
    [items, addItem, decrease, setQty, removeItem, clear, count, total]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart deve ser usado dentro de CartProvider");
  return ctx;
}
