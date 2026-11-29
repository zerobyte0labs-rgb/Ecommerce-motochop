import { useState } from 'react';
import { Link } from 'react-router-dom';
import { finalPrice, money } from '../data/motorcycles.js';
import MotoImage from '../components/MotoImage.jsx';
import { useStore } from '../context/Store.jsx';

export default function Cart() {
  const { items, subtotal, discount, code, promo, setQty, removeItem, applyCode, removeCode } = useStore();
  const [input, setInput] = useState('');
  const [err, setErr] = useState('');
  if (!items.length) return <div className="wrap section empty"><h1>Your cart is empty</h1><p>Add a motorcycle to start your order.</p><Link className="btn" to="/shop">Browse motorcycles</Link></div>;
  const apply = (e) => { e.preventDefault(); const r = applyCode(input); setErr(r || ''); if (!r) setInput(''); };
  return (
    <div className="wrap section cart">
      <div>
        <h1>Shopping cart</h1>
        {items.map((i) => (
          <div className="line" key={i.key}>
            <MotoImage src={i.bike.images[0]} color={i.color} label={i.bike.name} />
            <div>
              <Link to={`/product/${i.id}`}><b>{i.bike.brand} {i.bike.name}</b></Link>
              <p className="muted">Color: {i.color} · {money(finalPrice(i.bike))} each</p>
              <label>Qty <input type="number" min="1" max={i.bike.stock} value={i.qty} onChange={(e) => setQty(i, +e.target.value || 1)} /></label>
              {i.qty >= i.bike.stock && <p className="low">Maximum available quantity</p>}
            </div>
            <div className="right"><b>{money(finalPrice(i.bike) * i.qty)}</b><button className="linkbtn" onClick={() => removeItem(i.key)}>Remove</button></div>
          </div>
        ))}
      </div>
      <aside className="summary">
        <h2>Order summary</h2>
        <form onSubmit={apply} className="row">
          <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Discount code" aria-label="Discount code" />
          <button className="btn ghost">Apply</button>
        </form>
        {err && <p className="error" role="alert">{err}</p>}
        {promo && <p className="in">Code {code} applied ({promo.label}) <button className="linkbtn" onClick={removeCode}>Remove</button></p>}
        <p className="muted">Try RIDE10 or WELCOME250</p>
        <dl><dt>Motorcycles</dt><dd>{money(subtotal)}</dd>
          {discount > 0 && <><dt>Discount</dt><dd>-{money(discount)}</dd></>}
          <dt><b>Total (before delivery)</b></dt><dd><b>{money(subtotal - discount)}</b></dd></dl>
        <Link className="btn lg block" to="/checkout">Go to checkout</Link>
      </aside>
    </div>
  );
}