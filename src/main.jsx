import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <main className="container page">
      <h1>Rạp Việt</h1>
    </main>
  </StrictMode>,
);
