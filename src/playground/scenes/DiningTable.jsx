export default function DiningTable({ v }) {
  const {
    d0name,
    d0ring,
    d0s,
    d1name,
    d1ring,
    d1s,
    d2name,
    d2ring,
    d2s,
    d3name,
    d3ring,
    d3s,
    dish,
    dishNo,
    pickD0,
    pickD1,
    pickD2,
    pickD3,
    uiDine,
  } = v;
  return (
    <>
      {uiDine && (
        <div
          className="rise real"
          style={{
            position: 'absolute',
            inset: '0',
            zIndex: '10',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '56px',
          }}
        >
          <div style={{ position: 'relative', width: '600px', height: '600px', flex: 'none' }}>
            <div
              style={{
                position: 'absolute',
                inset: '0',
                borderRadius: '50%',
                background: 'radial-gradient(circle at 42% 38%, #B07A4C, #94603A 45%, #7A4A2A 80%, #5E3820)',
                boxShadow:
                  '0 40px 80px rgba(0,0,0,.6), inset 0 0 0 10px #6E4226, inset 0 0 0 12px rgba(255,220,180,.12)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: '40px',
                borderRadius: '50%',
                background:
                  'repeating-radial-gradient(circle at 46% 44%, rgba(0,0,0,0) 0 22px, rgba(60,30,10,.08) 22px 24px)',
              }}
            />
            <button
              onClick={pickD0}
              aria-label={d0name}
              style={{
                position: 'absolute',
                left: '66px',
                top: '66px',
                width: '220px',
                height: '220px',
                padding: '0',
                border: 'none',
                background: 'none',
                cursor: 'pointer',
                borderRadius: '50%',
                transform: `scale(${d0s})`,
                transition: 'transform .25s',
                outline: d0ring,
                outlineOffset: '22px',
              }}
            >
              <img
                loading="lazy"
                decoding="async"
                src="/media/8ecc83cc5b9f.webp"
                alt=""
                draggable="false"
                style={{
                  position: 'absolute',
                  left: '-16px',
                  top: '-16px',
                  width: '252px',
                  height: '252px',
                  objectFit: 'contain',
                  filter: 'drop-shadow(0 10px 12px rgba(40,20,5,.45))',
                  pointerEvents: 'none',
                }}
              />
            </button>{' '}
            <button
              onClick={pickD1}
              aria-label={d1name}
              style={{
                position: 'absolute',
                left: '314px',
                top: '66px',
                width: '220px',
                height: '220px',
                padding: '0',
                border: 'none',
                background: 'none',
                cursor: 'pointer',
                borderRadius: '50%',
                transform: `scale(${d1s})`,
                transition: 'transform .25s',
                outline: d1ring,
                outlineOffset: '22px',
              }}
            >
              <img
                loading="lazy"
                decoding="async"
                src="/media/0b00bfd2fbfd.webp"
                alt=""
                draggable="false"
                style={{
                  position: 'absolute',
                  left: '-16px',
                  top: '-16px',
                  width: '252px',
                  height: '252px',
                  objectFit: 'contain',
                  filter: 'drop-shadow(0 10px 12px rgba(40,20,5,.45))',
                  pointerEvents: 'none',
                }}
              />
            </button>{' '}
            <button
              onClick={pickD2}
              aria-label={d2name}
              style={{
                position: 'absolute',
                left: '66px',
                top: '314px',
                width: '220px',
                height: '220px',
                padding: '0',
                border: 'none',
                background: 'none',
                cursor: 'pointer',
                borderRadius: '50%',
                transform: `scale(${d2s})`,
                transition: 'transform .25s',
                outline: d2ring,
                outlineOffset: '22px',
              }}
            >
              <img
                loading="lazy"
                decoding="async"
                src="/media/d3bdb4e5539f.webp"
                alt=""
                draggable="false"
                style={{
                  position: 'absolute',
                  left: '-16px',
                  top: '-16px',
                  width: '252px',
                  height: '252px',
                  objectFit: 'contain',
                  filter: 'drop-shadow(0 10px 12px rgba(40,20,5,.45))',
                  pointerEvents: 'none',
                }}
              />
            </button>{' '}
            <button
              onClick={pickD3}
              aria-label={d3name}
              style={{
                position: 'absolute',
                left: '314px',
                top: '314px',
                width: '220px',
                height: '220px',
                padding: '0',
                border: 'none',
                background: 'none',
                cursor: 'pointer',
                borderRadius: '50%',
                transform: `scale(${d3s})`,
                transition: 'transform .25s',
                outline: d3ring,
                outlineOffset: '22px',
              }}
            >
              <img
                loading="lazy"
                decoding="async"
                src="/media/33dde738d449.webp"
                alt=""
                draggable="false"
                style={{
                  position: 'absolute',
                  left: '-16px',
                  top: '-16px',
                  width: '252px',
                  height: '252px',
                  objectFit: 'contain',
                  filter: 'drop-shadow(0 10px 12px rgba(40,20,5,.45))',
                  pointerEvents: 'none',
                }}
              />
            </button>
          </div>
          <div
            style={{
              width: '380px',
              boxSizing: 'border-box',
              background: '#FBF8F1',
              borderRadius: '6px',
              padding: '32px',
              boxShadow: '0 30px 60px rgba(0,0,0,.5)',
              color: '#1C1A17',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              flex: 'none',
            }}
          >
            <div style={{ fontSize: '12px', letterSpacing: '.08em', textTransform: 'uppercase', color: '#8A847C' }}>
              Favourite dishes · {dishNo} of 4
            </div>
            <div style={{ fontFamily: 'Newsreader, serif', fontSize: '34px', lineHeight: '1.1' }}>{dish.name}</div>
            <div style={{ fontSize: '15px', color: '#5E5850' }}>{dish.sub}</div>
            <p style={{ margin: '8px 0 0', fontSize: '15px', lineHeight: '1.6', color: '#3A3631' }}>{dish.note}</p>
            <p style={{ margin: '0', fontSize: '15px', lineHeight: '1.6', color: '#5E5850' }}>{dish.where}</p>
            <div style={{ fontSize: '13px', color: '#8A847C', marginTop: '8px' }}>
              Click a dish on the table to read about it.
            </div>
          </div>
        </div>
      )}
    </>
  );
}
