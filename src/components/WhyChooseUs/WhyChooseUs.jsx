import { Flame, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../../data/siteData';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './WhyChooseUs.css';

const ICON_MAP = {
  Flame,
  Zap,
  ShieldCheck,
  Sparkles,
};

export default function WhyChooseUs() {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section
      id="why-us"
      ref={sectionRef}
      className={`section-pad why-section reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">
            <Sparkles size={14} />
            <span>BIZNING USTUNLIKLAR</span>
          </div>
          <h2 className="section-title">
            Nega aynan <span>Chef Burger?</span>
          </h2>
          <p className="section-subtitle">
            Har bir tafsilotda mukammallik — sifat, tezlik va unutilmas ta’m.
          </p>
        </div>

        <div className="why-grid">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || Flame;
            return (
              <div key={item.id} className="why-card">
                <span className="why-card__num">0{idx + 1}</span>
                <div className="why-card__icon">
                  <Icon size={28} />
                </div>
                <h3 className="why-card__title">{item.title}</h3>
                <p className="why-card__desc">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
