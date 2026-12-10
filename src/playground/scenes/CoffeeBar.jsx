export default function CoffeeBar({ v }) {
  const { cCursor, cDown, cHint, cHintOn, cMove, cReset, cResetLabel, cSay, cSteps, cTgt, cTgtOn, cUp, cpx, uiCoffee } =
    v;
  return (
    <>
      {uiCoffee && (
        <div
          className="real"
          style={{
            position: 'absolute',
            inset: '0',
            zIndex: '10',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '32px',
          }}
        >
          <div
            data-cscene=""
            onPointerDown={cDown}
            onPointerMove={cMove}
            onPointerUp={cUp}
            onPointerCancel={cUp}
            style={{
              position: 'relative',
              width: '800px',
              height: '496px',
              flex: 'none',
              overflow: 'hidden',
              borderRadius: '4px',
              boxShadow: '0 40px 80px rgba(0,0,0,.6)',
              cursor: cCursor,
              touchAction: 'none',
              userSelect: 'none',
            }}
          >
            {cpx.map((r, rIndex) => (
              <div
                key={rIndex}
                style={{
                  position: 'absolute',
                  left: `${r.l}px`,
                  top: `${r.t}px`,
                  width: `${r.w}px`,
                  height: `${r.h}px`,
                  background: r.c,
                  pointerEvents: 'none',
                }}
              />
            ))}{' '}
            {cTgtOn && (
              <div
                style={{
                  position: 'absolute',
                  left: `${cTgt.l}px`,
                  top: `${cTgt.t}px`,
                  width: `${cTgt.w}px`,
                  height: `${cTgt.h}px`,
                  boxSizing: 'border-box',
                  border: '3px dashed rgba(255,255,255,.9)',
                  borderRadius: '8px',
                  background: 'rgba(255,255,255,.12)',
                  pointerEvents: 'none',
                }}
              />
            )}{' '}
            {cHintOn && (
              <div
                className="pulse"
                style={{
                  position: 'absolute',
                  left: `${cHint.l}px`,
                  top: `${cHint.t}px`,
                  width: '44px',
                  height: '44px',
                  borderRadius: '50%',
                  border: '3px solid #F2B04A',
                  boxShadow: '0 0 0 4px rgba(242,176,74,.25)',
                  pointerEvents: 'none',
                }}
              />
            )}
            <div
              style={{
                position: 'absolute',
                left: '16px',
                top: '16px',
                padding: '8px 14px',
                borderRadius: '999px',
                background: 'rgba(28,26,23,.88)',
                color: '#FBF8F1',
                fontFamily: 'Inter, sans-serif',
                fontSize: '14px',
                pointerEvents: 'none',
              }}
            >
              {cSay}
            </div>
          </div>
          <div
            style={{
              width: '340px',
              boxSizing: 'border-box',
              background: '#FBF8F1',
              borderRadius: '6px',
              padding: '28px',
              boxShadow: '0 30px 60px rgba(0,0,0,.5)',
              color: '#1C1A17',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              flex: 'none',
            }}
          >
            <div style={{ fontSize: '12px', letterSpacing: '.08em', textTransform: 'uppercase', color: '#8A847C' }}>
              Coffee corner
            </div>
            <div style={{ fontFamily: 'Newsreader, serif', fontSize: '32px', lineHeight: '1.1' }}>
              Make an iced latte
            </div>
            <div style={{ fontSize: '15px', color: '#5E5850' }}>[Your go-to order, e.g. oat milk, double shot]</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '7px', margin: '8px 0 4px' }}>
              {cSteps.map((c, cIndex) => (
                <div
                  key={cIndex}
                  style={{
                    display: 'flex',
                    gap: '10px',
                    alignItems: 'baseline',
                    fontSize: '15px',
                    color: c.col,
                    fontWeight: c.fw,
                  }}
                >
                  <span style={{ width: '16px', flex: 'none' }}>{c.mark}</span>
                  <span>{c.label}</span>
                </div>
              ))}
            </div>
            <div style={{ fontSize: '13px', color: '#8A847C' }}>
              Drag things with your mouse. The glowing ring shows what to pick up next.
            </div>
            <p style={{ margin: '0', fontSize: '14px', lineHeight: '1.6', color: '#5E5850' }}>
              [A line about your coffee habit or favourite café in LA.]
            </p>
            <button
              onClick={cReset}
              style={{
                alignSelf: 'flex-start',
                marginTop: '4px',
                minHeight: '44px',
                padding: '0 18px',
                borderRadius: '999px',
                border: 'none',
                background: '#1C1A17',
                color: '#FBF8F1',
                fontFamily: 'Inter, sans-serif',
                fontSize: '14px',
                cursor: 'pointer',
              }}
            >
              {cResetLabel}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
