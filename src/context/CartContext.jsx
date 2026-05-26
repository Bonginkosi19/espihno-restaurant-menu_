import React, { createContext, useContext, useState, useMemo, useCallback } from 'react';
import { parsePrice } from '../lib/whatsapp';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]); // [{ name, price, qty }]

  const add = useCallback((item) => {
    setItems((prev) => {
      const i = prev.findIndex((x) => x.name === item.name);
      if (i >= 0) {
        const next = [...prev];
        next[i] = { ...next[i], qty: next[i].qty + 1 };
        return next;
      }
      return [...prev, { name: item.name, price: item.price, qty: 1 }];
    });
  }, []);

  const updateQty = useCallback((name, qty) => {
    setItems((prev) =>
      qty <= 0
        ? prev.filter((x) => x.name !== name)
        : prev.map((x) => (x.name === name ? { ...x, qty } : x))
    );
  }, []);

  const remove = useCallback((name) => {
    setItems((prev) => prev.filter((x) => x.name !== name));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const { count, total } = useMemo(() => {
    let c = 0;
    let t = 0;
    items.forEach((it) => {
      c += it.qty;
      t += (parsePrice(it.price) || 0) * it.qty;
    });
    return { count: c, total: t };
  }, [items]);

  const value = { items, add, updateQty, remove, clear, count, total };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}

export default CartProvider;
