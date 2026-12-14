export default function Footer({ v }) {
  return (
    <footer>
      <div style={{ maxWidth: '1040px', margin: '0 auto', padding: '0 24px 36px' }}>
        <div style={{ height: '1px', background: '#BFB9AF', marginBottom: '56px' }} />
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '40px',
          }}
        >
          <div style={{ maxWidth: '600px' }}>
            <h2
              className="serif"
              style={{ fontSize: '48px', lineHeight: '1.08', letterSpacing: '-0.02em', margin: '0' }}
            >
              Thanks for visiting my <em>digital corner</em>.
            </h2>
            <p className="mono" style={{ fontSize: '21px', color: '#55575E', margin: '14px 0 0' }}>
              Don't leave just yet! I'd love to chat and connect with you
              <svg
                width="18"
                height="16"
                viewBox="0 0 9 8"
                shapeRendering="crispEdges"
                aria-label="heart"
                style={{ display: 'inline-block', verticalAlign: '-2px', marginLeft: '4px' }}
              >
                <g fill="#D9707A">
                  <rect x="1" y="0" width="2" height="1" />
                  <rect x="6" y="0" width="2" height="1" />
                  <rect x="0" y="1" width="9" height="3" />
                  <rect x="1" y="4" width="7" height="1" />
                  <rect x="2" y="5" width="5" height="1" />
                  <rect x="3" y="6" width="3" height="1" />
                  <rect x="4" y="7" width="1" height="1" />
                </g>
                <rect x="1" y="1" width="1" height="1" fill="#F2B8BE" />
              </svg>
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '16px' }}>
            <div style={{ display: 'flex', gap: '12px' }}>
              <a
                className="soc"
                href="https://github.com/aazeltan"
                target="_blank"
                rel="noopener"
                aria-label="GitHub"
                title="GitHub"
              >
                <svg width="19" height="19" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z" />
                </svg>
              </a>{' '}
              <a
                className="soc"
                href="https://www.linkedin.com/in/aazeltan/"
                target="_blank"
                rel="noopener"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                <svg width="17" height="17" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <rect x="1.5" y="5.5" width="3" height="9" />
                  <circle cx="3" cy="2.6" r="1.7" />
                  <path d="M6.5 5.5h2.9v1.3c.45-.8 1.45-1.5 2.9-1.5 2.6 0 3.2 1.7 3.2 3.9v5.3h-3V9.9c0-1.1-.1-2.3-1.5-2.3s-1.6 1.1-1.6 2.2v4.7h-2.9z" />
                </svg>
              </a>{' '}
              <a className="soc" href="mailto:aazeltan@gmail.com" aria-label="Email" title="Email">
                <svg
                  width="19"
                  height="19"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="1.5" y="3.5" width="13" height="9.5" rx="1.5" />
                  <path d="M2 4.5l6 4.6 6-4.6" />
                </svg>
              </a>
            </div>
            <a className="resume mono" href="/Aazel_Tan_Resume.pdf" target="_blank" rel="noopener">
              Resume <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div
          className="made mono"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '7px',
            marginTop: '72px',
            fontSize: '18px',
            color: '#686A71',
          }}
        >
          <span>made with a gallon of</span>
          <span className="mug" title="coffee">
            <svg width="32" height="30" viewBox="0 0 14 13" shapeRendering="crispEdges" aria-hidden="true">
              <g className="steam" fill="#B9B3AA">
                <rect x="4" y="0" width="1" height="1" />
                <rect x="3" y="1" width="1" height="1" />
                <rect x="4" y="2" width="1" height="1" />
              </g>
              <g className="steam s2" fill="#B9B3AA">
                <rect x="7" y="0" width="1" height="1" />
                <rect x="8" y="1" width="1" height="1" />
                <rect x="7" y="2" width="1" height="1" />
              </g>
              <g fill="#5B3E2E">
                <rect x="1" y="3" width="10" height="1" />
                <rect x="1" y="4" width="1" height="7" />
                <rect x="10" y="4" width="1" height="7" />
                <rect x="2" y="11" width="8" height="1" />
                <rect x="11" y="5" width="2" height="1" />
                <rect x="12" y="6" width="1" height="3" />
                <rect x="11" y="9" width="2" height="1" />
                <rect x="0" y="12" width="13" height="1" />
              </g>
              <rect x="2" y="4" width="8" height="1" fill="#7A4E36" />
              <rect x="2" y="5" width="8" height="6" fill="#F3E3C3" />
              <rect x="2" y="7" width="8" height="1" fill="#E8A48C" />
              <rect x="3" y="5" width="1" height="1" fill="#FFF8EA" />
            </svg>
          </span>
          <span>and a sprinkle of</span>
          <span className="spark" title="Claude">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              stroke="#D97757"
              strokeWidth="2.6"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <line x1="14.20" y1="11.88" x2="22.49" y2="11.45" />
              <line x1="13.82" y1="13.23" x2="18.63" y2="16.47" />
              <line x1="13.20" y1="13.85" x2="17.45" y2="20.39" />
              <line x1="11.85" y1="14.19" x2="11.41" y2="20.48" />
              <line x1="11.00" y1="13.96" x2="7.01" y2="21.80" />
              <line x1="10.02" y1="12.96" x2="5.26" y2="15.29" />
              <line x1="9.80" y1="12.12" x2="2.01" y2="12.52" />
              <line x1="10.18" y1="10.77" x2="4.54" y2="6.97" />
              <line x1="10.80" y1="10.15" x2="6.28" y2="3.19" />
              <line x1="12.15" y1="9.81" x2="12.56" y2="4.02" />
              <line x1="13.00" y1="10.04" x2="16.31" y2="3.54" />
              <line x1="13.98" y1="11.04" x2="19.64" y2="8.27" />
            </svg>
          </span>
          <span>
            <span style={{ color: '#C2673F' }}>Claude</span>, by me
          </span>
        </div>
        <p
          style={{
            margin: '14px 0 0',
            textAlign: 'center',
            fontFamily: 'Silkscreen, monospace',
            fontSize: '11px',
            letterSpacing: '.08em',
            textTransform: 'uppercase',
            color: '#8C8880',
          }}
        >
          last updated · dec 10, 2026
        </p>
      </div>
    </footer>
  );
}
