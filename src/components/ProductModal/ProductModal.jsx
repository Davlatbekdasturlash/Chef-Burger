import { useState } from 'react';
import { Clock, Flame, Heart, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { formatPrice } from '../../utils/formatPrice';
import './ProductModal.css';

export default function ProductModal({
  product,
  isFavorite,
  onToggleFavorite,
  onClose,
  onAddToCart,
}) {
  const [qty, setQty] = useState(1);

  if (!product) return null;

  const handleAdd = () => {
    onAddToCart(product, qty);
    onClose();
  };

  return (
    <div className="product-modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="product-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="product-modal__close"
          aria-label="Yopish"
          onClick={onClose}
        >
          <X size={20} />
        </button>

        <div className="product-modal__media">
          <img src={product.image} alt={product.name} />
          {product.badge && <span className="product-modal__badge">{product.badge}</span>}
        </div>

        <div className="product-modal__body">
          <div className="product-modal__top">
            <span className="product-modal__cat">{product.category}</span>
            <button
              type="button"
              className={`product-modal__fav ${isFavorite ? 'is-active' : ''}`}
              onClick={() => onToggleFavorite(product.id)}
              aria-label="Sevimlilarga qo'shish"
            >
              <Heart size={18} fill={isFavorite ? '#FFB800' : 'none'} />
            </button>
          </div>

          <h2 className="product-modal__title">{product.name}</h2>
          <p className="product-modal__desc">{product.description}</p>

          <div className="product-modal__stats">
            <span>
              <Clock size={15} /> {product.prepTime}
            </span>
            <span>
              <Flame size={15} /> {product.calories}
            </span>
          </div>

          {product.ingredients && (
            <div className="product-modal__ingredients">
              <h4>Tarkibi:</h4>
              <ul>
                {product.ingredients.map((ing) => (
                  <li key={ing}>{ing}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="product-modal__footer">
            <div className="product-modal__qty">
              <button
                type="button"
                aria-label="Kamaytirish"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
              >
                <Minus size={16} />
              </button>
              <span>{qty}</span>
              <button
                type="button"
                aria-label="Ko'paytirish"
                onClick={() => setQty((q) => q + 1)}
              >
                <Plus size={16} />
              </button>
            </div>

            <button type="button" className="btn btn-gold product-modal__add" onClick={handleAdd}>
              <ShoppingBag size={17} />
              <span>Qo&apos;shish &bull; {formatPrice(product.price * qty)}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
