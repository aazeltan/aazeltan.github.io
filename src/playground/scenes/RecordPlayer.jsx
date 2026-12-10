import { Fragment } from 'react';

export default function RecordPlayer({ v }) {
  const {
    album,
    armDown,
    armLabel,
    armRot,
    armToggle,
    armTrans,
    discOp,
    hasRec,
    noRec,
    rackNote,
    rackParts,
    rackSink,
    rackTip,
    recHasAudio,
    recStatus,
    uiRecords,
  } = v;
  return (
    <>
      {uiRecords && (
        <div
          className="rise real"
          style={{
            position: 'absolute',
            inset: '0',
            zIndex: '10',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '64px',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
            <div
              data-tt="1"
              style={{
                position: 'relative',
                width: '520px',
                height: '440px',
                borderRadius: '14px',
                background: 'linear-gradient(145deg, #4A3426, #23170F)',
                boxShadow: '0 34px 70px rgba(0,0,0,.55), inset 0 1px 0 rgba(255,255,255,.12)',
                touchAction: 'none',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: '22px',
                  top: '22px',
                  width: '396px',
                  height: '396px',
                  borderRadius: '50%',
                  background: '#17120E',
                  boxShadow: 'inset 0 2px 6px rgba(0,0,0,.6)',
                }}
              />
              {hasRec && (
                <div
                  data-vinyl="1"
                  style={{
                    position: 'absolute',
                    left: '30px',
                    top: '30px',
                    width: '380px',
                    height: '380px',
                    borderRadius: '50%',
                    boxShadow: '0 10px 24px rgba(0,0,0,.55)',
                    opacity: discOp,
                    transition: 'opacity .4s',
                  }}
                >
                  <img
                    loading="lazy"
                    decoding="async"
                    src="/media/5b6f473b75c8.webp"
                    alt=""
                    style={{ position: 'absolute', inset: '0', width: '100%', height: '100%', display: 'block' }}
                  />{' '}
                  <img
                    loading="lazy"
                    decoding="async"
                    src={album.img}
                    alt=""
                    style={{
                      position: 'absolute',
                      left: '121px',
                      top: '121px',
                      width: '138px',
                      height: '138px',
                      borderRadius: '50%',
                      objectFit: 'cover',
                      boxShadow: '0 0 0 2px rgba(0,0,0,.25)',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      left: '183px',
                      top: '183px',
                      width: '14px',
                      height: '14px',
                      borderRadius: '50%',
                      background: 'radial-gradient(circle at 40% 35%, #F4F4F4, #9A9A9A)',
                    }}
                  />
                </div>
              )}{' '}
              {noRec && (
                <>
                  <div
                    style={{
                      position: 'absolute',
                      left: '34px',
                      top: '34px',
                      width: '372px',
                      height: '372px',
                      borderRadius: '50%',
                      background: 'repeating-radial-gradient(circle, #1E1813 0 3px, #241D17 3px 6px)',
                      boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.04)',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      left: '213px',
                      top: '213px',
                      width: '14px',
                      height: '14px',
                      borderRadius: '50%',
                      background: 'radial-gradient(circle at 40% 35%, #F4F4F4, #9A9A9A)',
                    }}
                  />
                </>
              )}
              <div
                style={{
                  position: 'absolute',
                  left: '418px',
                  top: '38px',
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 38% 34%, #F6F6F6, #BDBDBD 70%, #9C9C9C)',
                  boxShadow: '0 6px 14px rgba(0,0,0,.45)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  left: '450px',
                  top: '70px',
                  width: '0',
                  height: '0',
                  transform: `rotate(${armRot}deg)`,
                  transition: armTrans,
                  zIndex: '3',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    left: '-12px',
                    top: '-64px',
                    width: '24px',
                    height: '46px',
                    borderRadius: '8px',
                    background: 'linear-gradient(90deg, #CFCFCF, #FFFFFF 45%, #E4E4E4)',
                    boxShadow: '0 4px 10px rgba(0,0,0,.35)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    left: '-4px',
                    top: '-84px',
                    width: '8px',
                    height: '24px',
                    borderRadius: '4px',
                    background: 'linear-gradient(90deg, #CFCFCF, #FFFFFF 45%, #E4E4E4)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    left: '-5px',
                    top: '-4px',
                    width: '10px',
                    height: '234px',
                    borderRadius: '5px',
                    background: 'linear-gradient(90deg, #CFCFCF, #FFFFFF 45%, #E4E4E4)',
                    boxShadow: '4px 6px 10px rgba(0,0,0,.35)',
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    left: '-5px',
                    top: '226px',
                    width: '10px',
                    height: '82px',
                    borderRadius: '5px',
                    transformOrigin: '5px 4px',
                    transform: 'rotate(28deg)',
                    background: 'linear-gradient(90deg, #CFCFCF, #FFFFFF 45%, #E4E4E4)',
                    boxShadow: '4px 6px 10px rgba(0,0,0,.35)',
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      left: '-9px',
                      top: '68px',
                      width: '28px',
                      height: '44px',
                      borderRadius: '45% 45% 40% 40% / 25% 25% 75% 75%',
                      background: 'linear-gradient(90deg, #CFCFCF, #FFFFFF 45%, #E4E4E4)',
                      boxShadow: '4px 8px 12px rgba(0,0,0,.4)',
                    }}
                  />
                </div>
                <div
                  onPointerDown={armDown}
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: '-28px',
                    top: '-90px',
                    width: '56px',
                    height: '400px',
                    cursor: 'grab',
                    touchAction: 'none',
                  }}
                />
              </div>
              {hasRec && (
                <button
                  onClick={armToggle}
                  aria-label={armLabel}
                  style={{
                    position: 'absolute',
                    right: '14px',
                    bottom: '14px',
                    minHeight: '36px',
                    padding: '0 14px',
                    border: '1px solid rgba(255,255,255,.35)',
                    borderRadius: '18px',
                    background: 'rgba(0,0,0,.25)',
                    color: '#F5F1EA',
                    font: '500 12px Inter, sans-serif',
                    cursor: 'pointer',
                  }}
                >
                  {armLabel}
                </button>
              )}{' '}
              {recHasAudio && <audio data-recaudio="1" src={album.audio} preload="auto" loop />}
            </div>
            {noRec && (
              <div style={{ color: '#F5F1EA' }}>
                <div style={{ fontSize: '12px', letterSpacing: '.08em', textTransform: 'uppercase', color: '#B9B3AA' }}>
                  Turntable is empty
                </div>
                <div style={{ fontFamily: 'Newsreader, serif', fontSize: '30px', marginTop: '6px' }}>
                  Pick a record from the stand
                </div>
              </div>
            )}{' '}
            {hasRec && (
              <div style={{ color: '#F5F1EA' }}>
                <div style={{ fontSize: '12px', letterSpacing: '.08em', textTransform: 'uppercase', color: '#B9B3AA' }}>
                  {recStatus}
                </div>
                <div style={{ fontFamily: 'Newsreader, serif', fontSize: '30px', marginTop: '6px' }}>{album.name}</div>
                <div style={{ fontSize: '15px', color: '#E3C27A', marginTop: '2px' }}>♪ {album.song}</div>
                <div style={{ display: 'flex', gap: '18px', alignItems: 'baseline', marginTop: '4px' }}>
                  <span style={{ fontSize: '15px', color: '#D7D1C8' }}>{album.sub}</span>
                  <a href={album.url} style={{ fontSize: '14px', color: '#F5F1EA', textDecoration: 'underline' }}>
                    Listen on Spotify ↗
                  </a>
                </div>
              </div>
            )}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
            <div
              style={{
                position: 'relative',
                width: '540px',
                height: '430px',
                transform: `translateY(${rackSink}px)`,
                transition: 'transform .5s cubic-bezier(.3,.7,.3,1)',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: '40px',
                  top: '330px',
                  width: '470px',
                  height: '80px',
                  borderRadius: '50%',
                  background: 'radial-gradient(closest-side, rgba(0,0,0,.45), rgba(0,0,0,.15) 60%, transparent)',
                  transform: 'rotate(-12deg)',
                }}
              />
              {rackParts.map((a, aIndex) => (
                <Fragment key={aIndex}>
                  {a.tube && (
                    <img
                      loading="lazy"
                      decoding="async"
                      src={a.src}
                      alt=""
                      width="540"
                      height="430"
                      style={{
                        position: 'absolute',
                        left: '0',
                        top: '0',
                        zIndex: a.z,
                        pointerEvents: 'none',
                        overflow: 'visible',
                      }}
                    />
                  )}{' '}
                  {a.rec && (
                    <button
                      onClick={a.pick}
                      onMouseEnter={a.enter}
                      onMouseLeave={a.leave}
                      aria-label={a.label}
                      className="wsl"
                      style={{
                        position: 'absolute',
                        left: '0',
                        top: '0',
                        width: '100px',
                        height: '100px',
                        padding: '0',
                        border: 'none',
                        borderRadius: '1px',
                        overflow: 'hidden',
                        cursor: 'pointer',
                        background: '#222',
                        zIndex: a.z,
                        transformOrigin: '0 0',
                        transform: a.tf,
                        opacity: a.op,
                        pointerEvents: a.pe,
                        transition:
                          'transform .55s cubic-bezier(.3,.7,.3,1), opacity .45s, translate .25s, filter .25s',
                      }}
                    >
                      <img
                        loading="lazy"
                        decoding="async"
                        src={a.img}
                        alt=""
                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                      />
                      <div
                        style={{
                          position: 'absolute',
                          inset: '0',
                          background:
                            'linear-gradient(115deg, rgba(255,255,255,.16), rgba(255,255,255,0) 35%, rgba(0,0,0,0) 70%, rgba(0,0,0,.28))',
                          boxShadow: 'inset 0 0 0 1px rgba(0,0,0,.25)',
                        }}
                      />
                    </button>
                  )}
                </Fragment>
              ))}{' '}
              {rackTip.on && (
                <div
                  style={{
                    position: 'absolute',
                    left: `${rackTip.x}px`,
                    top: `${rackTip.y}px`,
                    transform: 'translate(-50%, -100%)',
                    zIndex: '3000',
                    pointerEvents: 'none',
                    padding: '7px 12px',
                    borderRadius: '8px',
                    background: 'rgba(20,16,12,.88)',
                    boxShadow: '0 6px 16px rgba(0,0,0,.4)',
                    whiteSpace: 'nowrap',
                    textAlign: 'center',
                    color: '#F5F1EA',
                  }}
                >
                  <div style={{ fontFamily: 'Newsreader, serif', fontSize: '16px', lineHeight: '1.2' }}>
                    {rackTip.name}
                  </div>
                  <div
                    style={{
                      font: '500 11px Inter, sans-serif',
                      letterSpacing: '.04em',
                      color: '#C9C2B8',
                      marginTop: '2px',
                    }}
                  >
                    {rackTip.artist}
                  </div>
                </div>
              )}
            </div>
            <div style={{ fontFamily: 'Newsreader, serif', fontStyle: 'italic', fontSize: '15px', color: '#D7D1C8' }}>
              {rackNote}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
