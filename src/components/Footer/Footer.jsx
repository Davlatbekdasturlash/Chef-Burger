import { useState } from 'react';
import { ArrowRight, CheckCircle2, ChefHat, Phone, Send } from 'lucide-react';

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
import './Footer.css';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);

    if (!isValid) {
      setError("Iltimos, to'g'ri elektron pochta manzilini kiriting.");
      return;
    }

    setError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <a href="#hero" className="footer-logo">
              <span className="footer-logo__icon">
                <ChefHat size={22} />
              </span>
              <span>
                Chef <span>Burger</span>
              </span>
            </a>
            <p className="footer-desc">
              Olovda pishirilgan premium burgerlar, hot-doglar va muzdek
              ichimliklar. Toshkentdagi eng mazali fast-food tajribasi.
            </p>
            <div className="footer-socials">
              <a
                href="https://t.me/chefburger_uz"
                target="_blank"
                rel="noreferrer"
                aria-label="Telegram"
              >
                <Send size={18} />
              </a>
              <a
                href="https://instagram.com/chefburger.uz"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <InstagramIcon size={18} />
              </a>
              <a href="tel:+998712004545" aria-label="Telefon">
                <Phone size={18} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="footer-col">
            <h4>Navigatsiya</h4>
            <ul>
              <li><a href="#hero">Bosh sahifa</a></li>
              <li><a href="#menu">Menu</a></li>
              <li><a href="#about">Biz haqimizda</a></li>
              <li><a href="#offers">Aksiyalar</a></li>
              <li><a href="#gallery">Galereya</a></li>
              <li><a href="#contact">Aloqa</a></li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="footer-col">
            <h4>Aloqa va Ish vaqti</h4>
            <ul className="footer-info-list">
              <li>+998 71 200 45 45</li>
              <li>Amir Temur ko&apos;chasi, 45-uy, Toshkent</li>
              <li>Har kuni: 10:00 — 02:00</li>
              <li>info@chefburger.uz</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="footer-col">
            <h4>Yangiliklar va Aksiyalar</h4>
            <p className="footer-news-text">
              Maxsus chegirmalar va yangi burgerlar haqida birinchi bo&apos;lib xabardor bo&apos;ling.
            </p>
            <form className="footer-form" onSubmit={handleSubscribe} noValidate>
              <div className="footer-input-wrap">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Email manzilingiz..."
                  aria-label="Email manzilingiz"
                />
                <button type="submit" aria-label="Obuna bo'lish">
                  <ArrowRight size={18} />
                </button>
              </div>
              {error && <span className="footer-error">{error}</span>}
              {subscribed && (
                <span className="footer-success">
                  <CheckCircle2 size={15} />
                  Muvaffaqiyatli obuna bo&apos;ldingiz!
                </span>
              )}
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Chef Burger. Barcha huquqlar himoyalangan.</p>
          <p>Premium Fast-Food &bull; Toshkent</p>
        </div>
      </div>
    </footer>
  );
}
