import React, { useMemo, useCallback } from "react";
import "./CartModal.scss";
import { CartHeader } from "./CartHeader";
import { CartEmptyState } from "./CartEmptyState";
import { CartItem } from "./CartItem";
import { CartFooter } from "./CartFooter";
import type { CartItem as CartItemType } from "../../types";
import { getTotalItems, getSubtotal } from "../../utils/cartCalculator";
export interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItemType[];
  onUpdateQuantity: (productId: number, change: number) => void;
  onRemoveItem: (productId: number) => void;
  onCheckout?: () => void;
}

const CartModal: React.FC<CartModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}) => {
  const subtotal = useMemo(() => getSubtotal(cartItems), [cartItems]);

  const totalItems = useMemo(() => getTotalItems(cartItems), [cartItems]);
  const handleOverlayClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (e.target === e.currentTarget) onClose();
    },
    [onClose],
  );

  if (!isOpen) return null;

  return (
    <div className="cart-modal" onClick={handleOverlayClick}>
      <div className="cart-modal__overlay" onClick={onClose} />
      <div className="cart-modal__container">
        <CartHeader totalItems={totalItems} onClose={onClose} />
        <div className="cart-modal__body">
          {cartItems.length === 0 ? (
            <CartEmptyState />
          ) : (
            <div className="cart-modal__items">
              {cartItems.map((item) => (
                <CartItem
                  key={item.product.id}
                  item={item}
                  onUpdateQuantity={onUpdateQuantity}
                  onRemoveItem={onRemoveItem}
                />
              ))}
            </div>
          )}
        </div>
        {cartItems.length > 0 && (
          <CartFooter total={subtotal} onCheckout={onCheckout} />
        )}
      </div>
    </div>
  );
};

export default React.memo(CartModal);
