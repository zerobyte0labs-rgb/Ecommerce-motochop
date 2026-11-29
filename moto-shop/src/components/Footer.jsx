import { Link } from 'react-router-dom';
export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap foot-grid">
        <div><div className="logo">APTX<span>MOTO</span></div><p className="muted">New and used motorcycles, delivered and supported by riders.</p></div>
        <div><h4>Shop</h4><Link to="/shop">All motorcycles</Link><Link to="/shop?category=electric">Electric</Link><Link to="/shop?category=delivery">Delivery</Link><Link to="/wishlist">Wishlist</Link></div>
        <div><h4>Contact</h4><p>+213 700 000 000</p><p>hello@aptxmoto.example</p><p>12 Rue Yamani, Tlemcen</p></div>
        <div><h4>Follow</h4><a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a><a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a><a href="https://youtube.com" target="_blank" rel="noreferrer">YouTube</a></div>
      </div>
      <p className="copy">© {new Date().getFullYear()} Aptx Moto. Demo store – no real payments.</p>
    </footer>
  );
}
