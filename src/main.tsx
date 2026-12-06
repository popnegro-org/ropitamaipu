import { StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const root = document.getElementById('root');

if (!root) {
  throw new Error('No se encontró el contenedor #root para hidratar la aplicación.');
}

hydrateRoot(
  root,
  <StrictMode>
    <App />
  </StrictMode>,
);