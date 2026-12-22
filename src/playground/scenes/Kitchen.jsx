// The open fridge: click anything on the shelves to read about it.

// each item: which shelf, where along it, and how big its button is
// each item: which shelf, where along it, its height and its photo's width / height
const SPOTS = {
  bottle: [0, 50, 156, 116 / 360, 'coconut'],
  carton: [0, 132, 164, 167 / 360, 'milk'],
  cups: [0, 252, 104, 298 / 360, 'chobani'],
  jar: [1, 40, 118, 280 / 360, 'kimchi'],
  crisp: [1, 154, 112, 186 / 360, 'chili'],
  bar: [1, 252, 138, 277 / 360, 'bark'],
  chips: [2, 176, 122, 243 / 360, 'lays'],
};
const SHELF_Y = [176, 322, 452];
const WALL = 26; // how deep the side walls look

// a glass shelf with a plastic front trim, seen a little from above
function Shelf({ y }) {
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: `${WALL - 8}px`,
          right: `${WALL - 8}px`,
          top: `${y - 12}px`,
          height: '12px',
          background: 'linear-gradient(180deg, rgba(200,222,226,.15), rgba(200,222,226,.55))',
          clipPath: `polygon(8px 0, calc(100% - 8px) 0, 100% 100%, 0 100%)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: `${WALL - 10}px`,
          right: `${WALL - 10}px`,
          top: `${y}px`,
          height: '7px',
          borderRadius: '2px',
          background: 'linear-gradient(180deg, #FFFFFF, #D9DFE1 70%, #C4CBCE)',
          boxShadow: '0 1px 0 rgba(255,255,255,.8), 0 10px 14px -4px rgba(40,60,70,.18)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: `${WALL - 10}px`,
          right: `${WALL - 10}px`,
          top: `${y + 7}px`,
          height: '18px',
          background: 'linear-gradient(180deg, rgba(150,175,185,.16), transparent)',
        }}
      />
    </>
  );
}

// side wall: a strip that narrows towards the back, with the little ledges the shelves sit on
function Wall({ side }) {
  const left = side === 'l';
  return (
    <div
      style={{
        position: 'absolute',
        top: '0',
        bottom: '0',
        [left ? 'left' : 'right']: '0',
        width: `${WALL}px`,
        background: left ? 'linear-gradient(90deg, #DCE2E4, #EEF2F3)' : 'linear-gradient(270deg, #D3DADD, #E9EEEF)',
        clipPath: left
          ? `polygon(0 0, 100% 14px, 100% calc(100% - 14px), 0 100%)`
          : `polygon(0 14px, 100% 0, 100% 100%, 0 calc(100% - 14px))`,
      }}
    >
      {SHELF_Y.map((y) => (
        <div
          key={y}
          style={{
            position: 'absolute',
            top: `${y + 1}px`,
            [left ? 'left' : 'right']: '6px',
            width: '14px',
            height: '4px',
            borderRadius: '2px',
            background: 'rgba(160,175,182,.35)',
          }}
        />
      ))}
    </div>
  );
}

// the crisper drawer: frosted plastic with a few greens and a lemon showing through
function Drawer({ top }) {
  const blob = (l, t, w, h, c, r = '50%') => (
    <div style={{ position: 'absolute', left: l, top: t, width: w, height: h, borderRadius: r, background: c }} />
  );
  return (
    <div
      style={{
        position: 'absolute',
        left: `${WALL - 4}px`,
        right: `${WALL - 4}px`,
        top: `${top}px`,
        bottom: '10px',
        borderRadius: '6px 6px 10px 10px',
        overflow: 'hidden',
        background: '#E6ECEE',
      }}
    >
      {blob(30, 22, 90, 70, '#7FAF6A')}
      {blob(84, 30, 70, 60, '#9BC47F')}
      {blob(250, 40, 46, 38, '#F2D35B')}
      {blob(300, 30, 54, 50, '#C9503E')}
      {blob(180, 50, 60, 40, '#E8A04A')}
      <div
        style={{
          position: 'absolute',
          inset: '0',
          background: 'linear-gradient(180deg, rgba(240,246,248,.55), rgba(225,234,237,.75))',
          backdropFilter: 'blur(6px)',
          boxShadow: 'inset 0 2px 0 rgba(255,255,255,.9), inset 0 0 0 1px rgba(150,170,178,.3)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '10px',
          width: '96px',
          height: '12px',
          marginLeft: '-48px',
          borderRadius: '0 0 10px 10px',
          background: 'rgba(150,170,178,.35)',
        }}
      />
    </div>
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
        gap: '60px',
      }}
    >
      <div
        style={{
          position: 'relative',
          width: '470px',
          height: '600px',
          borderRadius: '22px',
          background: 'linear-gradient(100deg, #E9ECEA, #FBFCFB 45%, #E3E6E4)',
          boxShadow: '0 40px 80px rgba(0,0,0,.55), inset -6px 0 0 rgba(0,0,0,.05)',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: '14px',
            borderRadius: '16px',
            background: '#C9D0D2',
            boxShadow: 'inset 0 0 0 1px rgba(0,0,0,.06)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: '18px',
            borderRadius: '12px',
            overflow: 'hidden',
            background: 'linear-gradient(180deg, #F7F9F9, #E9EEEF 60%, #DEE5E7)',
            boxShadow: 'inset 0 14px 24px -10px rgba(40,60,70,.25), inset 0 -10px 20px -10px rgba(40,60,70,.2)',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: '0',
              background: 'radial-gradient(70% 45% at 50% 0%, rgba(255,250,232,.95), rgba(255,250,232,0) 70%)',
            }}
          />
          <Wall side="l" />
          <Wall side="r" />
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '0',
              width: '110px',
              height: '10px',
              marginLeft: '-55px',
              borderRadius: '0 0 8px 8px',
              background: 'linear-gradient(180deg, #E4E8E9, #FFFBEA)',
              boxShadow: '0 4px 24px 8px rgba(255,248,222,.85)',
            }}
          />
          {SHELF_Y.map((y) => (
            <Shelf key={y} y={y} />
          ))}
          <Drawer top={SHELF_Y[2] + 14} />
          {fridge.map((f) => {
            const [shelf, x, h, r, img] = SPOTS[f.kind],
              w = Math.round(h * r);
            return [
              <div
                key={f.kind + 's'}
                style={{
                  position: 'absolute',
                  left: `${x + w * 0.05}px`,
                  top: `${SHELF_Y[shelf] - 5}px`,
                  width: `${w * 0.9}px`,
                  height: '8px',
                  borderRadius: '50%',
                  background: 'rgba(40,55,62,.22)',
                  filter: 'blur(3px)',
                }}
              />,
              <button
                key={f.kind}
                onClick={f.pick}
                aria-label={f.name}
                aria-pressed={f.sel}
                title={f.name}
                className="fridge-item"
                style={{
                  position: 'absolute',
                  left: `${x}px`,
                  top: `${SHELF_Y[shelf] - h}px`,
                  width: `${w}px`,
                  height: `${h}px`,
                  padding: '0',
                  border: 'none',
                  background: 'none',
                  cursor: 'pointer',
                  transform: f.sel ? 'translateY(-6px)' : 'none',
                  filter: f.sel ? 'drop-shadow(0 8px 10px rgba(0,0,0,.22))' : 'drop-shadow(0 3px 3px rgba(0,0,0,.12))',
                  transition: 'transform .2s, filter .2s',
                }}
              >
                <img
                  src={`/media/fridge-${img}.webp`}
                  alt=""
                  draggable="false"
                  style={{ display: 'block', width: '100%', height: '100%' }}
                />
              </button>,
            ];
          })}
        </div>
      </div>
      <div
        style={{
          width: '420px',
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
          Click anything on the shelves.
        </div>
      </div>
    </div>
  );
}
