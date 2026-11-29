import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { StoreProvider } from './context/Store.jsx';
import { loadProducts } from './data/motorcycles.js';
import './styles.css';

const root = createRoot(document.getElementById('root'));
const Message = ({ title, text }) => (
  <div style={{ padding: 60, textAlign: 'center', color: '#f5f5f5', fontFamily: 'sans-serif' }}>
    <h1>{title}</h1>
    <p style={{ color: '#a3a9ae' }}>{text}</p>
  </div>
);

async function boot() {
  root.render(<Message title="Loading motorcycles…" text="Contacting the server" />);
  try {
    await loadProducts(); // products come from the backend API
  } catch (err) {
    root.render(<Message title="Cannot load motorcycles" text="Start the backend (npm run dev in ecommerce-backend) and reload the page." />);
    return;
  }
  root.render(
    <React.StrictMode>
      <BrowserRouter>
        <StoreProvider>
          <App />
        </StoreProvider>
      </BrowserRouter>
    </React.StrictMode>
  );
}
boot();