import { useState } from 'react';
import { COLOR_HEX } from '../data/motorcycles.js';

export default function MotoImage({ src, color = 'Red', view = 0, label }) {
  const [failedSrc, setFailedSrc] = useState(null);

  if (src && failedSrc !== src) {
    return <img src={src} alt={label || 'Motorcycle'} className="moto-img" loading="lazy" onError={() => setFailedSrc(src)} />;
  }

  const c = COLOR_HEX[color] || '#d6181f';
  const flip = view === 1 ? 'scale(-1,1) translate(-400,0)' : '';
  const zoom = view === 2 ? 'translate(-90,-50) scale(1.4)' : '';
  return (
    <svg viewBox="0 0 400 240" role="img" aria-label={label || 'Motorcycle illustration'} className="moto-img">
      <rect width="400" height="240" fill="#202326" />
      <rect y="190" width="400" height="50" fill="#16181a" />
      <g transform={`${zoom} ${flip}`} fill="none" stroke="#e9e9e9" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="110" cy="170" r="38" /><circle cx="300" cy="170" r="38" />
        <circle cx="110" cy="170" r="10" fill="#e9e9e9" /><circle cx="300" cy="170" r="10" fill="#e9e9e9" />
        <path d="M110 170 L170 120 L250 120 L300 170" />
        <path d="M170 120 L200 170 L250 120" stroke="#8a8f94" />
        <path d="M300 170 L285 110 L262 98" />
        <path d="M262 98 L292 88" strokeWidth="5" />
        <path d="M150 110 Q205 78 250 112 L238 124 L160 124 Z" fill={c} stroke={c} />
        <path d="M120 112 L168 108 L176 120 L132 124 Z" fill="#111" stroke="#111" />
      </g>
    </svg>
  );
}