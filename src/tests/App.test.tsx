import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "../App";
import { CartProvider } from "../contexts/CartContext";
import * as useProductsModule from "../hooks/useProducts";
import { mockProducts } from "./mock";

vi.mock("../hooks/useProducts");

const renderApp = () => {
  return render(
    <CartProvider>
      <App />
    </CartProvider>,
  );
};

describe("App", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("shows loading state initially", () => {
    vi.spyOn(useProductsModule, "useProducts").mockReturnValue({
      data: null,
      loading: true,
      error: null,
      refetch: vi.fn(),
    });

    renderApp();
    expect(screen.getByText("Loading products...")).toBeInTheDocument();
  });

  it("shows error state with retry button", async () => {
    const refetch = vi.fn();
    const error = new Error("Failed to load");

    vi.spyOn(useProductsModule, "useProducts").mockReturnValue({
      data: null,
      loading: false,
      error,
      refetch,
    });

    renderApp();

    expect(screen.getByText("Failed to load")).toBeInTheDocument();

    const retryButton = screen.getByRole("button", { name: /try again/i });
    await userEvent.click(retryButton);
    expect(refetch).toHaveBeenCalledTimes(1);
  });

  it("shows empty state when no products", () => {
    vi.spyOn(useProductsModule, "useProducts").mockReturnValue({
      data: [],
      loading: false,
      error: null,
      refetch: vi.fn(),
    });

    renderApp();
    expect(
      screen.getByText("No products available at the moment."),
    ).toBeInTheDocument();
  });

  it("renders products successfully", () => {
    vi.spyOn(useProductsModule, "useProducts").mockReturnValue({
      data: mockProducts,
      loading: false,
      error: null,
      refetch: vi.fn(),
    });

    renderApp();

    expect(screen.getByText("Test Product 1")).toBeInTheDocument();
    expect(screen.getByText("Test Product 2")).toBeInTheDocument();
  });

  it("opens and closes cart modal", async () => {
    vi.spyOn(useProductsModule, "useProducts").mockReturnValue({
      data: mockProducts,
      loading: false,
      error: null,
      refetch: vi.fn(),
    });

    renderApp();

    const cartButton = screen.getByLabelText(/open shopping cart/i);
    await userEvent.click(cartButton);

    expect(screen.getByText("Shopping Cart")).toBeInTheDocument();

    const closeButton = screen.getByLabelText(/close cart/i);
    await userEvent.click(closeButton);

    await waitFor(() => {
      expect(screen.queryByText("Shopping Cart")).not.toBeInTheDocument();
    });
  });

  it("shows cart badge with item count", async () => {
    vi.spyOn(useProductsModule, "useProducts").mockReturnValue({
      data: mockProducts,
      loading: false,
      error: null,
      refetch: vi.fn(),
    });

    renderApp();

    const addButton = screen.getAllByText(/add to cart/i)[0];
    await userEvent.click(addButton);

    expect(screen.getByText("1")).toBeInTheDocument();
  });

  it("handles checkout process", async () => {
    const consoleSpy = vi.spyOn(console, "log");

    vi.spyOn(useProductsModule, "useProducts").mockReturnValue({
      data: mockProducts,
      loading: false,
      error: null,
      refetch: vi.fn(),
    });

    renderApp();

    const addButton = screen.getAllByText(/add to cart/i)[0];
    await userEvent.click(addButton);

    const cartButton = screen.getByLabelText(/open shopping cart/i);
    await userEvent.click(cartButton);

    const checkoutButton = screen.getByRole("button", {
      name: /proceed to checkout/i,
    });
    await userEvent.click(checkoutButton);

    expect(consoleSpy).toHaveBeenCalledWith(
      "Proceeding to checkout with items:",
      expect.any(Array),
    );

    await waitFor(() => {
      expect(screen.queryByText("Shopping Cart")).not.toBeInTheDocument();
    });
  });
});
