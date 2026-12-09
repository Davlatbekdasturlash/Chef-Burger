import { Clock, MapPin, Phone, Send } from 'lucide-react';

function InstagramIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './ContactSection.css';

export default function ContactSection() {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section
      id="contact"
      ref={sectionRef}
      className={`section-pad contact-section reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">
            <MapPin size={14} />
            <span>BIZ BILAN BOG&apos;LANISH</span>
          </div>
          <h2 className="section-title">
            Bizning <span>Manzil va Aloqa</span>
          </h2>
          <p className="section-subtitle">
            Savollaringiz bormi yoki stol band qilmoqchimisiz? Biz har kuni xizmatingizdamiz.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-cards">
            <div className="contact-card">
              <span className="contact-card__icon">
                <Phone size={22} />
              </span>
              <div>
                <h3>Telefon raqam</h3>
                <a href="tel:+998712004545">+998 71 200 45 45</a>
                <p>Buyurtmalar va yetkazib berish markazi</p>
              </div>
            </div>

            <div className="contact-card">
              <span className="contact-card__icon">
                <MapPin size={22} />
              </span>
              <div>
                <h3>Restoran manzili</h3>
                <strong>Toshkent sh., Amir Temur ko&apos;chasi, 45-uy</strong>
                <p>Mo&apos;ljal: Oloy bozori ro&apos;parasi</p>
              </div>
            </div>

            <div className="contact-card">
              <span className="contact-card__icon">
                <Clock size={22} />
              </span>
              <div>
                <h3>Ish vaqti</h3>
                <strong>Har kuni: 10:00 — 02:00</strong>
                <p>Dam olish kunlarisiz xizmat ko&apos;rsatamiz</p>
              </div>
            </div>

            <div className="contact-socials">
              <a
                href="https://t.me/chefburger_uz"
                target="_blank"
                rel="noreferrer"
                className="contact-social-btn"
              >
                <Send size={18} />
                <span>Telegram</span>
              </a>
              <a
                href="https://instagram.com/chefburger.uz"
                target="_blank"
                rel="noreferrer"
                className="contact-social-btn"
              >
                <InstagramIcon size={18} />
                <span>Instagram</span>
              </a>
            </div>
          </div>

          <div className="contact-map">
            <iframe
              title="Chef Burger Toshkent xaritasi"
              src="https://www.openstreetmap.org/export/embed.html?bbox=69.272%2C41.312%2C69.292%2C41.324&layer=mapnik&marker=41.318%2C69.282"
              loading="lazy"
            />
            <div className="contact-map__badge">
              <MapPin size={16} />
              <span>Chef Burger Flagship — Toshkent</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
