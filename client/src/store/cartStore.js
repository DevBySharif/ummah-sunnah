import { create } from 'zustand';

export const useCartStore = create((set) => ({
  items: [],
  addItem: (product) => set((state) => {
    const productId = product.id || product._id;
    const existing = state.items.find((item) => item.id === productId);
    if (existing) {
      return {
        items: state.items.map((item) => item.id === productId ? { ...item, qty: item.qty + 1 } : item),
      };
    }
    return { items: [...state.items, { ...product, id: productId, qty: 1 }] };
  }),
  removeItem: (productId) => set((state) => ({ items: state.items.filter((item) => item.id !== productId) })),
  clearCart: () => set({ items: [] }),
  open: false,
  openCart: () => set({ open: true }),
  closeCart: () => set({ open: false }),
}));
