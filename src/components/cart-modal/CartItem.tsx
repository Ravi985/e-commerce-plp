import React from "react";
import Button from "../button/Button";
import type { CartItem as CartItemType } from "../../types";
import { MinusIcon, PlusIcon, TrashIcon } from "../icons";
interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (productId: number, change: number) => void;
  onRemoveItem: (productId: number) => void;
}
export const CartItem: React.FC<CartItemProps> = ({
  item,
  onUpdateQuantity,
  onRemoveItem,
}) => {
  const { product, quantity } = item;

  return (
    <div className="cart-item">
      <div className="cart-item__image-wrapper">
        <img
          src={product.image}
          alt={product.title}
          className="cart-item__image"
        />
      </div>

      <div className="cart-item__details">
        <h3 className="cart-item__title">{product.title}</h3>
        <p className="cart-item__price">${product.price.toFixed(2)}</p>

        <div className="cart-item__actions">
          <div className="cart-item__quantity">
            <Button
              variant="icon-only"
              className="cart-item__quantity-btn cart-item__quantity-btn--decrease"
              onClick={() => onUpdateQuantity(product.id, -1)}
              aria-label="Decrease quantity"
              iconSize={16}
              icon={<MinusIcon />}
            />
            <span className="cart-item__quantity-value">{quantity}</span>
            <Button
              variant="icon-only"
              className="cart-item__quantity-btn cart-item__quantity-btn--increase"
              onClick={() => onUpdateQuantity(product.id, 1)}
              aria-label="Increase quantity"
              iconSize={16}
              icon={<PlusIcon />}
            />
          </div>

          <Button
            variant="icon-only"
            className="cart-item__remove-btn"
            onClick={() => onRemoveItem(product.id)}
            aria-label="Remove item"
            iconSize={20}
            icon={<TrashIcon />}
          />
        </div>
      </div>
    </div>
  );
};
