import { ArrowRight, Flame, Star } from 'lucide-react';
import './Hero.css';

const AVATARS = [
  { initials: 'AK', bg: '#FFB800', color: '#080808' },
  { initials: 'MR', bg: '#2A2A2A', color: '#FFB800' },
  { initials: 'SA', bg: '#E09600', color: '#080808' },
  { initials: 'DT', bg: '#1E1E1E', color: '#FFFFFF' },
];

export default function Hero({ onOrderClick }) {
  return (
    <section id="hero" className="hero">
      <div className="hero__ambient-glow" aria-hidden="true" />
      <div className="hero__grid-bg" aria-hidden="true" />

      <div className="container hero__inner">
        {/* Left Content */}
        <div className="hero__content">
          <div className="hero__badge">
            <Flame size={15} />
            <span>ENG MAZALI TAOMLAR</span>
          </div>

          <h1 className="hero__title">
            Chef <span>Burger</span>
          </h1>

          <p className="hero__description">
            Mazali burger, hot-dog va sovuq ichimliklar — endi yanada mazali!
            Olovda pishirilgan sersuv kotletlar va premium ta’m uyg‘unligi.
          </p>

          <div className="hero__cta-group">
            <button type="button" className="btn btn-gold hero__btn-primary" onClick={onOrderClick}>
              Buyurtma berish
              <ArrowRight size={18} />
            </button>
            <a href="#menu" className="btn btn-outline">
              Menu ko&apos;rish
            </a>
          </div>

          <div className="hero__social-proof">
            <div className="hero__avatars">
              {AVATARS.map((av) => (
                <span
                  key={av.initials}
                  className="hero__avatar"
                  style={{ backgroundColor: av.bg, color: av.color }}
                >
                  {av.initials}
                </span>
              ))}
            </div>
            <div className="hero__rating-info">
              <div className="hero__stars">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} size={14} fill="#FFB800" color="#FFB800" />
                ))}
                <span>4.9</span>
              </div>
              <p className="hero__clients-text">+10K Mamnun mijozlar</p>
            </div>
          </div>
        </div>

        {/* Right Visual Stage */}
        <div className="hero__visual">
          <div className="hero__ring" aria-hidden="true" />

          <span className="hero__script-tag">Yana mazali!</span>

          <div className="hero__main-card">
            <img
              src="/images/burger-double.jpg"
              alt="Chef Burger Double Smash"
              className="hero__main-img"
            />
            <div className="hero__main-caption">
              <span className="hero__caption-badge">CHEF HIT</span>
              <div>
                <strong>Double Smash</strong>
                <span>79 000 so&apos;m</span>
              </div>
            </div>
          </div>

          {/* Floating side food items */}
          <div className="hero__float hero__float--hotdog">
            <img src="/images/hotdog-classic.jpg" alt="Grill Hot-Dog" />
            <div className="hero__float-label">
              <span>Hot-Dog</span>
              <strong>29 000 so&apos;m</strong>
            </div>
          </div>

          <div className="hero__float hero__float--fries">
            <img src="/images/fries-golden.jpg" alt="Oltin Kartoshka Fri" />
            <div className="hero__float-label">
              <span>Oltin Fri</span>
              <strong>22 000 so&apos;m</strong>
            </div>
          </div>

          <div className="hero__float hero__float--drink">
            <img src="/images/drink-cola.jpg" alt="Muzdek Coca-Cola" />
            <div className="hero__float-label">
              <span>Coca-Cola</span>
              <strong>15 000 so&apos;m</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
