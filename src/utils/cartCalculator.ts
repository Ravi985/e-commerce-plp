import type { CartItem } from '../types';

export const getTotalItems = (items: CartItem[]): number => {
  return items.reduce((total, item) => total + item.quantity, 0);
};

export const getSubtotal = (items: CartItem[]): number => {
  return items.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );
};

export const getItemQuantity = (items: CartItem[], productId: number): number => {
  const item = items.find(i => i.product.id === productId);
  return item?.quantity || 0;
};

export const isInCart = (items: CartItem[], productId: number): boolean => {
  return items.some(item => item.product.id === productId);
};