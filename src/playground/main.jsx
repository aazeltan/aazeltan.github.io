import { createRoot } from 'react-dom/client';
import Playground from './Playground.jsx';
import './page.css';

// The room is drawn at 1280 x 820. Shrink it to fit smaller windows and phones; never enlarge it.
const root = document.getElementById('root');
const fit = () => root.style.setProperty('--k', root.clientWidth / 1280);
fit();
new ResizeObserver(fit).observe(root);

createRoot(document.getElementById('root')).render(<Playground />);
