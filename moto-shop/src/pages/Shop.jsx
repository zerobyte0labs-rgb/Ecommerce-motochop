import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CATEGORIES, BRANDS, COLOR_HEX, motorcycles, finalPrice } from '../data/motorcycles.js';
import ProductCard from '../components/ProductCard.jsx';

const EMPTY = { brands: [], conditions: [], engines: [], transmissions: [], uses: [], colors: [], minPrice: '', maxPrice: '', maxCc: 2000, minSpeed: 0, maxFuel: 10, inStock: false };
const SORTS = { popularity: 'Most popular', 'price-asc': 'Price: low to high', 'price-desc': 'Price: high to low', newest: 'Newest arrivals', rating: 'Customer rating' };
const uniq = (k) => [...new Set(motorcycles.map((m) => m[k]))].sort();
const COLORS = Object.keys(COLOR_HEX);

function Group({ title, options, selected, onToggle }) {
  return (
    <fieldset>
      <legend>{title}</legend>
      {options.map((o) => (
        <label key={o} className="check"><input type="checkbox" checked={selected.includes(o)} onChange={() => onToggle(o)} />{o}</label>
      ))}
    </fieldset>
  );
}

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') || '';
  const cats = params.getAll('category');
  const [f, setF] = useState(EMPTY);
  const [sort, setSort] = useState('popularity');
  const [loading, setLoading] = useState(true);
  const [show, setShow] = useState(false);

  useEffect(() => { const t = setTimeout(() => setLoading(false), 450); return () => clearTimeout(t); }, []);

  const toggle = (key) => (v) => setF((s) => ({ ...s, [key]: s[key].includes(v) ? s[key].filter((x) => x !== v) : [...s[key], v] }));
  const toggleCat = (slug) => {
    const next = cats.includes(slug) ? cats.filter((c) => c !== slug) : [...cats, slug];
    const p = new URLSearchParams(params); p.delete('category'); next.forEach((c) => p.append('category', c)); setParams(p);
  };
  const reset = () => { setF(EMPTY); setSort('popularity'); setParams({}); };

  const results = useMemo(() => {
    const term = q.toLowerCase().trim();
    const min = f.minPrice === '' ? 0 : Number(f.minPrice);
    const max = f.maxPrice === '' ? Infinity : Number(f.maxPrice);
    const list = motorcycles.filter((m) => {
      const p = finalPrice(m);
      if (term && !`${m.name} ${m.brand} ${m.brand} ${m.name} ${m.categoryName} ${m.category}`.toLowerCase().includes(term)) return false;
      if (cats.length && !cats.includes(m.category)) return false;
      if (f.brands.length && !f.brands.includes(m.brand)) return false;
      if (f.conditions.length && !f.conditions.includes(m.condition)) return false;
      if (f.engines.length && !f.engines.includes(m.engine)) return false;
      if (f.transmissions.length && !f.transmissions.includes(m.transmission)) return false;
      if (f.uses.length && !f.uses.includes(m.use)) return false;
      if (f.colors.length && !m.colors.some((c) => f.colors.includes(c))) return false;
      if (p < min || p > max) return false;
      if (m.cc > f.maxCc) return false;
      if (m.topSpeed < f.minSpeed) return false;
      if (m.consumption > f.maxFuel) return false;
      if (f.inStock && m.stock < 1) return false;
      return true;
    });
    const s = {
      popularity: (a, b) => b.popularity - a.popularity,
      'price-asc': (a, b) => finalPrice(a) - finalPrice(b),
      'price-desc': (a, b) => finalPrice(b) - finalPrice(a),
      newest: (a, b) => b.year - a.year || b.id - a.id,
      rating: (a, b) => b.rating - a.rating,
    }[sort];
    return list.sort(s);
  }, [q, cats.join(','), f, sort]);

  const active = q || cats.length || JSON.stringify(f) !== JSON.stringify(EMPTY);

  return (
    <div className="wrap shop">
      <button className="btn ghost filter-toggle" onClick={() => setShow(!show)} aria-expanded={show}>{show ? 'Hide filters' : 'Show filters'}</button>
      <aside className={`filters ${show ? 'open' : ''}`} aria-label="Filters">
        <div className="row between"><h2>Filters</h2><button className="linkbtn" onClick={reset} disabled={!active}>Reset all</button></div>
        <fieldset><legend>Category</legend>
          {CATEGORIES.map((c) => <label key={c.slug} className="check"><input type="checkbox" checked={cats.includes(c.slug)} onChange={() => toggleCat(c.slug)} />{c.name}</label>)}
        </fieldset>
        <Group title="Brand" options={BRANDS} selected={f.brands} onToggle={toggle('brands')} />
        <fieldset><legend>Price (USD)</legend>
          <div className="row"><input type="number" min="0" placeholder="Min" aria-label="Minimum price" value={f.minPrice} onChange={(e) => setF({ ...f, minPrice: e.target.value })} />
            <input type="number" min="0" placeholder="Max" aria-label="Maximum price" value={f.maxPrice} onChange={(e) => setF({ ...f, maxPrice: e.target.value })} /></div>
        </fieldset>
        <fieldset><legend>Max engine size: {f.maxCc >= 2000 ? 'Any' : f.maxCc + ' cc'}</legend>
          <input type="range" min="0" max="2000" step="50" value={f.maxCc} onChange={(e) => setF({ ...f, maxCc: +e.target.value })} aria-label="Maximum engine capacity" /></fieldset>
        <fieldset><legend>Min top speed: {f.minSpeed ? f.minSpeed + ' km/h' : 'Any'}</legend>
          <input type="range" min="0" max="280" step="10" value={f.minSpeed} onChange={(e) => setF({ ...f, minSpeed: +e.target.value })} aria-label="Minimum top speed" /></fieldset>
        <fieldset><legend>Max fuel use: {f.maxFuel >= 10 ? 'Any' : f.maxFuel + ' L (kWh) /100km'}</legend>
          <input type="range" min="1" max="10" step="0.5" value={f.maxFuel} onChange={(e) => setF({ ...f, maxFuel: +e.target.value })} aria-label="Maximum consumption" /></fieldset>
        <Group title="Condition" options={uniq('condition')} selected={f.conditions} onToggle={toggle('conditions')} />
        <Group title="Engine type" options={uniq('engine')} selected={f.engines} onToggle={toggle('engines')} />
        <Group title="Transmission" options={uniq('transmission')} selected={f.transmissions} onToggle={toggle('transmissions')} />
        <Group title="Intended use" options={uniq('use')} selected={f.uses} onToggle={toggle('uses')} />
        <Group title="Color" options={COLORS} selected={f.colors} onToggle={toggle('colors')} />
        <label className="check"><input type="checkbox" checked={f.inStock} onChange={(e) => setF({ ...f, inStock: e.target.checked })} />In stock only</label>
      </aside>

      <section className="results">
        <div className="row between">
          <p aria-live="polite"><b>{results.length}</b> motorcycle{results.length === 1 ? '' : 's'}{q && <> for “{q}”</>}</p>
          <label>Sort by <select value={sort} onChange={(e) => setSort(e.target.value)}>{Object.entries(SORTS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
        </div>
        {loading ? (
          <div className="grid">{Array.from({ length: 6 }).map((_, i) => <div key={i} className="card skeleton" />)}</div>
        ) : results.length === 0 ? (
          <div className="empty"><h2>No motorcycles match</h2><p>Try removing a filter or searching for a different name.</p><button className="btn" onClick={reset}>Reset filters</button></div>
        ) : (
          <div className="grid">{results.map((b) => <ProductCard key={b.id} bike={b} />)}</div>
        )}
      </section>
    </div>
  );
}
