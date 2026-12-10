export default function Kitchen({ v }) {
  const { f0, f1, f2, f3, food, pickF0, pickF1, pickF2, pickF3, uiKitchen } = v;
  return (
    <>
      {uiKitchen && (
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
                right: '22px',
                top: '160px',
                width: '12px',
                height: '180px',
                borderRadius: '6px',
                background: 'linear-gradient(90deg, #A9AEB1, #F2F3F3, #A9AEB1)',
              }}
            />
            <div
              style={{
                position: 'absolute',
                left: '34px',
                top: '44px',
                width: '180px',
                padding: '9px 9px 0',
                background: '#FFFFFF',
                boxShadow: '0 8px 16px rgba(0,0,0,.18)',
                transform: 'rotate(-4deg)',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: '76px',
                  top: '-12px',
                  width: '26px',
                  height: '26px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 35% 35%, #F28B7B, #C2402E)',
                  boxShadow: '0 3px 6px rgba(0,0,0,.3)',
                }}
              />
              <div
                data-picture-slot=""
                style={{
                  width: '162px',
                  height: '140px',
                  background: '#E9E4DA',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '12px',
                  color: '#6B655C',
                }}
              >
                Food photo
              </div>
              <button
                onClick={pickF0}
                style={{
                  width: '100%',
                  minHeight: '44px',
                  border: 'none',
                  background: 'none',
                  fontFamily: 'Newsreader, serif',
                  fontSize: '17px',
                  color: '#1C1A17',
                  cursor: 'pointer',
                }}
              >
                {f0}
              </button>
            </div>
            <div
              style={{
                position: 'absolute',
                left: '236px',
                top: '70px',
                width: '180px',
                padding: '9px 9px 0',
                background: '#FFFFFF',
                boxShadow: '0 8px 16px rgba(0,0,0,.18)',
                transform: 'rotate(3deg)',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: '76px',
                  top: '-12px',
                  width: '26px',
                  height: '26px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 35% 35%, #F5D46E, #C99A2E)',
                  boxShadow: '0 3px 6px rgba(0,0,0,.3)',
                }}
              />
              <div
                data-picture-slot=""
                style={{
                  width: '162px',
                  height: '140px',
                  background: '#E9E4DA',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '12px',
                  color: '#6B655C',
                }}
              >
                Food photo
              </div>
              <button
                onClick={pickF1}
                style={{
                  width: '100%',
                  minHeight: '44px',
                  border: 'none',
                  background: 'none',
                  fontFamily: 'Newsreader, serif',
                  fontSize: '17px',
                  color: '#1C1A17',
                  cursor: 'pointer',
                }}
              >
                {f1}
              </button>
            </div>
            <div
              style={{
                position: 'absolute',
                left: '44px',
                top: '300px',
                width: '180px',
                padding: '9px 9px 0',
                background: '#FFFFFF',
                boxShadow: '0 8px 16px rgba(0,0,0,.18)',
                transform: 'rotate(2deg)',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: '76px',
                  top: '-12px',
                  width: '26px',
                  height: '26px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 35% 35%, #9BC59D, #4E8A57)',
                  boxShadow: '0 3px 6px rgba(0,0,0,.3)',
                }}
              />
              <div
                data-picture-slot=""
                style={{
                  width: '162px',
                  height: '140px',
                  background: '#E9E4DA',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '12px',
                  color: '#6B655C',
                }}
              >
                Food photo
              </div>
              <button
                onClick={pickF2}
                style={{
                  width: '100%',
                  minHeight: '44px',
                  border: 'none',
                  background: 'none',
                  fontFamily: 'Newsreader, serif',
                  fontSize: '17px',
                  color: '#1C1A17',
                  cursor: 'pointer',
                }}
              >
                {f2}
              </button>
            </div>
            <div
              style={{
                position: 'absolute',
                left: '240px',
                top: '330px',
                width: '180px',
                padding: '9px 9px 0',
                background: '#FFFFFF',
                boxShadow: '0 8px 16px rgba(0,0,0,.18)',
                transform: 'rotate(-3deg)',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: '76px',
                  top: '-12px',
                  width: '26px',
                  height: '26px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 35% 35%, #8FB3E0, #3E6BA8)',
                  boxShadow: '0 3px 6px rgba(0,0,0,.3)',
                }}
              />
              <div
                data-picture-slot=""
                style={{
                  width: '162px',
                  height: '140px',
                  background: '#E9E4DA',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '12px',
                  color: '#6B655C',
                }}
              >
                Food photo
              </div>
              <button
                onClick={pickF3}
                style={{
                  width: '100%',
                  minHeight: '44px',
                  border: 'none',
                  background: 'none',
                  fontFamily: 'Newsreader, serif',
                  fontSize: '17px',
                  color: '#1C1A17',
                  cursor: 'pointer',
                }}
              >
                {f3}
              </button>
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
              {food.kind}
            </div>
            <div style={{ fontFamily: 'Newsreader, serif', fontSize: '32px', lineHeight: '1.1', margin: '6px 0 22px' }}>
              {food.name}
            </div>
            <div style={{ fontSize: '15px', color: '#5E5850', lineHeight: '32px' }}>{food.sub}</div>
            <div style={{ fontSize: '16px', lineHeight: '32px', whiteSpace: 'pre-line' }}>{food.note}</div>
          </div>
        </div>
      )}
    </>
  );
}
