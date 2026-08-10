import { createContext, useContext, useState, useCallback, useMemo } from "react";

const ModalContext = createContext(null);

export function ModalProvider({ children }) {
  const [activeModal, setActiveModal] = useState(null);
  // activeModal: null | 'callback' | 'orderConfirmed' | 'cartAdded' | 'buyOneClick' | 'review'
  const [cartItems, setCartItems] = useState([]);
  const [lastAddedProduct, setLastAddedProduct] = useState(null);

  const openModal = useCallback((name, payload) => {
    if (payload?.product) setLastAddedProduct(payload.product);
    setActiveModal(name);
  }, []);

  const closeModal = useCallback(() => setActiveModal(null), []);

  const addToCart = useCallback((product) => {
    const qtyToAdd = product.qty || 1;
    setCartItems((items) => {
      const existing = items.find((i) => i.id === product.id);
      if (existing) {
        return items.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + qtyToAdd } : i
        );
      }
      return [...items, { ...product, qty: qtyToAdd }];
    });
    setLastAddedProduct(product || null);
    setActiveModal("cartAdded");
  }, []);

  const removeFromCart = useCallback((id) => {
    setCartItems((items) => items.filter((i) => i.id !== id));
  }, []);

  const updateCartQty = useCallback((id, qty) => {
    setCartItems((items) =>
      items.map((i) => (i.id === id ? { ...i, qty: Math.max(1, qty) } : i))
    );
  }, []);

  const clearCart = useCallback(() => setCartItems([]), []);

  const cartCount = useMemo(() => cartItems.reduce((sum, i) => sum + i.qty, 0), [cartItems]);
  const cartTotal = useMemo(
    () => cartItems.reduce((sum, i) => sum + i.price * i.qty, 0),
    [cartItems]
  );

  return (
    <ModalContext.Provider
      value={{
        activeModal,
        openModal,
        closeModal,
        cartItems,
        cartCount,
        cartTotal,
        addToCart,
        removeFromCart,
        updateCartQty,
        clearCart,
        lastAddedProduct,
      }}
    >
      {children}
    </ModalContext.Provider>
  );
}

export function useModal() {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error("useModal must be used within ModalProvider");
  return ctx;
}
