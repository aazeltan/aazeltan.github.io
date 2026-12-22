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

// a glass shelf with a plastic front trim, seen a little from above
function Shelf({ y }) {
  return (
    <>
      <div
        style={abs({
          left: WALL - 8,
          right: WALL - 8,
          top: y - 12,
          height: 12,
          background: 'linear-gradient(180deg, rgba(200,222,226,.15), rgba(200,222,226,.55))',
          clipPath: 'polygon(8px 0, calc(100% - 8px) 0, 100% 100%, 0 100%)',
        })}
      />
      <div
        style={abs({
          left: WALL - 10,
          right: WALL - 10,
          top: y,
          height: 7,
          borderRadius: 2,
          background: 'linear-gradient(180deg, #FFFFFF, #D9DFE1 70%, #C4CBCE)',
          boxShadow: '0 1px 0 rgba(255,255,255,.8), 0 10px 14px -4px rgba(40,60,70,.18)',
        })}
      />
    </>
  );
}

// side wall: a strip that narrows towards the back, with the ledges the shelves sit on
function Wall({ left }) {
  return (
    <div
      style={abs({
        top: 0,
        bottom: 0,
        [left ? 'left' : 'right']: 0,
        width: WALL,
        background: left ? 'linear-gradient(90deg, #DCE2E4, #EEF2F3)' : 'linear-gradient(270deg, #D3DADD, #E9EEEF)',
        clipPath: left
          ? 'polygon(0 0, 100% 14px, 100% calc(100% - 14px), 0 100%)'
          : 'polygon(0 14px, 100% 0, 100% 100%, 0 calc(100% - 14px))',
      })}
    />
  );
}

// a crisper drawer: clear blue-tinted plastic with produce showing through
function Drawer({ left, width, items }) {
  return (
    <div
      style={abs({
        left,
        top: DRAWER_Y,
        width,
        bottom: 8,
        borderRadius: '4px 4px 8px 8px',
        overflow: 'hidden',
        background: '#E3ECEF',
      })}
    >
      {items.map(([l, t, w, h, c], i) => (
        <div key={i} style={abs({ left: l, top: t, width: w, height: h, borderRadius: '50%', background: c })} />
      ))}
      <div
        style={abs({
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(214,234,242,.55) 0 22%, rgba(226,240,246,.35) 22% 26%, rgba(214,234,242,.45) 26%)',
          backdropFilter: 'blur(3px)',
          boxShadow: 'inset 0 0 0 1.5px rgba(150,185,200,.55), inset 0 3px 0 rgba(255,255,255,.9)',
        })}
      />
      <div
        style={abs({
          left: '-20%',
          top: 0,
          width: '30%',
          height: '100%',
          transform: 'skewX(-24deg)',
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,.35), transparent)',
        })}
      />
    </div>
  );
}

// an open door: its outer edge is nearer to us, so it is a little taller than the hinge side
function Door({ side }) {
  const left = side === 'l';
  const shape = left ? 'polygon(0 0, 100% 4%, 100% 96%, 0 100%)' : 'polygon(0 4%, 100% 0, 100% 100%, 0 96%)';
  return (
    <div style={abs({ left: left ? 0 : W - DOOR, top: 4, width: DOOR, height: 604 })}>
      <div
        style={abs({
          inset: 0,
          clipPath: shape,
          background: left
            ? 'linear-gradient(90deg, #8F989D, #B4BCC0 30%, #A4ACB0)'
            : 'linear-gradient(270deg, #8F989D, #B4BCC0 30%, #A4ACB0)',
        })}
      />
      <div
        style={abs({
          left: left ? 10 : 8,
          right: left ? 8 : 10,
          top: 8,
          bottom: 8,
          clipPath: shape,
          background: 'linear-gradient(180deg, #F4F8F9, #E6EDF0)',
          boxShadow: 'inset 0 0 0 1px rgba(120,140,150,.2)',
        })}
      />
      {!left && (
        <div
          style={abs({
            right: -8,
            top: 170,
            width: 12,
            height: 240,
            borderRadius: 6,
            background: 'linear-gradient(90deg, #DADFE1, #FFFFFF 50%, #CDD3D6)',
            boxShadow: '2px 4px 8px rgba(0,0,0,.25)',
          })}
        />
      )}
    </div>
  );
}

// the clear front lip of a door bin, drawn over whatever stands in it
function BinLip({ side, y }) {
  return (
    <div
      style={abs({
        left: side === 'l' ? 16 : W - DOOR + 12,
        top: y - 30,
        width: DOOR - 28,
        height: 34,
        borderRadius: '2px 2px 6px 6px',
        background: 'linear-gradient(180deg, rgba(230,244,250,.55), rgba(205,228,238,.75))',
        boxShadow:
          'inset 0 2px 0 rgba(255,255,255,.95), inset 0 0 0 1.5px rgba(140,175,190,.5), 0 6px 8px rgba(0,0,0,.08)',
        pointerEvents: 'none',
      })}
    />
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
          background: 'rgba(40,55,62,.22)',
          filter: 'blur(3px)',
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
          filter: f.sel ? 'drop-shadow(0 8px 10px rgba(0,0,0,.22))' : 'drop-shadow(0 3px 3px rgba(0,0,0,.12))',
          transition: 'transform .2s, filter .2s',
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
  const inside = fridge.filter((f) => SPOTS[f.kind][0] === 'in'),
    inDoors = fridge.filter((f) => SPOTS[f.kind][0] !== 'in'),
    half = (BODY - 2 * IN - 2 * WALL - 10) / 2;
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
        <div
          style={abs({
            left: DOOR + 20,
            width: BODY - 40,
            top: 556,
            height: 52,
            borderRadius: '0 0 8px 8px',
            background:
              'repeating-linear-gradient(90deg, #5E666B 0 18px, #7C858A 18px 22px), linear-gradient(#6E777C, #6E777C)',
            backgroundSize: '100% 7px, 100% 100%',
            backgroundRepeat: 'repeat-y',
            boxShadow: 'inset 0 0 0 6px #A9B1B5',
          })}
        />
        <div
          style={abs({
            left: DOOR,
            top: 0,
            width: BODY,
            height: 560,
            borderRadius: '10px 10px 4px 4px',
            background: 'linear-gradient(100deg, #DFE4E6, #F7F9F9 45%, #D9DEE0)',
            boxShadow: '0 40px 80px rgba(0,0,0,.55)',
          })}
        >
          <div
            style={abs({
              inset: IN - 4,
              borderRadius: 10,
              background: '#C9D0D2',
            })}
          />
          <div
            style={abs({
              inset: IN,
              borderRadius: 7,
              overflow: 'hidden',
              background: 'linear-gradient(180deg, #F7F9F9, #E9EEEF 60%, #DEE5E7)',
              boxShadow: 'inset 0 14px 24px -10px rgba(40,60,70,.25), inset 0 -10px 20px -10px rgba(40,60,70,.2)',
            })}
          >
            <div
              style={abs({
                inset: 0,
                background: 'radial-gradient(70% 40% at 50% 0%, rgba(255,250,232,.95), rgba(255,250,232,0) 70%)',
              })}
            />
            <Wall left />
            <Wall />
            <div
              style={abs({
                left: '50%',
                top: 0,
                width: 110,
                height: 10,
                marginLeft: -55,
                borderRadius: '0 0 8px 8px',
                background: 'linear-gradient(180deg, #E4E8E9, #FFFBEA)',
                boxShadow: '0 4px 24px 8px rgba(255,248,222,.85)',
              })}
            />
            {SHELF_Y.map((y) => (
              <Shelf key={y} y={y} />
            ))}
            <Drawer
              left={WALL}
              width={half}
              items={[
                [14, 70, 70, 60, '#D9534A'],
                [60, 82, 60, 54, '#E8913E'],
                [100, 66, 62, 60, '#C9473F'],
              ]}
            />
            <Drawer
              left={WALL + half + 10}
              width={half}
              items={[
                [10, 64, 110, 76, '#6FA35C'],
                [104, 78, 56, 56, '#9CC46A'],
                [70, 96, 50, 40, '#F2D35B'],
              ]}
            />
          </div>
        </div>
        {/* door items sit inside the door, so the door comes first and their bins' lips go over them */}
        <Door side="l" />
        <Door side="r" />
        {inside.concat(inDoors).map((f) => (
          <Item key={f.kind} f={f} />
        ))}
        {BIN_Y.map((y) => (
          <BinLip key={'l' + y} side="l" y={y} />
        ))}
        {BIN_Y.map((y) => (
          <BinLip key={'r' + y} side="r" y={y} />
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
