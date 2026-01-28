import React from "react";
import { CartIcon } from "../icons";

export const CartEmptyState: React.FC = () => (
  <div className="cart-modal__empty">
    <CartIcon width={64} height={64} className="cart-modal__empty-icon" />
    <p className="cart-modal__empty-text">Your cart is empty</p>
    <p className="cart-modal__empty-subtext">
      Add some products to get started!
    </p>
  </div>
);
