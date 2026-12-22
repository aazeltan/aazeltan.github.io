// A side-by-side fridge with both doors open: click anything on the shelves or in the door bins.

const W = 700; // the whole fridge, doors included
const DOOR = 120; // width of each open door
const BODY = W - 2 * DOOR;
const IN = 16; // the body's rim around the inside
const WALL = 22; // how deep the side walls look
const SHELF_Y = [170, 330]; // glass shelves, from the top of the inside
const DRAWER_Y = 344; // the two crisper drawers start here
const BIN_Y = [196, 356, 516]; // door bins, from the top of the fridge

// each item: where it sits, how tall it is, and its photo's width / height.
// 'in' items stand on shelf [i]; 'l' and 'r' items stand in door bin [i].
const SPOTS = {
  bottle: ['r', 0, 26, 122, 116 / 360, 'coconut'],
  carton: ['r', 1, 18, 124, 167 / 360, 'milk'],
  crisp: ['l', 0, 34, 98, 186 / 360, 'chili'],
  cups: ['in', 0, 44, 110, 298 / 360, 'chobani'],
  bar: ['in', 0, 232, 142, 277 / 360, 'bark'],
  jar: ['in', 1, 44, 118, 280 / 360, 'kimchi'],
  chips: ['in', 1, 236, 134, 243 / 360, 'lays'],
};

const abs = (o) => ({ position: 'absolute', ...o });

const INK = '#33403F';
const line = { stroke: INK, strokeWidth: 2.5, strokeLinejoin: 'round', strokeLinecap: 'round' };

// a small flat apple, orange, lemon and so on, for the crisper drawers
function Produce() {
  const t = IN + DRAWER_Y,
    l = DOOR + IN + WALL,
    r = DOOR + BODY / 2 + 6;
  return (
    <g {...line} strokeWidth="2">
      <circle cx={l + 40} cy={t + 120} r="26" fill="#D8574A" />
      <path d={`M${l + 40} ${t + 95} q2 -10 6 -14`} fill="none" />
      <path d={`M${l + 46} ${t + 86} q10 -6 16 2 q-8 6 -16 -2z`} fill="#7DAA5E" />
      <circle cx={l + 88} cy={t + 128} r="22" fill="#E89A3C" />
      <circle cx={l + 88} cy={t + 108} r="2" fill={INK} />
      <circle cx={l + 128} cy={t + 118} r="24" fill="#C84B40" />
      <path d={`M${l + 128} ${t + 95} q-1 -8 3 -12`} fill="none" />
      <path d={`M${r + 10} ${t + 150} q-6 -40 22 -54 q16 -22 40 -8 q26 -8 34 18 q14 22 -6 44 z`} fill="#7FB066" />
      <path d={`M${r + 50} ${t + 146} q4 -26 10 -40 M${r + 76} ${t + 144} q-2 -20 4 -34`} fill="none" />
      <ellipse cx={r + 140} cy={t + 132} rx="22" ry="16" fill="#F1D159" />
      <rect x={r + 110} y={t + 146} width="70" height="16" rx="8" fill="#4F8A55" />
    </g>
  );
}

// the fridge itself, drawn flat with one ink line, behind everything you can click
function FridgeArt() {
  const x0 = DOOR + IN,
    y0 = IN,
    x1 = DOOR + BODY - IN,
    y1 = 560 - IN,
    mid = DOOR + BODY / 2;
  return (
    <svg width={W} height="620" viewBox={`0 0 ${W} 620`} style={abs({ left: 0, top: 0 })} aria-hidden="true">
      <g {...line}>
        {/* vent along the bottom */}
        <rect x={DOOR + 24} y="556" width={BODY - 48} height="50" rx="6" fill="#7D8784" />
        {Array.from({ length: 14 }, (_, i) => (
          <line key={i} x1={DOOR + 44 + i * 27} y1="568" x2={DOOR + 44 + i * 27} y2="596" strokeWidth="2" />
        ))}
        {/* body and inside */}
        <rect x={DOOR} y="0" width={BODY} height="560" rx="12" fill="#F3F0E8" />
        <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx="6" fill="#E4EEEC" />
        <path d={`M${x0} ${y0} L${x0 + WALL} ${y0 + 14} L${x0 + WALL} ${y1 - 14} L${x0} ${y1}`} fill="#D3E1DE" />
        <path d={`M${x1} ${y0} L${x1 - WALL} ${y0 + 14} L${x1 - WALL} ${y1 - 14} L${x1} ${y1}`} fill="#C9D9D6" />
        <rect x={mid - 46} y={y0 - 1} width="92" height="12" rx="5" fill="#FBEFC4" />
        {/* glass shelves */}
        {SHELF_Y.map((y) => (
          <g key={y}>
            <path
              d={`M${x0 + WALL} ${y0 + y - 12} L${x1 - WALL} ${y0 + y - 12} L${x1 - 8} ${y0 + y} L${x0 + 8} ${y0 + y} Z`}
              fill="#D2E5E6"
              strokeWidth="1.5"
            />
            <rect x={x0 + 6} y={y0 + y} width={x1 - x0 - 12} height="7" rx="2" fill="#FFFFFF" />
          </g>
        ))}
        {/* crisper drawers, with what's in them showing through */}
        <Produce />
        {[x0 + WALL, mid + 5].map((x) => (
          <g key={x}>
            <rect
              x={x}
              y={y0 + DRAWER_Y}
              width={BODY / 2 - IN - WALL - 5}
              height={y1 - y0 - DRAWER_Y - 8}
              rx="6"
              fill="#CFE3E8"
              fillOpacity=".55"
            />
            <path d={`M${x + 8} ${y0 + DRAWER_Y + 30} H${x + BODY / 2 - IN - WALL - 13}`} strokeWidth="1.5" />
            <rect x={x + 62} y={y0 + DRAWER_Y + 8} width="60" height="12" rx="6" fill="#F3F0E8" strokeWidth="2" />
          </g>
        ))}
        {/* open doors: the outer edge is nearer to us, so it is a bit taller. The two hang at slightly different angles */}
        <path d="M6 10 L120 30 L120 588 L6 608 Z" fill="#AEB9B7" />
        <path d="M16 24 L110 40 L110 578 L16 594 Z" fill="#EEF3F1" strokeWidth="2" />
        <path d={`M${W - DOOR} 24 L${W - 4} 4 L${W - 4} 614 L${W - DOOR} 592 Z`} fill="#AEB9B7" />
        <path
          d={`M${W - DOOR + 10} 36 L${W - 14} 18 L${W - 14} 600 L${W - DOOR + 10} 582 Z`}
          fill="#EEF3F1"
          strokeWidth="2"
        />
        <rect x={W - 10} y="170" width="12" height="240" rx="6" fill="#F3F0E8" />
      </g>
    </svg>
  );
}

// the clear front lips of the door bins, drawn over whatever stands in them
function BinLips() {
  return (
    <svg
      width={W}
      height="620"
      viewBox={`0 0 ${W} 620`}
      style={abs({ left: 0, top: 0, pointerEvents: 'none' })}
      aria-hidden="true"
    >
      <g {...line} strokeWidth="2">
        {BIN_Y.map((y) => [
          <rect key={'l' + y} x="20" y={y - 30} width="86" height="34" rx="4" fill="#CFE3E8" fillOpacity=".7" />,
          <rect
            key={'r' + y}
            x={W - DOOR + 14}
            y={y - 30}
            width="90"
            height="34"
            rx="4"
            fill="#CFE3E8"
            fillOpacity=".7"
          />,
        ])}
      </g>
    </svg>
  );
}

// where an item's bottom edge and left edge are, in fridge coordinates
function place([area, i, x]) {
  if (area === 'in') return [DOOR + IN + x, IN + SHELF_Y[i]];
  return [(area === 'l' ? 14 : W - DOOR + 10) + x, BIN_Y[i] - 6];
}

function Item({ f }) {
  const s = SPOTS[f.kind],
    [, , , h, r, img] = s,
    w = Math.round(h * r),
    [x, y] = place(s);
  return (
    <>
      <div
        style={abs({
          left: x + w * 0.05,
          top: y - 5,
          width: w * 0.9,
          height: 8,
          borderRadius: '50%',
          background: 'rgba(51,64,63,.16)',
        })}
      />
      <button
        onClick={f.pick}
        aria-label={f.name}
        aria-pressed={f.sel}
        title={f.name}
        className="fridge-item"
        style={abs({
          left: x,
          top: y - h,
          width: w,
          height: h,
          padding: 0,
          border: 'none',
          background: 'none',
          cursor: 'pointer',
          transform: f.sel ? 'translateY(-6px)' : 'none',
          transition: 'transform .2s',
        })}
      >
        <img
          src={`/media/fridge-${img}.webp`}
          alt=""
          draggable="false"
          style={{ display: 'block', width: '100%', height: '100%' }}
        />
      </button>
    </>
  );
}

export default function Kitchen({ v }) {
  const { food, fridge, uiKitchen } = v;
  if (!uiKitchen) return null;
  return (
    <div
      className="rise real"
      style={{
        position: 'absolute',
        inset: '0',
        zIndex: '10',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '48px',
      }}
    >
      <div style={{ position: 'relative', width: `${W}px`, height: '620px', flex: 'none' }}>
        <FridgeArt />
        {fridge.map((f) => (
          <Item key={f.kind} f={f} />
        ))}
        <BinLips />
      </div>
      <div
        style={{
          width: '400px',
          flex: 'none',
          boxSizing: 'border-box',
          padding: '34px 34px 30px',
          background: '#FFFDF7',
          borderRadius: '4px',
          boxShadow: '0 30px 60px rgba(0,0,0,.5)',
          color: '#1C1A17',
          backgroundImage:
            'linear-gradient(#E8A3A3, #E8A3A3), repeating-linear-gradient(transparent 0 31px, #CFDDEA 31px 32px)',
          backgroundSize: '100% 2px, 100% 100%',
          backgroundPosition: '0 92px, 0 12px',
          backgroundRepeat: 'no-repeat, repeat',
        }}
      >
        <div style={{ fontSize: '12px', letterSpacing: '.08em', textTransform: 'uppercase', color: '#8A847C' }}>
          In my fridge
        </div>
        <div style={{ fontFamily: 'Newsreader, serif', fontSize: '32px', lineHeight: '1.1', margin: '6px 0 22px' }}>
          {food.name}
        </div>
        <div style={{ fontSize: '15px', color: '#5E5850', lineHeight: '32px' }}>{food.sub}</div>
        <div style={{ fontSize: '16px', lineHeight: '32px', whiteSpace: 'pre-line' }}>{food.note}</div>
        <div style={{ fontSize: '13px', lineHeight: '32px', color: '#8A847C', marginTop: '10px' }}>
          Click anything on the shelves or in the doors.
        </div>
      </div>
    </div>
  );
}
