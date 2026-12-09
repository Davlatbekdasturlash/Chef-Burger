import { useEffect, useState } from 'react';
import { ChefHat, Menu, ShoppingBag, X } from 'lucide-react';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Bosh sahifa', href: '#hero' },
  { label: 'Menu', href: '#menu' },
  { label: 'Biz haqimizda', href: '#about' },
  { label: 'Aksiyalar', href: '#offers' },
  { label: 'Galereya', href: '#gallery' },
  { label: 'Aloqa', href: '#contact' },
];

export default function Navbar({ cartCount, onOpenCart }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#hero" className="navbar__logo" aria-label="Chef Burger bosh sahifa">
          <span className="navbar__logo-icon">
            <ChefHat size={22} strokeWidth={2.2} />
          </span>
          <span className="navbar__logo-text">
            Chef <span>Burger</span>
          </span>
        </a>

        <nav className="navbar__nav" aria-label="Asosiy navigatsiya">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="navbar__link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <button
            type="button"
            className="navbar__cart-btn"
            onClick={onOpenCart}
            aria-label="Savatni ochish"
          >
            <ShoppingBag size={20} />
            {cartCount > 0 && <span className="navbar__cart-badge">{cartCount}</span>}
          </button>

          <a href="#menu" className="btn btn-gold navbar__order-btn">
            Buyurtma
          </a>

          <button
            type="button"
            className="navbar__mobile-toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Menyuni ochish"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`navbar__drawer ${mobileOpen ? 'is-open' : ''}`}>
        <div className="navbar__drawer-links">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="navbar__drawer-link"
              onClick={handleLinkClick}
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="navbar__drawer-footer">
          <button
            type="button"
            className="btn btn-gold"
            style={{ width: '100%' }}
            onClick={() => {
              setMobileOpen(false);
              onOpenCart();
            }}
          >
            <ShoppingBag size={18} />
            Buyurtma ({cartCount})
          </button>
        </div>
      </div>
    </header>
  );
}
