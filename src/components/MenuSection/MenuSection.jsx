import { Heart, ShoppingBag, Sparkles } from 'lucide-react';
import { MENU_CATEGORIES } from '../../data/menuData';
import { formatPrice } from '../../utils/formatPrice';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './MenuSection.css';

export default function MenuSection({
  items,
  activeCategory,
  onSelectCategory,
  favorites,
  onToggleFavorite,
  onAddToCart,
  onSelectProduct,
}) {
  const [sectionRef, isVisible] = useScrollReveal();

  const filteredItems =
    activeCategory === 'Barchasi'
      ? items.slice(0, 10)
      : items.filter((item) => item.category === activeCategory);

  return (
    <section
      id="menu"
      ref={sectionRef}
      className={`section-pad menu-section reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container menu-section__container">
        <div className="section-header">
          <div className="section-eyebrow">
            <Sparkles size={14} />
            <span>PREMIUM TANLOV</span>
          </div>
          <h2 className="section-title">
            Bizning <span>Menu</span>
          </h2>
          <p className="section-subtitle">Siz uchun eng mazali taomlar</p>
        </div>

        {/* Category Filter Tabs */}
        <div className="menu-filters" role="tablist" aria-label="Menu kategoriyalari">
          {MENU_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`menu-filter-btn ${
                activeCategory === category ? 'is-active' : ''
              }`}
              onClick={() => onSelectCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* 5x2 Compact Equal-Size Product Grid */}
        <div className="menu-grid">
          {filteredItems.map((product) => {
            const isFav = favorites.includes(product.id);
            return (
              <article
                key={product.id}
                className="menu-card"
                onClick={() => onSelectProduct(product)}
              >
                <div className="menu-card__media">
                  <img src={product.image} alt={product.name} loading="lazy" />
                  <div className="menu-card__overlay" />

                  {product.badge && (
                    <span className="menu-card__badge">{product.badge}</span>
                  )}

                  <button
                    type="button"
                    className={`menu-card__fav ${isFav ? 'is-active' : ''}`}
                    aria-label={`${product.name} sevimlilarga qo'shish`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFavorite(product.id);
                    }}
                  >
                    <Heart size={15} fill={isFav ? '#FFB800' : 'none'} />
                  </button>
                </div>

                <div className="menu-card__body">
                  <h3 className="menu-card__title">{product.name}</h3>

                  <div className="menu-card__footer">
                    <div className="menu-card__price-wrap">
                      {product.oldPrice && (
                        <span className="menu-card__old-price">
                          {formatPrice(product.oldPrice)}
                        </span>
                      )}
                      <span className="menu-card__price">
                        {formatPrice(product.price)}
                      </span>
                    </div>

                    <button
                      type="button"
                      className="menu-card__add-btn"
                      aria-label={`${product.name} buyurtma qilish`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart(product);
                      }}
                    >
                      <ShoppingBag size={14} />
                      <span>Buyurtma</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
