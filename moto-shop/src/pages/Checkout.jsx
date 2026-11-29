import { useState } from 'react';
import { Link } from 'react-router-dom';
import { finalPrice, money } from '../data/motorcycles.js';
import { useStore, DELIVERY_FEE } from '../context/Store.jsx';

// Configurable payment methods. Wire real processing (e.g. Stripe) on the backend later.
const PAYMENTS = [
  { id: 'card', label: 'Credit / debit card' },
  { id: 'bank', label: 'Bank transfer' },
  { id: 'cod', label: 'Pay on delivery / pickup' },
];

const INIT = { name: '', email: '', phone: '', address: '', city: '', zip: '', delivery: 'delivery', payment: 'card', card: '', exp: '', cvc: '' };

function validate(f) {
  const e = {};
  if (f.name.trim().length < 2) e.name = 'Enter your full name.';
  if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Enter a valid email address.';
  if (!/^[+\d][\d\s-]{6,}$/.test(f.phone)) e.phone = 'Enter a valid phone number.';
  if (f.delivery === 'delivery') {
    if (f.address.trim().length < 5) e.address = 'Enter your delivery address.';
    if (f.city.trim().length < 2) e.city = 'Enter your city.';
    if (!/^\d{4,6}$/.test(f.zip)) e.zip = 'Enter a 4 to 6 digit postal code.';
  }
  if (f.payment === 'card') {
    if (!/^\d{16}$/.test(f.card.replace(/\s/g, ''))) e.card = 'Card number must have 16 digits.';
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(f.exp)) e.exp = 'Use MM/YY.';
    if (!/^\d{3,4}$/.test(f.cvc)) e.cvc = '3 or 4 digits.';
  }
  return e;
}

function Field({ label, id, form, set, errors, ...rest }) {
  return (
    <label className="field" htmlFor={id}>{label}
      <input id={id} value={form[id]} onChange={(e) => set({ ...form, [id]: e.target.value })} aria-invalid={!!errors[id]} aria-describedby={errors[id] ? id + '-e' : undefined} {...rest} />
      {errors[id] && <span className="error" id={id + '-e'} role="alert">{errors[id]}</span>}
    </label>
  );
}

export default function Checkout() {
  const { items, subtotal, discount, clearCart, user } = useStore();
  const [form, setForm] = useState({ ...INIT, name: user?.name || '', email: user?.email || '' });
  const [errors, setErrors] = useState({});
  const [order, setOrder] = useState(null);
  const [busy, setBusy] = useState(false);

  if (order) return (
    <div className="wrap section empty"><h1>Order placed</h1><p>Thank you, {order.name}. Your order <b>{order.id}</b> total is {money(order.total)}. A confirmation will be sent to {order.email}.</p><Link className="btn" to="/shop">Continue shopping</Link></div>
  );
  if (!items.length) return <div className="wrap section empty"><h1>Nothing to check out</h1><p>Your cart is empty.</p><Link className="btn" to="/shop">Browse motorcycles</Link></div>;

  const fee = form.delivery === 'delivery' ? DELIVERY_FEE : 0;
  const total = subtotal - discount + fee;

  const submit = (e) => {
    e.preventDefault();
    const err = validate(form); setErrors(err);
    if (Object.keys(err).length) { document.getElementById(Object.keys(err)[0])?.focus(); return; }
    setBusy(true);
    setTimeout(() => { setOrder({ id: 'AM-' + Date.now().toString().slice(-7), name: form.name, email: form.email, total }); clearCart(); setBusy(false); }, 900);
  };
  const props = { form, set: setForm, errors };

  return (
    <form className="wrap section cart" onSubmit={submit} noValidate>
      <div>
        <h1>Checkout</h1>
        <h2>Customer</h2>
        <div className="form-grid"><Field label="Full name" id="name" autoComplete="name" {...props} /><Field label="Email" id="email" type="email" autoComplete="email" {...props} /><Field label="Phone" id="phone" type="tel" autoComplete="tel" {...props} /></div>
        <h2>Delivery</h2>
        <fieldset className="opts">
          <label className="check"><input type="radio" name="delivery" checked={form.delivery === 'delivery'} onChange={() => setForm({ ...form, delivery: 'delivery' })} />Home delivery (+{money(DELIVERY_FEE)})</label>
          <label className="check"><input type="radio" name="delivery" checked={form.delivery === 'pickup'} onChange={() => setForm({ ...form, delivery: 'pickup' })} />Pick up at the store (free)</label>
        </fieldset>
        {form.delivery === 'delivery' && <div className="form-grid"><Field label="Address" id="address" autoComplete="street-address" {...props} /><Field label="City" id="city" {...props} /><Field label="Postal code" id="zip" inputMode="numeric" {...props} /></div>}
        <h2>Payment</h2>
        <fieldset className="opts">{PAYMENTS.map((p) => (
          <label key={p.id} className="check"><input type="radio" name="payment" checked={form.payment === p.id} onChange={() => setForm({ ...form, payment: p.id })} />{p.label}</label>
        ))}</fieldset>
        {form.payment === 'card' && <div className="form-grid"><Field label="Card number" id="card" inputMode="numeric" placeholder="1234 5678 9012 3456" autoComplete="cc-number" {...props} /><Field label="Expiry (MM/YY)" id="exp" placeholder="08/28" autoComplete="cc-exp" {...props} /><Field label="CVC" id="cvc" inputMode="numeric" autoComplete="cc-csc" {...props} /></div>}
        {form.payment === 'bank' && <p className="muted">Bank details will be sent by email after you place the order.</p>}
        <p className="muted">Demo store: no payment is processed and card data is never stored.</p>
      </div>
      <aside className="summary">
        <h2>Order summary</h2>
        {items.map((i) => <p key={i.key} className="sum-line"><span>{i.qty} × {i.bike.brand} {i.bike.name} ({i.color})</span><span>{money(finalPrice(i.bike) * i.qty)}</span></p>)}
        <dl><dt>Motorcycles</dt><dd>{money(subtotal)}</dd>
          {discount > 0 && <><dt>Discount</dt><dd>-{money(discount)}</dd></>}
          <dt>Delivery fee</dt><dd>{fee ? money(fee) : 'Free'}</dd>
          <dt><b>Total</b></dt><dd><b>{money(total)}</b></dd></dl>
        <button className="btn lg block" disabled={busy}>{busy ? 'Placing order…' : 'Place order'}</button>
      </aside>
    </form>
  );
}
