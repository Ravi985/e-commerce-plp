import React from "react";
import Button from "../button/Button";
import { CloseIcon } from "../icons";

interface CartHeaderProps {
  totalItems: number;
  onClose: () => void;
}
export const CartHeader: React.FC<CartHeaderProps> = ({
  totalItems,
  onClose,
}) => (
  <div className="cart-modal__header">
    <div className="cart-modal__header-content">
      <h2 className="cart-modal__title">Shopping Cart</h2>
      <p className="cart-modal__subtitle">
        {totalItems} {totalItems === 1 ? "item" : "items"}
      </p>
    </div>
    <Button
      variant="icon-only"
      className="cart-modal__close-btn"
      onClick={onClose}
      aria-label="Close cart"
      icon={<CloseIcon />}
    />
  </div>
);
