import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from '../App';
import { STRATEGIC_MARKETER_TRACK } from '../data/tracks/strategicMarketer';
import '../styles/global.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App track={STRATEGIC_MARKETER_TRACK} />
  </StrictMode>,
);

