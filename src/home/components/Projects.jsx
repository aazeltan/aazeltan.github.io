export default function Projects({ v }) {
  const { side } = v;
  return (
    <section className="plist" style={{ paddingBottom: '90px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {side.map((s, sIndex) => (
        <div
          key={sIndex}
          className={`prow ${s.cls}`}
          role={s.role}
          tabIndex={s.tab}
          onClick={s.open}
          style={{
            display: 'grid',
            gridTemplateColumns: '400px minmax(0, 1fr)',
            gap: '44px',
            alignItems: 'center',
            padding: '18px',
            margin: '0 -18px',
            borderRadius: '22px',
          }}
        >
          <div
            className="pthumb"
            style={{
              position: 'relative',
              aspectRatio: '16 / 9',
              borderRadius: '14px',
              overflow: 'hidden',
              background: s.tint,
              boxShadow: 'inset 0 0 0 1px rgba(60,45,20,.06), 0 1px 2px rgba(60,45,20,.05)',
            }}
          >
            {s.noImg && (
              <span
                className="serif"
                style={{
                  position: 'absolute',
                  left: '22px',
                  bottom: '16px',
                  right: '22px',
                  fontSize: '26px',
                  lineHeight: '1.1',
                  letterSpacing: '-0.01em',
                  color: s.ink,
                  fontStyle: 'italic',
                }}
              >
                {s.name}
              </span>
            )}{' '}
            {s.hasImg && (
              <img
                loading="lazy"
                decoding="async"
                src={s.img}
                alt=""
                style={{ position: 'absolute', inset: '0', width: '100%', height: '100%', objectFit: 'cover' }}
              />
            )}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', minWidth: '0', paddingRight: '12px' }}>
            {s.pinned && (
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontFamily: 'Figtree, Inter, sans-serif',
                  fontSize: '11px',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: '#8A4630',
                }}
              >
                <svg width="11" height="11" viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
                  <path d="M10.5 1.5l4 4-2 1-2.5 2.5.5 3-1.5 1.5-3-3L2 14.5 1.5 14l4-4-3-3L4 5.5l3 .5L9.5 3.5z" />
                </svg>
                Pinned
              </span>
            )}
            <span
              className="serif"
              style={{ fontSize: '32px', lineHeight: '1.12', letterSpacing: '-0.02em', color: '#1C1C21' }}
            >
              {s.name}
            </span>{' '}
            <span
              style={{
                fontFamily: 'Figtree, Inter, sans-serif',
                fontSize: '16px',
                lineHeight: '1.5',
                color: '#686A71',
                maxWidth: '460px',
              }}
            >
              {s.desc}
            </span>{' '}
            {s.hasTags && (
              <span style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '2px', maxWidth: '480px' }}>
                {s.tags.map((g) => (
                  <span key={g.t} className="tool-chip">
                    {g.t}
                  </span>
                ))}
              </span>
            )}{' '}
            {s.hasCs && (
              <span
                className="cslink"
                style={{
                  marginTop: '8px',
                  fontFamily: 'Figtree, Inter, sans-serif',
                  fontSize: '14px',
                }}
              >
                Read the case study <span className="arr">→</span>
              </span>
            )}{' '}
          </div>
        </div>
      ))}
    </section>
  );
}
