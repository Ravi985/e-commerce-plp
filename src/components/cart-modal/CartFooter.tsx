import React from "react";
import Button from "../button/Button";

interface CartFooterProps {
  total: number;
  onCheckout?: () => void;
}

export const CartFooter: React.FC<CartFooterProps> = ({ total, onCheckout }) => (
  <div className="cart-modal__footer">
    <div className="cart-modal__summary">
      <div className="cart-modal__summary-row cart-modal__summary-row--total">
        <span className="cart-modal__summary-label">Total</span>
        <span className="cart-modal__summary-value cart-modal__summary-value--total">
          ${total.toFixed(2)}
        </span>
      </div>
    </div>
    <Button
      className="cart-modal__checkout-btn"
      onClick={onCheckout}
      label="Proceed to Checkout"
    />
  </div>
);
