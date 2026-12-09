import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, MessageSquareQuote, Star } from 'lucide-react';
import { REVIEWS_DATA } from '../../data/siteData';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './ReviewsSection.css';

export default function ReviewsSection() {
  const [sectionRef, isVisible] = useScrollReveal();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);

  useEffect(() => {
    const updateView = () => {
      if (window.innerWidth < 680) setCardsPerView(1);
      else if (window.innerWidth < 1040) setCardsPerView(2);
      else setCardsPerView(3);
    };
    updateView();
    window.addEventListener('resize', updateView);
    return () => window.removeEventListener('resize', updateView);
  }, []);

  const maxIndex = Math.max(0, REVIEWS_DATA.length - cardsPerView);
  const safeIndex = Math.min(currentIndex, maxIndex);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  return (
    <section
      id="reviews"
      ref={sectionRef}
      className={`section-pad reviews-section reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="reviews-top">
          <div className="section-header reviews-header">
            <div className="section-eyebrow">
              <MessageSquareQuote size={14} />
              <span>MIJOZLAR BAHOSI</span>
            </div>
            <h2 className="section-title">
              Mijozlarimiz <span>Fikri</span>
            </h2>
            <p className="section-subtitle">
              Minglab mamnun mehmonlarimizning samimiy taassurotlari
            </p>
          </div>

          <div className="reviews-controls">
            <button
              type="button"
              className="reviews-arrow"
              onClick={handlePrev}
              aria-label="Oldingi fikrlar"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              type="button"
              className="reviews-arrow"
              onClick={handleNext}
              aria-label="Keyingi fikrlar"
            >
              <ChevronRight size={22} />
            </button>
          </div>
        </div>

        <div className="reviews-viewport">
          <div
            className="reviews-track"
            style={{
              transform: `translateX(-${safeIndex * (100 / cardsPerView)}%)`,
            }}
          >
            {REVIEWS_DATA.map((review) => (
              <div
                key={review.id}
                className="review-slide"
                style={{ flex: `0 0 ${100 / cardsPerView}%` }}
              >
                <article className="review-card">
                  <div className="review-card__stars">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="#FFB800" color="#FFB800" />
                    ))}
                  </div>

                  <p className="review-card__text">&ldquo;{review.text}&rdquo;</p>

                  <div className="review-card__author">
                    <span className="review-card__avatar">{review.avatar}</span>
                    <div>
                      <strong>{review.name}</strong>
                      <span>{review.role}</span>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        <div className="reviews-dots">
          {[...Array(maxIndex + 1)].map((_, idx) => (
            <button
              key={idx}
              type="button"
              className={`reviews-dot ${safeIndex === idx ? 'is-active' : ''}`}
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Slayd ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
