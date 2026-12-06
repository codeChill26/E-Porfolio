import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from '../App';
import { AI_ENGINEER_TRACK } from '../data/tracks/aiEngineer';
import '../styles/global.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App track={AI_ENGINEER_TRACK} />
  </StrictMode>,
);

