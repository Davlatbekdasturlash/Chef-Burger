import { useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatPrice } from '../../utils/formatPrice';
import './CartDrawer.css';

export default function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [formError, setFormError] = useState('');
  const [orderPlaced, setOrderPlaced] = useState(false);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = subtotal >= 100000 || subtotal === 0 ? 0 : 12000;
  const total = subtotal + deliveryFee;

  const handleCheckout = (e) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim() || !customerAddress.trim()) {
      setFormError("Iltimos, ism, telefon raqam va manzilni to'liq kiriting.");
      return;
    }
    setFormError('');
    setOrderPlaced(true);
    onClearCart();
  };

  const handleResetAndClose = () => {
    setOrderPlaced(false);
    setCustomerName('');
    setCustomerPhone('');
    setCustomerAddress('');
    onClose();
  };

  return (
    <div className="cart-backdrop" role="dialog" aria-modal="true" onClick={handleResetAndClose}>
      <aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="cart-drawer__header">
          <div className="cart-drawer__title">
            <ShoppingBag size={20} color="#FFB800" />
            <h3>Savatcha</h3>
          </div>
          <button
            type="button"
            className="cart-drawer__close"
            onClick={handleResetAndClose}
            aria-label="Savatni yopish"
          >
            <X size={20} />
          </button>
        </div>

        {orderPlaced ? (
          <div className="cart-success">
            <CheckCircle2 size={56} color="#FFB800" />
            <h4>Buyurtmangiz qabul qilindi!</h4>
            <p>
              Operatorlarimiz tez orada siz bilan bog&apos;lanadi. Taomingiz
              30 daqiqa ichida issiq holda yetkaziladi.
            </p>
            <button type="button" className="btn btn-gold" onClick={handleResetAndClose}>
              Bosh sahifaga qaytish
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="cart-empty">
            <ShoppingBag size={52} color="#555555" />
            <h4>Savatchangiz bo&apos;sh</h4>
            <p>Menudan eng mazali burger va combo to&apos;plamlarni tanlang!</p>
            <a href="#menu" className="btn btn-gold" onClick={onClose}>
              Menuni ko&apos;rish
            </a>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {items.map((item) => (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} />
                  <div className="cart-item__info">
                    <strong>{item.name}</strong>
                    <span>{formatPrice(item.price)}</span>
                    <div className="cart-item__controls">
                      <button
                        type="button"
                        aria-label="Kamaytirish"
                        onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                      >
                        <Minus size={14} />
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        aria-label="Ko'paytirish"
                        onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="cart-item__remove"
                    aria-label={`${item.name} o'chirish`}
                    onClick={() => onRemoveItem(item.id)}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>

            <form className="cart-checkout" onSubmit={handleCheckout}>
              <div className="cart-summary">
                <div>
                  <span>Taomlar summasi</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div>
                  <span>Yetkazib berish</span>
                  <span>{deliveryFee === 0 ? 'Bepul' : formatPrice(deliveryFee)}</span>
                </div>
                <div className="cart-summary__total">
                  <strong>Jami:</strong>
                  <strong>{formatPrice(total)}</strong>
                </div>
              </div>

              <div className="cart-form-fields">
                <input
                  type="text"
                  placeholder="Ismingiz"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                />
                <input
                  type="tel"
                  placeholder="+998 90 123 45 67"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                />
                <input
                  type="text"
                  placeholder="Yetkazib berish manzili"
                  value={customerAddress}
                  onChange={(e) => setCustomerAddress(e.target.value)}
                />
              </div>

              {formError && <p className="cart-form-error">{formError}</p>}

              <button type="submit" className="btn btn-gold" style={{ width: '100%' }}>
                Buyurtmani tasdiqlash
              </button>
            </form>
          </>
        )}
      </aside>
    </div>
  );
}
