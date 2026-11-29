import { Link } from 'react-router-dom';
import { motorcycles } from '../data/motorcycles.js';
import ProductCard from '../components/ProductCard.jsx';
import { useStore } from '../context/Store.jsx';

export default function Wishlist() {
  const { wish } = useStore();
  const list = motorcycles.filter((m) => wish.includes(m.id));
  return (
    <div className="wrap section">
      <h1>Your wishlist</h1>
      {list.length === 0
        ? <div className="empty"><p>You have not saved any motorcycles yet. Tap the heart on a bike to save it here.</p><Link className="btn" to="/shop">Browse motorcycles</Link></div>
        : <div className="grid">{list.map((b) => <ProductCard key={b.id} bike={b} />)}</div>}
    </div>
  );
}
