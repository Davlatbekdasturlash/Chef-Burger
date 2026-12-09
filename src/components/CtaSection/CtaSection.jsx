import { ArrowRight, Flame } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './CtaSection.css';

export default function CtaSection({ onOrderClick }) {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section
      ref={sectionRef}
      className={`section-pad cta-section reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="cta-banner">
          <div className="cta-banner__glow" aria-hidden="true" />

          <div className="cta-banner__content">
            <div className="section-eyebrow">
              <Flame size={14} />
              <span>TEZKOR YETKAZIB BERISH</span>
            </div>

            <h2 className="cta-banner__title">
              Endi och <span>qolmang!</span>
            </h2>

            <p className="cta-banner__desc">
              Hozir buyurtma bering va mazali taomdan bahramand bo&apos;ling!
              Issiq burgerlar, qarsildoq fri va muzdek ichimliklar 30 daqiqada eshigingizda.
            </p>

            <div className="cta-banner__actions">
              <button
                type="button"
                className="btn btn-gold cta-banner__btn"
                onClick={onOrderClick}
              >
                Buyurtma berish
                <ArrowRight size={18} />
              </button>
              <a href="tel:+998712004545" className="btn btn-outline">
                +998 71 200 45 45
              </a>
            </div>
          </div>

          <div className="cta-banner__visual">
            <img src="/images/burger-cheese.jpg" alt="Issiq Cheese Burger" />
          </div>
        </div>
      </div>
    </section>
  );
}
