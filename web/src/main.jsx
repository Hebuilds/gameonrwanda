import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
// Anton: headlines, scores, numbers. DM Sans: body and UI.
import '@fontsource/anton/400.css';
import '@fontsource-variable/dm-sans/wght.css';
import './styles/index.css';
import './styles/print.css';
import App from './App.jsx';
import { installSpotlight } from './lib/spot.js';

installSpotlight();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Tell the loader (index.html) the page is ready: once the app has drawn and the hero
// photo, when there is one, has loaded. The loader has its own time limit as well.
requestAnimationFrame(() =>
  requestAnimationFrame(() => {
    const ready = () => window.__gorReady?.();
    const hero = document.querySelector('img[data-hero]');
    if (!hero || hero.complete) return ready();
    hero.addEventListener('load', ready, { once: true });
    hero.addEventListener('error', ready, { once: true });
  })
);
