import React, { useMemo } from "react";
import "./ProductCard.scss";
import Button from "../button/Button";
import { useCart } from "../../contexts/CartContext";
import type { Product } from "../../types";
import { getItemQuantity } from "../../utils/cartCalculator";
const ProductCard: React.FC<Product> = ({
  id,
  title,
  description,
  image,
  price,
}) => {
  const { addToCart, cartItems } = useCart();

  const handleAddToCart = () => {
    addToCart({ id, title, description, image, price });
  };

  const quantityInCart = useMemo(
    () => getItemQuantity(cartItems, id),
    [cartItems, id],
  );

  const formattedPrice = useMemo(() => {
    return `$${price.toFixed(2)}`;
  }, [price]);

  return (
    <div className="item-card">
      <div className="item-card__image-wrapper">
        <img
          src={image}
          alt={title}
          className="item-card__image"
          loading="lazy"
        />
      </div>

      <div className="item-card__content">
        <h3 className="item-card__title">{title}</h3>
        <p className="item-card__description">{description}</p>

        <div className="item-card__footer">
          <span className="item-card__price">{formattedPrice}</span>
          <Button
            label={
              quantityInCart > 0
                ? `Add to cart (${quantityInCart})`
                : "Add to cart"
            }
            onClick={handleAddToCart}
            aria-label={`Add ${title} to cart`}
          />
        </div>
      </div>
    </div>
  );
};

export default React.memo(ProductCard);
