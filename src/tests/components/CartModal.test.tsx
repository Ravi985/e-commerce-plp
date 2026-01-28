import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CartModal } from "../../components";
import { mockCartItems } from "../mock";

describe("CartModal", () => {
  const defaultProps = {
    isOpen: true,
    onClose: vi.fn(),
    cartItems: [],
    onUpdateQuantity: vi.fn(),
    onRemoveItem: vi.fn(),
    onCheckout: vi.fn(),
  };

  it("does not render when closed", () => {
    render(<CartModal {...defaultProps} isOpen={false} />);
    expect(screen.queryByText("Shopping Cart")).not.toBeInTheDocument();
  });

  it("renders empty cart state", () => {
    render(<CartModal {...defaultProps} />);
    expect(screen.getByText("Your cart is empty")).toBeInTheDocument();
    expect(
      screen.getByText("Add some products to get started!"),
    ).toBeInTheDocument();
  });

  it("renders cart items", () => {
    render(<CartModal {...defaultProps} cartItems={mockCartItems} />);
    expect(screen.getByText("Test Product 1")).toBeInTheDocument();
    expect(screen.getByText("Test Product 2")).toBeInTheDocument();
  });

  it("calculates and displays subtotal correctly", () => {
    render(<CartModal {...defaultProps} cartItems={mockCartItems} />);
    expect(screen.getByText("$109.97")).toBeInTheDocument();
  });

  it("displays total item count", () => {
    render(<CartModal {...defaultProps} cartItems={mockCartItems} />);
    expect(screen.getByText("3 items")).toBeInTheDocument();
  });

  it("displays singular item text for one item", () => {
    const singleItem = [mockCartItems[0]];
    render(<CartModal {...defaultProps} cartItems={singleItem} />);
    expect(screen.getByText("2 items")).toBeInTheDocument();
  });

  it("calls onClose when close button clicked", async () => {
    const onClose = vi.fn();
    render(<CartModal {...defaultProps} onClose={onClose} />);

    const closeButton = screen.getByLabelText(/close cart/i);
    await userEvent.click(closeButton);

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("calls onClose when overlay clicked", async () => {
    const onClose = vi.fn();
    const { container } = render(
      <CartModal {...defaultProps} onClose={onClose} />,
    );

    const overlay = container.querySelector(".cart-modal__overlay");
    await userEvent.click(overlay!);

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it("calls onCheckout when checkout button clicked", async () => {
    const onCheckout = vi.fn();
    render(
      <CartModal
        {...defaultProps}
        cartItems={mockCartItems}
        onCheckout={onCheckout}
      />,
    );

    const checkoutButton = screen.getByRole("button", {
      name: /proceed to checkout/i,
    });
    await userEvent.click(checkoutButton);

    expect(onCheckout).toHaveBeenCalledTimes(1);
  });

  it("calls onUpdateQuantity when quantity buttons clicked", async () => {
    const onUpdateQuantity = vi.fn();
    render(
      <CartModal
        {...defaultProps}
        cartItems={mockCartItems}
        onUpdateQuantity={onUpdateQuantity}
      />,
    );

    const increaseButtons = screen.getAllByLabelText(/increase quantity/i);
    await userEvent.click(increaseButtons[0]);

    expect(onUpdateQuantity).toHaveBeenCalledWith(1, 1);

    const decreaseButtons = screen.getAllByLabelText(/decrease quantity/i);
    await userEvent.click(decreaseButtons[0]);

    expect(onUpdateQuantity).toHaveBeenCalledWith(1, -1);
  });

  it("calls onRemoveItem when remove button clicked", async () => {
    const onRemoveItem = vi.fn();
    render(
      <CartModal
        {...defaultProps}
        cartItems={mockCartItems}
        onRemoveItem={onRemoveItem}
      />,
    );

    const removeButtons = screen.getAllByLabelText(/remove item/i);
    await userEvent.click(removeButtons[0]);

    expect(onRemoveItem).toHaveBeenCalledWith(1);
  });

  it("does not show footer when cart is empty", () => {
    render(<CartModal {...defaultProps} />);
    expect(screen.queryByText(/proceed to checkout/i)).not.toBeInTheDocument();
  });

  it("handles overlay click without closing when clicking modal content", async () => {
    const onClose = vi.fn();
    render(<CartModal {...defaultProps} onClose={onClose} />);

    const modalContainer = screen
      .getByText("Shopping Cart")
      .closest(".cart-modal__container");
    await userEvent.click(modalContainer!);

    expect(onClose).not.toHaveBeenCalled();
  });
});
