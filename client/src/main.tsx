import { StrictMode, type ComponentType } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'

function render(Banner?: ComponentType) {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <BrowserRouter>
        {Banner && <Banner />}
        <App />
      </BrowserRouter>
    </StrictMode>
  );
}

// The hosted demo (`npm run build:demo`) has no server: the demo module swaps in
// a browser-only /api before the first render. The normal build leaves it out.
if (import.meta.env.VITE_DEMO === 'true') {
  import('./demo/DemoBanner').then(m => render(m.default));
} else {
  render();
}
