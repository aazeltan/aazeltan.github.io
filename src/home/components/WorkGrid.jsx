export default function WorkGrid({ v }) {
  const { work } = v;
  return (
    <section
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
        gap: '68px 20px',
        paddingBottom: '120px',
      }}
    >
      {work.map((w, wIndex) => (
        <div
          key={wIndex}
          className={w.hasCs ? 'tile cs' : 'tile'}
          role={w.hasCs ? 'button' : undefined}
          tabIndex={w.hasCs ? '0' : undefined}
          onClick={w.open}
          data-hint={w.cs || undefined}
          style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '16px' }}
        >
          <div
            className="card"
            style={{
              position: 'relative',
              zIndex: '2',
              aspectRatio: '16 / 10',
              borderRadius: '18px',
              background: w.hasCs ? '#FBF8F3' : w.tint,
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: 'inset 0 0 0 1px rgba(60,45,20,.06), 0 1px 2px rgba(60,45,20,.04)',
            }}
          >
            {w.hasCs && (
              <div className="back" aria-hidden="true">
                <span className="script back-k">case study</span>
                <span className="back-t">{w.teaser}</span>
              </div>
            )}
            <div
              className="face"
              style={{
                position: 'absolute',
                inset: '0',
                borderRadius: '18px',
                overflow: 'hidden',
                background: w.tint,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {w.hasImg && (
                <img
                  loading="lazy"
                  decoding="async"
                  src={w.img}
                  alt=""
                  style={{ position: 'absolute', inset: '0', width: '100%', height: '100%', objectFit: 'cover' }}
                />
              )}{' '}
              {w.hasVid && (
                <video
                  src={w.vid}
                  poster={w.poster}
                  muted
                  autoPlay
                  loop
                  playsInline
                  preload="auto"
                  aria-hidden="true"
                  style={{
                    pointerEvents: 'none',
                    position: 'absolute',
                    inset: '0',
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
              )}{' '}
              {w.noImg && (
                <img
                  loading="lazy"
                  decoding="async"
                  src={w.logo}
                  alt={w.company}
                  style={{ width: '26%', height: 'auto', opacity: '.9' }}
                />
              )}{' '}
              <span
                className="pill"
                style={{
                  position: 'absolute',
                  left: '14px',
                  bottom: '14px',
                  display: 'inline-flex',
                  gap: '6px',
                  alignItems: 'center',
                  padding: '5px 11px',
                  borderRadius: '999px',
                  background: 'rgba(255,255,255,.82)',
                  backdropFilter: 'blur(8px)',
                  fontFamily: 'Figtree, Inter, sans-serif',
                  fontSize: '13px',
                  color: '#121316',
                }}
              >
                <b style={{ fontWeight: '500' }}>{w.company}</b>
                <span style={{ color: '#686A71' }}>· {w.year}</span>
              </span>
            </div>
          </div>
          <div className="below" aria-hidden="true">
            <span className="bt">{w.title}</span>
            <span className="br">{w.role}</span>
          </div>
          <span
            style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', clip: 'rect(0 0 0 0)' }}
          >
            {w.title}, {w.role}
          </span>
        </div>
      ))}
    </section>
  );
}
