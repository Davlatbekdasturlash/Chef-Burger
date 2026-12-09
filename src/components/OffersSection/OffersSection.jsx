import { ShoppingBag, Tag } from 'lucide-react';
import { SPECIAL_OFFERS } from '../../data/siteData';
import { formatPrice } from '../../utils/formatPrice';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './OffersSection.css';

export default function OffersSection({ menuItems, onAddToCart }) {
  const [sectionRef, isVisible] = useScrollReveal();

  const handleOfferOrder = (offer) => {
    const matched = menuItems.find((m) => m.id === offer.menuId) || {
      id: offer.id,
      name: offer.title,
      price: offer.price,
      image: offer.image,
      category: 'Aksiyalar',
    };
    onAddToCart(matched);
  };

  return (
    <section
      id="offers"
      ref={sectionRef}
      className={`section-pad offers-section reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">
            <Tag size={14} />
            <span>CHEGIRMALAR</span>
          </div>
          <h2 className="section-title">
            Maxsus <span>Aksiyalar</span>
          </h2>
          <p className="section-subtitle">
            Eng mashhur combo to&apos;plamlar va kunlik foydali takliflar
          </p>
        </div>

        <div className="offers-grid">
          {SPECIAL_OFFERS.map((offer) => (
            <article key={offer.id} className="offer-card">
              <div className="offer-card__media">
                <img src={offer.image} alt={offer.title} loading="lazy" />
                <span className="offer-card__badge">{offer.discount}</span>
              </div>

              <div className="offer-card__body">
                <h3>{offer.title}</h3>
                <p>{offer.description}</p>

                <div className="offer-card__footer">
                  <div className="offer-card__prices">
                    <span className="offer-card__old">
                      {formatPrice(offer.oldPrice)}
                    </span>
                    <strong className="offer-card__new">
                      {formatPrice(offer.price)}
                    </strong>
                  </div>

                  <button
                    type="button"
                    className="btn btn-gold offer-card__btn"
                    onClick={() => handleOfferOrder(offer)}
                  >
                    <ShoppingBag size={16} />
                    Buyurtma
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
