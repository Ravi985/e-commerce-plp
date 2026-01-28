import { describe, it, expect, beforeEach, vi } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { CartProvider, useCart } from "../../contexts/CartContext";
import { mockProducts } from "../mock";

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <CartProvider>{children}</CartProvider>
);

describe("CartContext", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("throws error when used outside provider", () => {
    const consoleError = vi
      .spyOn(console, "error")
      .mockImplementation(() => {});

    expect(() => renderHook(() => useCart())).toThrow(
      "useCart must be used within a CartProvider",
    );

    consoleError.mockRestore();
  });

  it("initializes with empty cart", () => {
    const { result } = renderHook(() => useCart(), { wrapper });
    expect(result.current.cartItems).toEqual([]);
    expect(result.current.getTotalItems()).toBe(0);
    expect(result.current.getTotalPrice()).toBe(0);
  });

  it("adds product to cart", () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addToCart(mockProducts[0]);
    });

    expect(result.current.cartItems).toHaveLength(1);
    expect(result.current.cartItems[0].product.id).toBe(1);
    expect(result.current.cartItems[0].quantity).toBe(1);
  });

  it("increments quantity when adding existing product", () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addToCart(mockProducts[0]);
      result.current.addToCart(mockProducts[0]);
    });

    expect(result.current.cartItems).toHaveLength(1);
    expect(result.current.cartItems[0].quantity).toBe(2);
  });

  it("removes product from cart", () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addToCart(mockProducts[0]);
      result.current.removeFromCart(1);
    });

    expect(result.current.cartItems).toHaveLength(0);
  });

  it("updates quantity correctly", () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addToCart(mockProducts[0]);
      result.current.updateQuantity(1, 2);
    });

    expect(result.current.cartItems[0].quantity).toBe(3);
  });

  it("removes item when quantity becomes zero or negative", () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addToCart(mockProducts[0]);
      result.current.updateQuantity(1, -1);
    });

    expect(result.current.cartItems).toHaveLength(0);
  });

  it("clears cart", () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addToCart(mockProducts[0]);
      result.current.addToCart(mockProducts[1]);
      result.current.clearCart();
    });

    expect(result.current.cartItems).toHaveLength(0);
  });

  it("calculates total items correctly", () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addToCart(mockProducts[0]);
      result.current.addToCart(mockProducts[0]);
      result.current.addToCart(mockProducts[1]);
    });

    expect(result.current.getTotalItems()).toBe(3);
  });

  it("calculates total price correctly", () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addToCart(mockProducts[0]);
      result.current.addToCart(mockProducts[0]);
      result.current.addToCart(mockProducts[1]);
    });

    expect(result.current.getTotalPrice()).toBe(109.97);
  });

  it("checks if product is in cart", () => {
    const { result } = renderHook(() => useCart(), { wrapper });

    act(() => {
      result.current.addToCart(mockProducts[0]);
    });

    expect(result.current.isInCart(1)).toBe(true);
    expect(result.current.isInCart(2)).toBe(false);
  });
});
