import { Routes, Route, Navigate, useParams, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Shop from './pages/Shop.jsx';
import Product from './pages/Product.jsx';
import Cart from './pages/Cart.jsx';
import Checkout from './pages/Checkout.jsx';
import Wishlist from './pages/Wishlist.jsx';
import { Login, Register } from './pages/Auth.jsx';
import { useStore } from './context/Store.jsx';

const CategoryRedirect = () => {
  const { slug } = useParams();
  return <Navigate to={`/shop?category=${slug}`} replace />;
};

function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo(0, 0), [pathname]);
  return null;
}

export default function App() {
  const { toast } = useStore();
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Navbar />
      <ScrollTop />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/category/:slug" element={<CategoryRedirect />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<div className="wrap empty"><h1>Page not found</h1><p>The page you want does not exist.</p></div>} />
        </Routes>
      </main>
      <Footer />
      <div className="toast" role="status" aria-live="polite">{toast}</div>
    </>
  );
}
