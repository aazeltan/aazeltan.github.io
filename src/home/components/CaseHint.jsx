import { useEffect, useState } from 'react';

// A small label that follows the cursor over anything with data-hint="<case study id>".
// Labels saved for future case studies: 'live now', 'sneak a peek'.
const HINTS = {
  ex: { text: 'take a look', bg: 'rgba(195,180,232,0.6)', border: 'rgba(160,140,210,0.3)', ink: '#4A3570' },
  mi: { text: 'currently showing', bg: 'rgba(140,190,255,0.6)', border: 'rgba(90,150,230,0.3)', ink: '#2A5080' },
  mm: { text: 'sneak a peek', bg: 'rgba(170,205,170,0.62)', border: 'rgba(120,170,120,0.3)', ink: '#2F5A33' },
  st: { text: 'get the details', bg: 'rgba(228,190,155,0.62)', border: 'rgba(200,155,110,0.3)', ink: '#6A4020' },
};

export default function CaseHint() {
  const [hint, setHint] = useState(null);
  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(hover: none)').matches) return undefined;
    const move = (e) => {
      const el = e.target.closest && e.target.closest('[data-hint]');
      const id =
        el && !el.closest('.cs-wrap') && !document.querySelector('.cs-wrap') ? el.getAttribute('data-hint') : null;
      setHint(id && HINTS[id] ? { id, x: e.clientX, y: e.clientY } : null);
    };
    const leave = () => setHint(null);
    document.addEventListener('mousemove', move);
    document.addEventListener('mouseleave', leave);
    window.addEventListener('scroll', leave, true);
    return () => {
      document.removeEventListener('mousemove', move);
      document.removeEventListener('mouseleave', leave);
      window.removeEventListener('scroll', leave, true);
    };
  }, []);
  if (!hint) return null;
  const h = HINTS[hint.id];
  return (
    <div
      key={hint.id}
      className="case-hint"
      aria-hidden="true"
      style={{
        left: hint.x + 18 + 'px',
        top: hint.y + 'px',
        background: h.bg,
        border: '1px solid ' + h.border,
        color: h.ink,
      }}
    >
      {h.text}
    </div>
  );
}
