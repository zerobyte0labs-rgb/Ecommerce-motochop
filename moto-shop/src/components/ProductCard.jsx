import { Link } from 'react-router-dom';
import MotoImage from './MotoImage.jsx';
import Stars from './Stars.jsx';
import { finalPrice, money } from '../data/motorcycles.js';
import { useStore } from '../context/Store.jsx';

export default function ProductCard({ bike }) {
  const { addToCart, toggleWish, wish } = useStore();
  const saved = wish.includes(bike.id);
  const out = bike.stock < 1;
  return (
    <article className="card">
      <Link to={`/product/${bike.id}`} className="card-img" aria-label={`${bike.brand} ${bike.name} details`}>
        <MotoImage src={bike.images[0]} color={bike.colors[0]} label={`${bike.brand} ${bike.name}`} />
        {bike.discount > 0 && <span className="badge">-{bike.discount}%</span>}
        {bike.condition === 'Used' && <span className="badge dark">Used</span>}
      </Link>
      <button className={`wish ${saved ? 'on' : ''}`} onClick={() => toggleWish(bike)} aria-pressed={saved} aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}>♥</button>
      <div className="card-body">
        <p className="muted">{bike.categoryName}</p>
        <h3>{bike.brand} {bike.name}</h3>
        <Stars value={bike.rating} reviews={bike.reviews} />
        <p className="price">
          {money(finalPrice(bike))}
          {bike.discount > 0 && <s>{money(bike.price)}</s>}
        </p>
        <ul className="specs">
          <li>{bike.engine === 'Electric' ? 'Electric' : `${bike.cc} cc`}</li>
          <li>{bike.topSpeed} km/h</li>
          <li className={out ? 'out' : bike.stock <= 3 ? 'low' : 'in'}>{out ? 'Out of stock' : bike.stock <= 3 ? `Only ${bike.stock} left` : 'In stock'}</li>
        </ul>
        <div className="row">
          <Link className="btn ghost" to={`/product/${bike.id}`}>View details</Link>
          <button className="btn" disabled={out} onClick={() => addToCart(bike)}>Add to cart</button>
        </div>
      </div>
    </article>
  );
}