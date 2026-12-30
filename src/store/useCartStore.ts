import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartItem = {
  cartKey: string;
  id: string | number;
  name: string;
  price: string;
  image: string;
  spiceLevel?: number;
  quantity: number;
};

type CartState = {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "cartKey" | "quantity">) => void;
  removeItem: (cartKey: string) => void;
  updateQuantity: (cartKey: string, quantity: number) => void;
  clearCart: () => void;
};

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],

      addItem: (item) =>
        set((state) => {
          const cartKey = `${item.id}-${item.spiceLevel ?? 0}`;
          const existing = state.items.find((i) => i.cartKey === cartKey);

          if (existing) {
            return {
              items: state.items.map((i) =>
                i.cartKey === cartKey ? { ...i, quantity: i.quantity + 1 } : i,
              ),
            };
          }

          return {
            items: [...state.items, { ...item, cartKey, quantity: 1 }],
          };
        }),

      removeItem: (cartKey) =>
        set((state) => ({
          items: state.items.filter((i) => i.cartKey !== cartKey),
        })),

      updateQuantity: (cartKey, quantity) =>
        set((state) => ({
          items:
            quantity <= 0
              ? state.items.filter((i) => i.cartKey !== cartKey)
              : state.items.map((i) =>
                  i.cartKey === cartKey ? { ...i, quantity } : i,
                ),
        })),

      clearCart: () => set({ items: [] }),
    }),
    {
      name: "saungbudhe-cart",
    },
  ),
);
