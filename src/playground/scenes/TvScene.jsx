// The room is a composite of two photos, credited in the scene and in the README. The TV drawn here covers the one in the photo.
export default function TvScene({ v }) {
  const { chNext, chPrev, show, snd, sndLabel, sndOff, toggleSnd, tvAll, uiTv } = v;
  return (
    <>
      {uiTv && (
        <div
          className="rise real"
          style={{ position: 'absolute', inset: '0', zIndex: '10', overflow: 'hidden', background: '#A88A55' }}
        >
          <img
            src="/media/tv-room.webp"
            alt=""
            style={{ position: 'absolute', left: '0', top: '0', width: '1280px', height: '760px' }}
          />
          <div
            style={{
              position: 'absolute',
              left: '329px',
              top: '29px',
              width: '900px',
              height: '486px',
              boxSizing: 'border-box',
              padding: '7px 7px 11px',
              borderRadius: '4px',
              background: 'linear-gradient(100deg, #D9D4CB, #F1EDE6 45%, #CFC8BD)',
              boxShadow:
                '-10px 16px 34px rgba(48,30,8,.42), 0 2px 5px rgba(48,30,8,.4), inset 0 0 0 1px rgba(90,75,55,.35)',
              transform: 'scale(.9)',
              transformOrigin: '0 0',
            }}
          >
            <div
              style={{
                position: 'relative',
                width: '100%',
                height: '100%',
                borderRadius: '1px',
                overflow: 'hidden',
                boxShadow: '0 0 0 2px #0B0B0C',
                background: '#111014',
                color: '#FFFFFF',
                fontFamily: 'Inter, sans-serif',
              }}
            >
              {show.hasClip && (
                <button
                  onClick={toggleSnd}
                  aria-label={sndLabel}
                  title={sndLabel}
                  style={{
                    position: 'absolute',
                    right: '12px',
                    top: '10px',
                    zIndex: '3',
                    width: '28px',
                    height: '28px',
                    padding: '0',
                    display: 'grid',
                    placeItems: 'center',
                    border: '1px solid rgba(255,255,255,.35)',
                    borderRadius: '50%',
                    background: 'rgba(0,0,0,.25)',
                    color: 'rgba(255,255,255,.8)',
                    cursor: 'pointer',
                  }}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" />
                    {snd && <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" />}
                    {sndOff && <path d="M17 9l5 6M22 9l-5 6" />}
                  </svg>
                </button>
              )}
              <div
                style={{
                  position: 'absolute',
                  right: '0',
                  top: '0',
                  width: '600px',
                  height: '280px',
                  overflow: 'hidden',
                  WebkitMaskImage:
                    'linear-gradient(90deg, transparent 0%, #000 24%), linear-gradient(0deg, transparent 0%, #000 28%)',
                  WebkitMaskComposite: 'source-in',
                  maskImage:
                    'linear-gradient(90deg, transparent 0%, #000 24%), linear-gradient(0deg, transparent 0%, #000 28%)',
                  maskComposite: 'intersect',
                }}
              >
                <img
                  loading="lazy"
                  decoding="async"
                  className="kb"
                  src={show.img}
                  alt=""
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center 25%',
                    filter: 'saturate(1.1) brightness(.85)',
                    transformOrigin: '60% 40%',
                  }}
                />{' '}
                {show.hasClip && (
                  <video
                    data-tvclip="1"
                    src={show.clip}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    style={{ position: 'absolute', inset: '0', width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                )}
              </div>
              <div
                style={{
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '18px',
                  padding: '12px 22px',
                  fontSize: '12px',
                  color: 'rgba(255,255,255,.75)',
                }}
              >
                <div
                  style={{
                    fontFamily: 'Newsreader, serif',
                    fontSize: '19px',
                    fontWeight: '600',
                    letterSpacing: '.02em',
                    color: '#E0A030',
                  }}
                >
                  aazel·tv
                </div>
                <span style={{ color: '#FFFFFF' }}>Home</span>
                <span>My list</span>
              </div>
              <div
                style={{
                  position: 'relative',
                  padding: '8px 22px 0',
                  width: '380px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  textShadow: '0 1px 10px rgba(0,0,0,.65)',
                }}
              >
                <div style={{ fontSize: '11px', letterSpacing: '.12em', textTransform: 'uppercase', color: '#E0A030' }}>
                  {show.kind}
                </div>
                <div style={{ fontFamily: 'Newsreader, serif', fontSize: '32px', lineHeight: '1.05' }}>{show.name}</div>
                <div style={{ fontSize: '12px', color: 'rgba(255,255,255,.7)' }}>{show.sub}</div>
                <p style={{ margin: '0', fontSize: '13px', lineHeight: '1.5', color: 'rgba(255,255,255,.9)' }}>
                  {show.note}
                </p>
                <div style={{ display: 'flex', gap: '8px', marginTop: '2px' }}>
                  <a
                    href={show.trailer}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      minHeight: '34px',
                      padding: '0 16px',
                      borderRadius: '4px',
                      background: '#FFFFFF',
                      color: '#111',
                      fontSize: '13px',
                      fontWeight: '600',
                      textDecoration: 'none',
                      textShadow: 'none',
                    }}
                  >
                    ▶ Watch trailer
                  </a>{' '}
                  <a
                    href={show.url}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      minHeight: '34px',
                      padding: '0 16px',
                      borderRadius: '4px',
                      background: 'rgba(255,255,255,.18)',
                      color: '#FFFFFF',
                      fontSize: '13px',
                      textDecoration: 'none',
                    }}
                  >
                    More info ↗
                  </a>
                </div>
              </div>
              <div
                style={{
                  position: 'absolute',
                  left: '22px',
                  right: '22px',
                  bottom: '14px',
                  display: 'flex',
                  gap: '32px',
                }}
              >
                <div>
                  <div style={{ fontSize: '13px', fontWeight: '600', margin: '0 0 7px' }}>My favourites</div>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    {tvAll.map((t, tIndex) => (
                      <button
                        key={tIndex}
                        className="tvcard"
                        onClick={t.pick}
                        aria-label={t.name}
                        style={{
                          position: 'relative',
                          width: '96px',
                          height: '144px',
                          flex: 'none',
                          padding: '0',
                          border: 'none',
                          borderRadius: '4px',
                          overflow: 'hidden',
                          cursor: 'pointer',
                          background: '#222',
                          outline: t.ring,
                          outlineOffset: '2px',
                        }}
                      >
                        <img
                          loading="lazy"
                          decoding="async"
                          src={t.img}
                          alt=""
                          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                        />{' '}
                        {t.watching && (
                          <div
                            style={{
                              position: 'absolute',
                              left: '6px',
                              right: '6px',
                              bottom: '6px',
                              height: '4px',
                              borderRadius: '2px',
                              background: 'rgba(255,255,255,.35)',
                            }}
                          >
                            <div style={{ width: '62%', height: '100%', borderRadius: '2px', background: '#E0A030' }} />
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div
                style={{
                  position: 'absolute',
                  inset: '0',
                  pointerEvents: 'none',
                  background:
                    'linear-gradient(118deg, rgba(255,255,255,.10), rgba(255,255,255,.02) 28%, transparent 40%), radial-gradient(ellipse 80% 80% at 50% 50%, transparent 70%, rgba(0,0,0,.35)), repeating-linear-gradient(0deg, rgba(255,255,255,.018) 0 1px, transparent 1px 3px)',
                }}
              />
            </div>
          </div>
          <img
            src="/media/tv-candles.webp"
            alt=""
            style={{
              position: 'absolute',
              left: '1000px',
              top: '400px',
              width: '195px',
              height: '90px',
              pointerEvents: 'none',
            }}
          />
          <button
            className="rmkey"
            onClick={chPrev}
            aria-label="Previous title"
            title="Previous title"
            style={{ left: '933px', top: '656px' }}
          />
          <button
            className="rmkey"
            onClick={chNext}
            aria-label="Next title"
            title="Next title"
            style={{ left: '1020px', top: '674px' }}
          />
          <div className="photocredit">
            Photos, edited: <a href="https://www.flickr.com/photos/92262587@N07/8386620316">Ksenia Osinceva</a>,{' '}
            <a href="https://www.flickr.com/photos/linsinchen/15958374563">Sinchen.Lin</a> (
            <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>)
          </div>
        </div>
      )}
    </>
  );
}
