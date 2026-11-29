import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motorcycles, finalPrice, money } from '../data/motorcycles.js';
import MotoImage from '../components/MotoImage.jsx';
import Stars from '../components/Stars.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { useStore } from '../context/Store.jsx';

const SWATCH = { Red: '#d6181f', Black: '#1a1a1a', Blue: '#1f4fd8', White: '#f2f2f2', Green: '#1f8f4a', Silver: '#aab0b7', Gray: '#666d75', Yellow: '#f2c200', Orange: '#f26a00' };

export default function Product() {
  const { id } = useParams();
  const bike = motorcycles.find((m) => m.id === id);
  const { addToCart, toggleWish, wish } = useStore();
  const [color, setColor] = useState(null);
  const [view, setView] = useState(0);
  const [qty, setQty] = useState(1);

  useEffect(() => { setColor(null); setView(0); setQty(1); }, [id]);

  if (!bike) return <div className="wrap empty"><h1>Motorcycle not found</h1><p>It may have been removed.</p><Link className="btn" to="/shop">Back to shop</Link></div>;

  const c = color && bike.colors.includes(color) ? color : bike.colors[0];
  const out = bike.stock < 1;
  const related = motorcycles.filter((m) => m.category === bike.category && m.id !== bike.id).slice(0, 4);
  const unit = bike.engine === 'Electric' ? 'kWh/100km' : 'L/100km';

  // Real photos if available, otherwise 3 placeholder drawings
  const gallery = bike.images.length ? bike.images : [null, null, null];
  const current = Math.min(view, gallery.length - 1);

  const specs = [
    ['Category', bike.categoryName], ['Brand', bike.brand], ['Condition', `${bike.condition} (${bike.year})`],
    ['Engine', bike.engine], ['Engine capacity', bike.engine === 'Electric' ? 'N/A (electric motor)' : `${bike.cc} cc`],
    ['Top speed', `${bike.topSpeed} km/h`], ['Transmission', bike.transmission], ['Intended use', bike.use],
    ['Consumption', `${bike.consumption} ${unit}`], ['Available colors', bike.colors.join(', ')],
  ];

  return (
    <div className="wrap section">
      <p className="muted"><Link to="/shop">Shop</Link> / <Link to={`/shop?category=${bike.category}`}>{bike.categoryName}</Link> / {bike.name}</p>
      <div className="detail">
        <div>
          <MotoImage src={gallery[current]} color={c} view={current} label={`${bike.brand} ${bike.name}, view ${current + 1}`} />
          {gallery.length > 1 && (
            <div className="thumbs">
              {gallery.map((src, v) => (
                <button key={v} className={current === v ? 'on' : ''} onClick={() => setView(v)} aria-label={`Show view ${v + 1}`}>
                  <MotoImage src={src} color={c} view={v} />
                </button>
              ))}
            </div>
          )}
        </div>
        <div>
          <h1>{bike.brand} {bike.name}</h1>
          <Stars value={bike.rating} reviews={bike.reviews} />
          <p className="price big">{money(finalPrice(bike))}{bike.discount > 0 && <><s>{money(bike.price)}</s><span className="badge inline">-{bike.discount}%</span></>}</p>
          <p className={out ? 'out' : bike.stock <= 3 ? 'low' : 'in'}>{out ? 'Out of stock' : bike.stock <= 3 ? `Only ${bike.stock} left` : `In stock (${bike.stock} available)`}</p>
          <p>{bike.description}</p>
          <fieldset><legend>Color: {c}</legend>
            <div className="swatches">{bike.colors.map((x) => (
              <button key={x} className={c === x ? 'on' : ''} onClick={() => setColor(x)} aria-pressed={c === x} aria-label={x} style={{ background: SWATCH[x] }} />
            ))}</div>
          </fieldset>
          <div className="row">
            <label>Quantity <input type="number" min="1" max={Math.max(1, bike.stock)} value={qty} onChange={(e) => setQty(Math.max(1, Math.min(bike.stock || 1, +e.target.value || 1)))} /></label>
            <button className="btn lg" disabled={out} onClick={() => addToCart(bike, c, qty)}>Add to cart</button>
            <button className="btn ghost lg" onClick={() => toggleWish(bike)} aria-pressed={wish.includes(bike.id)}>{wish.includes(bike.id) ? '♥ Saved' : '♡ Save'}</button>
          </div>
          <table className="spec-table"><tbody>{specs.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody></table>
        </div>
      </div>
      {related.length > 0 && <><h2>Related motorcycles</h2><div className="grid">{related.map((b) => <ProductCard key={b.id} bike={b} />)}</div></>}
    </div>
  );
}