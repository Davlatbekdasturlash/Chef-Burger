import { useState } from 'react';
import { Award, ChefHat, Clock, Leaf, Sparkles } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import './AboutSection.css';

const ABOUT_PILLARS = [
  { icon: Leaf, title: 'Yangi mahsulotlar', text: 'Har kuni saralangan halol go‘sht va sabzavotlar' },
  { icon: Award, title: 'Sifatli taom', text: 'Xalqaro standartlarga mos maxsus retseptura' },
  { icon: ChefHat, title: 'Professional oshpazlar', text: 'Tajribali grill ustalari tomonidan tayyorlanadi' },
  { icon: Clock, title: 'Tez xizmat', text: 'Issiq va sifatli taomlar qisqa muddatda' },
];

export default function AboutSection() {
  const [sectionRef, isVisible] = useScrollReveal();
  const [expanded, setExpanded] = useState(false);

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`section-pad about-section reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container about-grid">
        <div className="about-media">
          <div className="about-media__frame">
            <img
              src="/images/about-chef.jpg"
              alt="Chef Burger professional oshpazi taom tayyorlamoqda"
            />
            <div className="about-media__badge">
              <strong>7+ YIL</strong>
              <span>Oshxona tajribasi</span>
            </div>
          </div>
        </div>

        <div className="about-content">
          <div className="section-eyebrow">
            <Sparkles size={14} />
            <span>BIZ HAQIMIZDA</span>
          </div>

          <h2 className="section-title about-title">
            Chef Burger — <span>mazanning yangi darajasi!</span>
          </h2>

          <p className="about-desc">
            Bizning maqsadimiz — har bir mijozga eng mazali taomlarni, sifatli
            xizmat va katta mamnuniyat taqdim etish. Har bir burgerimiz jonli
            olovda pishirilgan sersuv kotlet va maxsus souslar bilan yaratiladi.
          </p>

          {expanded && (
            <div className="about-extra">
              <p>
                2019-yildan beri Toshkent shahrida faoliyat yuritayotgan Chef
                Burger brendi bugungi kunda 10 000 dan ortiq doimiy mijozlar
                ishonchini qozongan. Bizning nonlarimiz har tong o‘z novvoyxonamizda
                yopiladi, go‘sht esa hech qachon muzlatilmagan holda ishlatiladi.
              </p>
            </div>
          )}

          <div className="about-pillars">
            {ABOUT_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="about-pillar">
                  <span className="about-pillar__icon">
                    <Icon size={20} />
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            className="btn btn-gold"
            onClick={() => setExpanded((prev) => !prev)}
          >
            {expanded ? "Qisqacha ko'rish" : "Biz haqimizda ko'proq"}
          </button>
        </div>
      </div>
    </section>
  );
}
