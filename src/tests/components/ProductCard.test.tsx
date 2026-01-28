import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { mockProducts } from "../mock";
import { CartProvider } from "../../contexts/CartContext";
import { ProductCard } from "../../components";

const renderProductCard = (product = mockProducts[0]) => {
  return render(
    <CartProvider>
      <ProductCard {...product} />
    </CartProvider>,
  );
};

describe("ProductCard", () => {
  it("renders product information", () => {
    renderProductCard();

    expect(screen.getByText("Test Product 1")).toBeInTheDocument();
    expect(screen.getByText("Description 1")).toBeInTheDocument();
    expect(screen.getByText("$29.99")).toBeInTheDocument();
  });

  it("renders product image with correct alt text", () => {
    renderProductCard();

    const image = screen.getByAltText("Test Product 1");
    expect(image).toHaveAttribute("src", "https://example.com/image1.jpg");
    expect(image).toHaveAttribute("loading", "lazy");
  });

  it('shows "Add to cart" button initially', () => {
    renderProductCard();
    expect(screen.getByText(/add to cart/i)).toBeInTheDocument();
  });

  it("updates button text when item is in cart", async () => {
    renderProductCard();

    const button = screen.getByText(/add to cart/i);
    await userEvent.click(button);

    expect(screen.getByText(/add to cart \(1\)/i)).toBeInTheDocument();
  });

  it("increments quantity when clicked multiple times", async () => {
    renderProductCard();

    const button = screen.getByText(/add to cart/i);
    await userEvent.click(button);
    await userEvent.click(button);

    expect(screen.getByText(/add to cart \(2\)/i)).toBeInTheDocument();
  });

  it("formats price correctly", () => {
    const product = { ...mockProducts[0], price: 100 };
    render(
      <CartProvider>
        <ProductCard {...product} />
      </CartProvider>,
    );

    expect(screen.getByText("$100.00")).toBeInTheDocument();
  });
});
