import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';
import { applyEdits } from './components/Item';
import { syncPrices } from './components/Prices';

syncPrices().then(applyEdits).finally(() => createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
));
