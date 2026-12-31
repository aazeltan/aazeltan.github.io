export default function Door({ v }) {
  const { dClosed, dDelay, dOpen, dSwing, doorLabel, enter } = v;
  return (
    <div
      className="door-dock"
      style={{ position: 'fixed', left: '0', right: '0', bottom: '0', height: '0', zIndex: '8' }}
    >
      <button
        className="door"
        onClick={enter}
        aria-label="Click to enter the playground"
        style={{
          position: 'absolute',
          right: '36px',
          bottom: '0',
          width: '76px',
          height: '108px',
          padding: '0',
          border: 'none',
          background: 'none',
          cursor: 'pointer',
        }}
      >
        <div
          className="halo"
          style={{
            position: 'absolute',
            left: '-45px',
            right: '-45px',
            top: '-30px',
            bottom: '-8px',
            borderRadius: '50% 50% 0 0',
            background:
              'radial-gradient(ellipse at 50% 70%, rgba(255,196,110,.55), rgba(255,196,110,.18) 45%, rgba(255,196,110,0) 70%)',
            pointerEvents: 'none',
          }}
        />
        <div
          className="note"
          style={{
            position: 'absolute',
            right: '84px',
            bottom: '62px',
            width: '150px',
            height: '70px',
            pointerEvents: 'none',
          }}
        >
          <span
            className="script"
            style={{
              position: 'absolute',
              right: '30px',
              top: '-2px',
              fontSize: '16px',
              lineHeight: '1',
              whiteSpace: 'nowrap',
              transform: 'rotate(-5deg)',
              transformOrigin: '100% 50%',
            }}
          >
            {doorLabel}
          </span>{' '}
          <svg
            width="64"
            height="54"
            viewBox="0 0 64 54"
            fill="none"
            style={{ position: 'absolute', right: '-14px', top: '14px', overflow: 'visible' }}
          >
            <path d="M6 6 C 24 6, 44 14, 50 40" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            <path
              d="M42 33 L 50.5 41 L 55 30"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <img
          loading="lazy"
          decoding="async"
          src="/media/da8cbe5c53e0.webp"
          alt=""
          draggable="false"
          style={{
            position: 'absolute',
            left: '0',
            bottom: '0',
            width: '76px',
            height: '108px',
            opacity: dClosed,
            transition: `opacity 0s linear ${dDelay}s`,
          }}
        />{' '}
        <img
          loading="lazy"
          decoding="async"
          src="/media/ab6a5144f628.webp"
          alt=""
          draggable="false"
          style={{
            position: 'absolute',
            left: '0',
            bottom: '0',
            width: '76px',
            height: '108px',
            opacity: dOpen,
            transition: `opacity 0s linear ${dDelay}s`,
          }}
        />{' '}
        <img
          loading="lazy"
          decoding="async"
          src="/media/a30336a360bb.webp"
          alt=""
          draggable="false"
          style={{
            position: 'absolute',
            left: '0',
            bottom: '0',
            width: '76px',
            height: '108px',
            opacity: '0',
            animation: `${dSwing} .18s steps(1, end)`,
          }}
        />
      </button>
    </div>
  );
}
