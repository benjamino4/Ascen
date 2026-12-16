import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { getCappedDevicePixelRatio } from './gameState.ts';
import './index.css';

const deviceMemory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
const cappedDpr = getCappedDevicePixelRatio(window.devicePixelRatio, deviceMemory);
document.documentElement.dataset.dpr = String(cappedDpr);

createRoot(document.getElementById('root')!).render(<App />);
