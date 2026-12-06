import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HubPage } from './components/HubPage';
import './styles/global.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HubPage />
  </StrictMode>,
);
