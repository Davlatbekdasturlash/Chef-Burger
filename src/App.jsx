import { useCallback, useEffect, useState } from 'react';
import { MENU_ITEMS } from './data/menuData';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import MenuSection from './components/MenuSection/MenuSection';
import AboutSection from './components/AboutSection/AboutSection';
import WhyChooseUs from './components/WhyChooseUs/WhyChooseUs';
import GallerySection from './components/GallerySection/GallerySection';
import ReviewsSection from './components/ReviewsSection/ReviewsSection';
import OffersSection from './components/OffersSection/OffersSection';
import CtaSection from './components/CtaSection/CtaSection';
import ContactSection from './components/ContactSection/ContactSection';
import Footer from './components/Footer/Footer';
import ProductModal from './components/ProductModal/ProductModal';
import CartDrawer from './components/CartDrawer/CartDrawer';

export default function App() {
  const [activeCategory, setActiveCategory] = useState('Barchasi');
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    if (!toastMessage) return undefined;
    const timer = setTimeout(() => setToastMessage(''), 2600);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
  }, []);

  const handleAddToCart = useCallback(
    (product, quantity = 1) => {
      setCart((prev) => {
        const existing = prev.find((item) => item.id === product.id);
        if (existing) {
          return prev.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
        }
        return [...prev, { ...product, quantity }];
      });
      showToast(`${product.name} savatga qo'shildi`);
    },
    [showToast]
  );

  const handleUpdateQty = useCallback((id, newQty) => {
    if (newQty <= 0) {
      setCart((prev) => prev.filter((item) => item.id !== id));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: newQty } : item))
    );
  }, []);

  const handleRemoveItem = useCallback((id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const handleClearCart = useCallback(() => {
    setCart([]);
  }, []);

  const handleToggleFavorite = useCallback((id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fid) => fid !== id) : [...prev, id]
    );
  }, []);

  const scrollToMenu = () => {
    const el = document.getElementById('menu');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <Navbar cartCount={totalCartCount} onOpenCart={() => setIsCartOpen(true)} />

      <main>
        <Hero onOrderClick={scrollToMenu} />

        <MenuSection
          items={MENU_ITEMS}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          onAddToCart={handleAddToCart}
          onSelectProduct={setSelectedProduct}
        />

        <AboutSection />

        <WhyChooseUs />

        <GallerySection />

        <ReviewsSection />

        <OffersSection menuItems={MENU_ITEMS} onAddToCart={handleAddToCart} />

        <CtaSection onOrderClick={scrollToMenu} />

        <ContactSection />
      </main>

      <Footer />

      <ProductModal
        product={selectedProduct}
        isFavorite={
          selectedProduct ? favorites.includes(selectedProduct.id) : false
        }
        onToggleFavorite={handleToggleFavorite}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {toastMessage && (
        <div className="toast-banner" role="status" aria-live="polite">
          <span className="toast-dot" />
          <span>{toastMessage}</span>
        </div>
      )}
    </>
  );
}
