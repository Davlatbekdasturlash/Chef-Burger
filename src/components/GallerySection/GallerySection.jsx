import { useState } from 'react';
import { Camera, X, ZoomIn } from 'lucide-react';
import { GALLERY_ITEMS } from '../../data/siteData';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './GallerySection.css';

export default function GallerySection() {
  const [sectionRef, isVisible] = useScrollReveal();
  const [lightboxItem, setLightboxItem] = useState(null);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className={`section-pad gallery-section reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <div className="section-eyebrow">
            <Camera size={14} />
            <span>FOTO LAVHALAR</span>
          </div>
          <h2 className="section-title">
            Bizning <span>Galereya</span>
          </h2>
          <p className="section-subtitle">
            Olovda pishirilgan taomlarimiz va zamonaviy restoran muhiti
          </p>
        </div>

        <div className="gallery-grid">
          {GALLERY_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`gallery-item gallery-item--${item.span}`}
              onClick={() => setLightboxItem(item)}
            >
              <img src={item.image} alt={item.title} loading="lazy" />
              <div className="gallery-item__overlay">
                <span className="gallery-item__tag">{item.tag}</span>
                <div className="gallery-item__bottom">
                  <h3>{item.title}</h3>
                  <span className="gallery-item__zoom">
                    <ZoomIn size={18} />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {lightboxItem && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="gallery-lightbox__card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="gallery-lightbox__close"
              aria-label="Yopish"
              onClick={() => setLightboxItem(null)}
            >
              <X size={22} />
            </button>
            <img src={lightboxItem.image} alt={lightboxItem.title} />
            <div className="gallery-lightbox__info">
              <span>{lightboxItem.tag}</span>
              <h3>{lightboxItem.title}</h3>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
