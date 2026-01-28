export const API_ENDPOINTS = {
  PRODUCTS: 'https://equalexperts.github.io/frontend-take-home-test-data/products.json',
} as const;

export const STORAGE_KEYS = {
  CART: "ecommerce_cart",
} as const;

export const CART_ACTIONS = {
  ADD: "ADD",
  REMOVE: "REMOVE",
  UPDATE: "UPDATE",
  CLEAR: "CLEAR",
} as const;
