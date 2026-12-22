// A side-by-side fridge with both doors open: click anything on the shelves or in the door bins.
// The fridge is one picture (702 x 685). Items stand in it at the spots below, and the clear fronts of the
// door bins are copies of the same picture clipped to just the bin, laid over whatever stands in that bin.

const W = 702,
  H = 685,
  ART = '/media/fridge-open.webp';

// each item: left edge, bottom edge, height, and its photo's width / height
const SPOTS = {
  cups: [236, 170, 78, 298 / 360, 'chobani'],
  bar: [338, 170, 100, 277 / 360, 'bark'],
  jar: [244, 256, 74, 280 / 360, 'kimchi'],
  chips: [356, 256, 80, 243 / 360, 'lays'],
  crisp: [104, 352, 82, 186 / 360, 'chili'],
  bottle: [548, 214, 118, 116 / 360, 'coconut'],
  carton: [544, 408, 120, 167 / 360, 'milk'],
};

// the front panel of each door bin, as an outline in the picture
const BIN_FRONTS = [
  '54px 309px, 205px 300px, 205px 351px, 54px 361px',
  '54px 446px, 205px 434px, 205px 491px, 54px 499px',
  '54px 586px, 205px 566px, 205px 627px, 54px 647px',
  '497px 186px, 650px 184px, 650px 221px, 497px 219px',
  '497px 376px, 650px 384px, 650px 423px, 497px 411px',
  '497px 440px, 650px 448px, 650px 498px, 497px 488px',
  '497px 572px, 650px 580px, 650px 646px, 497px 628px',
];

const abs = (o) => ({ position: 'absolute', ...o });

function Item({ f }) {
  const [x, y, h, r, img] = SPOTS[f.kind],
    w = Math.round(h * r);
  return (
    <>
      <div
        style={abs({
          left: x + w * 0.1,
          top: y - 4,
          width: w * 0.8,
          height: 6,
          borderRadius: '50%',
          background: 'rgba(40,60,70,.18)',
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
        gap: '40px',
      }}
    >
      <div
        style={{
          position: 'relative',
          width: `${W}px`,
          height: `${H}px`,
          flex: 'none',
          margin: '-27px -28px',
          transform: 'scale(.92)',
          filter: 'drop-shadow(0 30px 40px rgba(0,0,0,.45))',
        }}
      >
        <img src={ART} alt="" draggable="false" style={abs({ left: 0, top: 0, width: W, height: H })} />
        {fridge.map((f) => (
          <Item key={f.kind} f={f} />
        ))}
        {BIN_FRONTS.map((poly) => (
          <img
            key={poly}
            src={ART}
            alt=""
            aria-hidden="true"
            draggable="false"
            style={abs({
              left: 0,
              top: 0,
              width: W,
              height: H,
              clipPath: `polygon(${poly})`,
              opacity: 0.9,
              pointerEvents: 'none',
            })}
          />
        ))}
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
