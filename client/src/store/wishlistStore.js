import { create } from 'zustand';

export const useWishlistStore = create((set) => ({
  items: [],
  toggleWishlist: (product) => set((state) => {
    const productId = product.id || product._id;
    const exists = state.items.some((item) => item.id === productId);
    return {
      items: exists
        ? state.items.filter((item) => item.id !== productId)
        : [...state.items, { ...product, id: productId }],
    };
  }),
}));
