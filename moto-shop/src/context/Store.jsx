import { createContext, useContext, useEffect, useReducer, useState, useCallback, useMemo } from 'react';
import { motorcycles, finalPrice } from '../data/motorcycles.js';

const API = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
async function authRequest(path, payload) {
  try {
    const res = await fetch(`${API}/auth/${path}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    const data = await res.json();
    if (!res.ok) return { error: data.message || 'Request failed' };
    return { data };
  } catch {
    return { error: 'Cannot reach the server. Is the backend running?' };
  }
}
const Ctx = createContext(null);
export const useStore = () => useContext(Ctx);

export const DELIVERY_FEE = 150;
export const CODES = { RIDE10: { type: 'pct', value: 10, label: '10% off' }, WELCOME250: { type: 'flat', value: 250, label: '$250 off' } };

const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };

function reducer(s, a) {
  switch (a.type) {
    case 'add': {
      const key = a.id + '|' + a.color;
      const found = s.cart.find((i) => i.key === key);
      const cart = found
        ? s.cart.map((i) => (i.key === key ? { ...i, qty: Math.min(i.qty + a.qty, a.max) } : i))
        : [...s.cart, { key, id: a.id, color: a.color, qty: Math.min(a.qty, a.max) }];
      return { ...s, cart };
    }
    case 'qty': return { ...s, cart: s.cart.map((i) => (i.key === a.key ? { ...i, qty: Math.max(1, Math.min(a.qty, a.max)) } : i)) };
    case 'remove': return { ...s, cart: s.cart.filter((i) => i.key !== a.key) };
    case 'clear': return { ...s, cart: [], code: null };
    case 'wish': return { ...s, wish: s.wish.includes(a.id) ? s.wish.filter((x) => x !== a.id) : [...s.wish, a.id] };
    case 'code': return { ...s, code: a.code };
    case 'user': return { ...s, user: a.user };
    default: return s;
  }
}

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, null, () => ({
    cart: read('moto_cart', []), wish: read('moto_wish', []), code: read('moto_code', null), user: read('moto_user', null),
  }));
  const [toast, setToast] = useState('');

  useEffect(() => localStorage.setItem('moto_cart', JSON.stringify(state.cart)), [state.cart]);
  useEffect(() => localStorage.setItem('moto_wish', JSON.stringify(state.wish)), [state.wish]);
  useEffect(() => localStorage.setItem('moto_code', JSON.stringify(state.code)), [state.code]);
  useEffect(() => localStorage.setItem('moto_user', JSON.stringify(state.user)), [state.user]);

  const notify = useCallback((msg) => { setToast(msg); setTimeout(() => setToast(''), 2200); }, []);

  const items = useMemo(() => state.cart.map((c) => ({ ...c, bike: motorcycles.find((m) => m.id === c.id) })).filter((c) => c.bike), [state.cart]);
  const subtotal = items.reduce((t, i) => t + finalPrice(i.bike) * i.qty, 0);
  const promo = state.code ? CODES[state.code] : null;
  const discount = promo ? Math.min(subtotal, promo.type === 'pct' ? Math.round(subtotal * promo.value / 100) : promo.value) : 0;
  const count = items.reduce((t, i) => t + i.qty, 0);

  const api = {
    ...state, items, subtotal, discount, count, promo, toast, notify,
    addToCart: (bike, color, qty = 1) => {
      if (bike.stock < 1) return notify('This motorcycle is out of stock');
      dispatch({ type: 'add', id: bike.id, color: color || bike.colors[0], qty, max: bike.stock });
      notify(`${bike.brand} ${bike.name} added to cart`);
    },
    setQty: (item, qty) => dispatch({ type: 'qty', key: item.key, qty, max: item.bike.stock }),
    removeItem: (key) => dispatch({ type: 'remove', key }),
    clearCart: () => dispatch({ type: 'clear' }),
    toggleWish: (bike) => { dispatch({ type: 'wish', id: bike.id }); notify(state.wish.includes(bike.id) ? 'Removed from wishlist' : 'Saved to wishlist'); },
    applyCode: (raw) => {
      const code = raw.trim().toUpperCase();
      if (!CODES[code]) return 'That discount code is not valid.';
      dispatch({ type: 'code', code }); return null;
    },
    removeCode: () => dispatch({ type: 'code', code: null }),
        register: async ({ name, email, password }) => {
      const r = await authRequest('register', { name, email, password });
      if (r.error) return r.error;
      const l = await authRequest('login', { email, password });
      if (l.error) return l.error;
      dispatch({ type: 'user', user: { name: l.data.user.name, email: l.data.user.email, token: l.data.token } });
      return null;
    },
    login: async ({ email, password }) => {
      const r = await authRequest('login', { email, password });
      if (r.error) return r.error;
      dispatch({ type: 'user', user: { name: r.data.user.name, email: r.data.user.email, token: r.data.token } });
      return null;
    },
    logout: () => dispatch({ type: 'user', user: null }),
  };
  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}
