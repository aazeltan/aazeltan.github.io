export default function Hero({ v }) {
  return (
    <section className="hero" style={{ padding: '104px 0 100px', maxWidth: '1000px' }}>
      <p
        className="mono"
        style={{
          margin: '0 0 14px',
          fontSize: '22px',
          color: '#C4472A',
          transform: 'rotate(-2deg)',
          transformOrigin: 'left',
          display: 'inline-block',
        }}
      >
        hi, i'm aazel!
      </p>
      <h1
        className="serif hero-h1"
        style={{
          margin: '0',
          maxWidth: '980px',
          fontWeight: '400',
          fontSize: '48px',
          lineHeight: '1.32',
          letterSpacing: '-0.02em',
          color: '#121316',
        }}
      >
        I’m a{' '}
        <span
          style={{
            background: 'linear-gradient(transparent 56%, #CDD0F0 56%, #CDD0F0 92%, transparent 92%)',
            padding: '0 3px',
          }}
        >
          data scientist
        </span>{' '}
        who uses data to shape strategy and optimize products, builds things people{' '}
        <span
          style={{
            background: 'linear-gradient(transparent 56%, #F1D2C4 56%, #F1D2C4 92%, transparent 92%)',
            padding: '0 3px',
          }}
        >
          actually want
        </span>
        , and automates the tedious workflows so everyone gets{' '}
        <span className="tb">
          a little time back
          <svg className="tb-clock" aria-hidden="true" viewBox="0 0 24 24">
            <path
              d="M5.2 6.2 A3 3 0 0 1 9 3.6 M18.8 6.2 A3 3 0 0 0 15 3.6"
              fill="none"
              stroke="#C4472A"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path d="M7.5 20.5 L6.4 22 M16.5 20.5 L17.6 22" stroke="#C4472A" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="12" cy="13" r="8.2" fill="#FBF1EA" stroke="#C4472A" strokeWidth="1.6" />
            <g stroke="#D9A896" strokeWidth="1.2" strokeLinecap="round">
              <path d="M12 6.4v1.1M12 18.5v1.1M5.4 13h1.1M17.5 13h1.1" />
            </g>
            <path className="tb-h" d="M12 13 V9.4" stroke="#121316" strokeWidth="1.6" strokeLinecap="round" />
            <path className="tb-m" d="M12 13 V7.6" stroke="#121316" strokeWidth="1.2" strokeLinecap="round" />
            <circle cx="12" cy="13" r="1" fill="#C4472A" />
          </svg>
          <svg
            aria-hidden="true"
            viewBox="0 0 200 10"
            preserveAspectRatio="none"
            style={{
              position: 'absolute',
              left: '0',
              right: '0',
              bottom: '-6px',
              width: '100%',
              height: '9px',
              overflow: 'visible',
            }}
          >
            <path
              d="M2 6 Q 14 1 26 6 T 50 6 T 74 6 T 98 6 T 122 6 T 146 6 T 170 6 T 198 5"
              fill="none"
              stroke="#C4472A"
              strokeWidth="2.2"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </span>
        .
      </h1>
      <p
        style={{
          margin: '30px 0 0',
          display: 'flex',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '8px',
          fontSize: '14px',
          color: '#686A71',
        }}
      >
        <span className="mono">Currently at</span>{' '}
        <img
          loading="lazy"
          decoding="async"
          src="/media/1a59b4c32a4f.webp"
          alt="Meta"
          style={{ height: '30px', width: 'auto', margin: '-4px 0' }}
        />{' '}
        <span style={{ margin: '0 4px', color: '#C4C2BD' }}>·</span> <span className="mono">Based in</span>{' '}
        <span className="sf">
          <span className="mono" style={{ color: '#C4472A' }}>
            San Francisco
          </span>
          <span className="gg">
            <svg
              width="48"
              height="20"
              viewBox="0 0 24 10"
              shapeRendering="crispEdges"
              aria-hidden="true"
              style={{ display: 'block' }}
            >
              <rect x="0" y="5" width="1" height="1" fill="#D4532F" />
              <rect x="0" y="6" width="1" height="1" fill="#A83E22" />
              <rect x="1" y="4" width="1" height="1" fill="#D4532F" />
              <rect x="1" y="6" width="1" height="1" fill="#A83E22" />
              <rect x="1" y="9" width="1" height="1" fill="#9EC4DD" />
              <rect x="2" y="3" width="1" height="1" fill="#D4532F" />
              <rect x="2" y="6" width="1" height="1" fill="#A83E22" />
              <rect x="2" y="9" width="1" height="1" fill="#9EC4DD" />
              <rect x="3" y="2" width="1" height="1" fill="#D4532F" />
              <rect x="3" y="6" width="1" height="1" fill="#A83E22" />
              <rect x="4" y="1" width="1" height="1" fill="#D4532F" />
              <rect x="4" y="6" width="1" height="1" fill="#A83E22" />
              <rect x="5" y="0" width="1" height="1" fill="#D4532F" />
              <rect x="5" y="1" width="1" height="1" fill="#D4532F" />
              <rect x="5" y="2" width="1" height="1" fill="#D4532F" />
              <rect x="5" y="3" width="1" height="1" fill="#D4532F" />
              <rect x="5" y="4" width="1" height="1" fill="#D4532F" />
              <rect x="5" y="5" width="1" height="1" fill="#D4532F" />
              <rect x="5" y="6" width="1" height="1" fill="#D4532F" />
              <rect x="5" y="7" width="1" height="1" fill="#D4532F" />
              <rect x="5" y="8" width="1" height="1" fill="#D4532F" />
              <rect x="6" y="1" width="1" height="1" fill="#D4532F" />
              <rect x="6" y="3" width="1" height="1" fill="#D4532F" />
              <rect x="6" y="6" width="1" height="1" fill="#A83E22" />
              <rect x="7" y="0" width="1" height="1" fill="#D4532F" />
              <rect x="7" y="1" width="1" height="1" fill="#D4532F" />
              <rect x="7" y="2" width="1" height="1" fill="#D4532F" />
              <rect x="7" y="3" width="1" height="1" fill="#D4532F" />
              <rect x="7" y="4" width="1" height="1" fill="#D4532F" />
              <rect x="7" y="5" width="1" height="1" fill="#D4532F" />
              <rect x="7" y="6" width="1" height="1" fill="#D4532F" />
              <rect x="7" y="7" width="1" height="1" fill="#D4532F" />
              <rect x="7" y="8" width="1" height="1" fill="#D4532F" />
              <rect x="8" y="1" width="1" height="1" fill="#D4532F" />
              <rect x="8" y="6" width="1" height="1" fill="#A83E22" />
              <rect x="9" y="2" width="1" height="1" fill="#D4532F" />
              <rect x="9" y="3" width="1" height="1" fill="#E39A82" />
              <rect x="9" y="4" width="1" height="1" fill="#E39A82" />
              <rect x="9" y="5" width="1" height="1" fill="#E39A82" />
              <rect x="9" y="6" width="1" height="1" fill="#A83E22" />
              <rect x="10" y="3" width="1" height="1" fill="#D4532F" />
              <rect x="10" y="4" width="1" height="1" fill="#E39A82" />
              <rect x="10" y="5" width="1" height="1" fill="#E39A82" />
              <rect x="10" y="6" width="1" height="1" fill="#A83E22" />
              <rect x="10" y="9" width="1" height="1" fill="#9EC4DD" />
              <rect x="11" y="4" width="1" height="1" fill="#D4532F" />
              <rect x="11" y="6" width="1" height="1" fill="#A83E22" />
              <rect x="11" y="9" width="1" height="1" fill="#9EC4DD" />
              <rect x="12" y="4" width="1" height="1" fill="#D4532F" />
              <rect x="12" y="6" width="1" height="1" fill="#A83E22" />
              <rect x="13" y="3" width="1" height="1" fill="#D4532F" />
              <rect x="13" y="4" width="1" height="1" fill="#E39A82" />
              <rect x="13" y="5" width="1" height="1" fill="#E39A82" />
              <rect x="13" y="6" width="1" height="1" fill="#A83E22" />
              <rect x="13" y="9" width="1" height="1" fill="#9EC4DD" />
              <rect x="14" y="2" width="1" height="1" fill="#D4532F" />
              <rect x="14" y="3" width="1" height="1" fill="#E39A82" />
              <rect x="14" y="4" width="1" height="1" fill="#E39A82" />
              <rect x="14" y="5" width="1" height="1" fill="#E39A82" />
              <rect x="14" y="6" width="1" height="1" fill="#A83E22" />
              <rect x="14" y="9" width="1" height="1" fill="#9EC4DD" />
              <rect x="15" y="1" width="1" height="1" fill="#D4532F" />
              <rect x="15" y="6" width="1" height="1" fill="#A83E22" />
              <rect x="16" y="0" width="1" height="1" fill="#D4532F" />
              <rect x="16" y="1" width="1" height="1" fill="#D4532F" />
              <rect x="16" y="2" width="1" height="1" fill="#D4532F" />
              <rect x="16" y="3" width="1" height="1" fill="#D4532F" />
              <rect x="16" y="4" width="1" height="1" fill="#D4532F" />
              <rect x="16" y="5" width="1" height="1" fill="#D4532F" />
              <rect x="16" y="6" width="1" height="1" fill="#D4532F" />
              <rect x="16" y="7" width="1" height="1" fill="#D4532F" />
              <rect x="16" y="8" width="1" height="1" fill="#D4532F" />
              <rect x="17" y="1" width="1" height="1" fill="#D4532F" />
              <rect x="17" y="3" width="1" height="1" fill="#D4532F" />
              <rect x="17" y="6" width="1" height="1" fill="#A83E22" />
              <rect x="18" y="0" width="1" height="1" fill="#D4532F" />
              <rect x="18" y="1" width="1" height="1" fill="#D4532F" />
              <rect x="18" y="2" width="1" height="1" fill="#D4532F" />
              <rect x="18" y="3" width="1" height="1" fill="#D4532F" />
              <rect x="18" y="4" width="1" height="1" fill="#D4532F" />
              <rect x="18" y="5" width="1" height="1" fill="#D4532F" />
              <rect x="18" y="6" width="1" height="1" fill="#D4532F" />
              <rect x="18" y="7" width="1" height="1" fill="#D4532F" />
              <rect x="18" y="8" width="1" height="1" fill="#D4532F" />
              <rect x="19" y="1" width="1" height="1" fill="#D4532F" />
              <rect x="19" y="6" width="1" height="1" fill="#A83E22" />
              <rect x="20" y="2" width="1" height="1" fill="#D4532F" />
              <rect x="20" y="6" width="1" height="1" fill="#A83E22" />
              <rect x="21" y="3" width="1" height="1" fill="#D4532F" />
              <rect x="21" y="6" width="1" height="1" fill="#A83E22" />
              <rect x="21" y="9" width="1" height="1" fill="#9EC4DD" />
              <rect x="22" y="4" width="1" height="1" fill="#D4532F" />
              <rect x="22" y="6" width="1" height="1" fill="#A83E22" />
              <rect x="22" y="9" width="1" height="1" fill="#9EC4DD" />
              <rect x="23" y="5" width="1" height="1" fill="#D4532F" />
              <rect x="23" y="6" width="1" height="1" fill="#A83E22" />
            </svg>
            <span className="fog" />
          </span>
        </span>
      </p>
    </section>
  );
}
