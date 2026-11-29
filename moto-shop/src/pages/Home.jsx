import { Link, useNavigate } from 'react-router-dom';
import { CATEGORIES, BRANDS, motorcycles } from '../data/motorcycles.js';
import ProductCard from '../components/ProductCard.jsx';
import MotoImage from '../components/MotoImage.jsx';
import hero from '../assets/hero.jpeg';

const REVIEWS = [
  { n: 'Youssef B.', t: 'Ordered an MT-07 on Monday, riding it by Friday. Specs matched the listing exactly.' },
  { n: 'Salma K.', t: 'The filters made it easy to compare scooters by consumption. Found the perfect one.' },
  { n: 'Karim D.', t: 'We bought five Super Cubs for our delivery team. Great price and fast support.' },
];
const WHY = [
  ['Verified stock', 'Live availability on every model.'],
  ['Clear pricing', 'Bike price and delivery fee are always listed separately.'],
  ['Rider support', 'Real riders answer your questions before you buy.'],
  ['Flexible payment', 'Card, bank transfer, or pay on delivery.'],
];

export default function Home() {
  const nav = useNavigate();
  const featured = [...motorcycles].sort((a, b) => b.rating - a.rating).slice(0, 4);
  const best = [...motorcycles].sort((a, b) => b.popularity - a.popularity).slice(0, 4);
  const offers = motorcycles.filter((m) => m.discount > 0).sort((a, b) => b.discount - a.discount).slice(0, 4);
  return (
    <>
      <section className="hero">
        <div className="wrap hero-in">
          <div>
            <h1>Find the bike that fits how you ride.</h1>
            <p>Sport, touring, delivery, electric and more. Filter by engine, speed, price and fuel use, then order online.</p>
            <div className="row">
              <button className="btn lg" onClick={() => nav('/shop')}>Browse all motorcycles</button>
              <button className="btn ghost lg" onClick={() => nav('/shop?category=electric')}>See electric bikes</button>
            </div>
          </div>
          <MotoImage src={hero} color="Red" label="Featured sport motorcycle" />
        </div>
      </section>

      <section className="wrap section">
        <h2>Shop by category</h2>
        <div className="cat-grid">
          {CATEGORIES.map((c) => (
            <Link key={c.slug} to={`/shop?category=${c.slug}`} className="cat"><b>{c.name}</b><span>{c.blurb}</span></Link>
          ))}
        </div>
      </section>

      <section className="wrap section"><h2>Top-rated motorcycles</h2><div className="grid">{featured.map((b) => <ProductCard key={b.id} bike={b} />)}</div></section>
      <section className="wrap section"><h2>Best sellers</h2><div className="grid">{best.map((b) => <ProductCard key={b.id} bike={b} />)}</div></section>
      <section className="wrap section"><h2>Special offers</h2><div className="grid">{offers.map((b) => <ProductCard key={b.id} bike={b} />)}</div>
        <p className="muted">Use code <b>RIDE10</b> at checkout for 10% off your cart.</p></section>

      <section className="wrap section">
        <h2>Popular brands</h2>
        <div className="brands">{BRANDS.map((b) => <Link key={b} to={`/shop?q=${encodeURIComponent(b)}`}>{b}</Link>)}</div>
      </section>

      <section className="band"><div className="wrap section">
        <h2>Why buy from Apex Moto</h2>
        <div className="why">{WHY.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
      </div></section>

      <section className="wrap section">
        <h2>What riders say</h2>
        <div className="why">{REVIEWS.map((r) => <blockquote key={r.n}><p>“{r.t}”</p><footer>{r.n}</footer></blockquote>)}</div>
      </section>
    </>
  );
}
