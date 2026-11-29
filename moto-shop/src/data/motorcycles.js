export const CATEGORIES = [
  { slug: 'sport', name: 'Sport Bikes', blurb: 'Track-bred speed' },
  { slug: 'classic', name: 'Classic', blurb: 'Retro soul' },
  { slug: 'street', name: 'Street / Naked', blurb: 'Urban attitude' },
  { slug: 'scooter', name: 'Scooters', blurb: 'City commuting' },
  { slug: 'delivery', name: 'Delivery', blurb: 'Built to work all day' },
  { slug: 'touring', name: 'Touring', blurb: 'Miles of comfort' },
  { slug: 'adventure', name: 'Adventure / Trail', blurb: 'Any road, any terrain' },
  { slug: 'cruiser', name: 'Cruisers', blurb: 'Relaxed and bold' },
  { slug: 'dirt', name: 'Dirt / Motocross', blurb: 'Lightweight off-road' },
  { slug: 'electric', name: 'Electric', blurb: 'Silent and clean' },
  { slug: 'utility', name: 'Utility & Commercial', blurb: 'Professional workhorses' },
  { slug: 'moped', name: 'Mopeds & Small', blurb: 'Affordable starters' },
];

const files = import.meta.glob('../assets/motos/*.{jpg,jpeg,png,webp,avif}', { eager: true, query: '?url', import: 'default' });
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const photos = Object.entries(files).map(([path, url]) => ({ key: norm(path.split('/').pop().replace(/\.[^.]+$/, '')), url }));
const photosFor = (brand, name) => {
  const k = norm(brand + name);
  return photos.filter((p) => k.startsWith(p.key) || p.key.startsWith(k)).map((p) => p.url);
};

export const COLOR_HEX = {
  Red: '#d6181f', Black: '#1a1a1a', Blue: '#1f4fd8', White: '#f2f2f2', Green: '#1f8f4a', Silver: '#aab0b7',
  Gray: '#666d75', Yellow: '#f2c200', Orange: '#f26a00',
};

export const finalPrice = (m) => Math.round(m.price * (1 - m.discount / 100));
export const money = (n) => '$' + n.toLocaleString('en-US');

const API = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

// Filled once at startup by loadProducts() (see main.jsx). Components keep importing these arrays.
export const motorcycles = [];
export const BRANDS = [];

export async function loadProducts() {
  const res = await fetch(`${API}/products`);
  if (!res.ok) throw new Error(`Server answered ${res.status}`);
  const { data } = await res.json();
  const list = data.map((p) => {
    const cat = CATEGORIES.find((c) => c.slug === p.category);
    const brand = p.brand || '';
    return {
      id: p._id, name: p.name, brand, category: p.category, categoryName: cat ? cat.name : p.category,
      price: p.price, cc: p.cc ?? 0, topSpeed: p.topSpeed ?? 0, condition: p.condition || 'New',
      engine: p.engine || 'Gasoline', transmission: p.transmission || 'Manual', use: p.use || 'City',
      consumption: p.consumption ?? 0, colors: p.colors?.length ? p.colors : ['Black'], stock: p.stock ?? 0,
      rating: p.rating ?? 4, reviews: p.reviews ?? 0, year: p.year || 2025, discount: p.discount || 0,
      popularity: p.reviews ?? 0, description: p.description,
      images: p.imageUrl ? [p.imageUrl] : photosFor(brand, p.name),
    };
  });
  motorcycles.splice(0, motorcycles.length, ...list);
  BRANDS.splice(0, BRANDS.length, ...[...new Set(list.map((m) => m.brand))].filter(Boolean).sort());
}