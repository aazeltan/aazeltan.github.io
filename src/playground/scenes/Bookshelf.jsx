import { Fragment } from 'react';

export default function Bookshelf({ v }) {
  const { bookClose, fly, shelfBot, shelfMid, shelfNote, shelfTop, uiBooks } = v;
  return (
    <>
      {uiBooks && (
        <div
          data-books="1"
          className="rise real"
          style={{
            position: 'absolute',
            inset: '0',
            zIndex: '10',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '14px',
          }}
        >
          <div
            style={{
              position: 'relative',
              width: '640px',
              boxSizing: 'border-box',
              padding: '22px 22px 0',
              borderRadius: '6px 6px 3px 3px',
              background: 'linear-gradient(90deg, #6E4728, #8A5A36 8%, #7C5030 50%, #8A5A36 92%, #6E4728)',
              boxShadow: '0 40px 80px rgba(0,0,0,.55)',
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: '5px',
                transform: 'translateX(-50%)',
                zIndex: '2',
                padding: '2px 10px 1px',
                borderRadius: '2px',
                background: 'linear-gradient(180deg, #D9B877, #A8823F)',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,.35), 0 1px 2px rgba(0,0,0,.45)',
                font: '500 7.5px/1.3 Inter, sans-serif',
                letterSpacing: '.22em',
                textTransform: 'uppercase',
                color: '#4A3416',
                whiteSpace: 'nowrap',
                pointerEvents: 'none',
              }}
            >
              favourite reads
            </div>
            <div
              style={{
                position: 'absolute',
                left: '22px',
                right: '22px',
                top: '22px',
                bottom: '22px',
                background: 'linear-gradient(180deg, #2A1A10, #3A2517 40%, #2E1D12)',
                boxShadow: 'inset 0 0 40px rgba(0,0,0,.6)',
              }}
            />
            <div
              style={{
                position: 'relative',
                height: '176px',
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'center',
                gap: '2px',
                padding: '0 16px',
                boxSizing: 'border-box',
              }}
            >
              {shelfTop.map((d, dIndex) => (
                <Fragment key={dIndex}>
                  {d.dummy && (
                    <div
                      style={{
                        position: 'relative',
                        flex: 'none',
                        width: `${d.w}px`,
                        height: `${d.h}px`,
                        background: d.bg,
                        borderRadius: '2px 2px 1px 1px',
                        boxShadow:
                          'inset 2px 0 0 rgba(255,255,255,.10), inset -3px 0 0 rgba(0,0,0,.22), 0 2px 3px rgba(0,0,0,.3)',
                      }}
                    >
                      <div
                        style={{
                          position: 'absolute',
                          left: '0',
                          right: '0',
                          top: `${d.b1}px`,
                          height: `${d.bh}px`,
                          background: d.band,
                        }}
                      />
                      <div
                        style={{
                          position: 'absolute',
                          left: '0',
                          right: '0',
                          bottom: `${d.b2}px`,
                          height: `${d.bh}px`,
                          background: d.band,
                        }}
                      />
                    </div>
                  )}{' '}
                  {d.flat && (
                    <div
                      style={{
                        flex: 'none',
                        margin: `0 ${d.mr}px 0 ${d.ml}px`,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '1px',
                      }}
                    >
                      <div
                        style={{
                          width: '118px',
                          height: '20px',
                          background: '#C9A04A',
                          borderRadius: '1px',
                          boxShadow: 'inset 0 2px 0 rgba(255,255,255,.12), inset 0 -3px 0 rgba(0,0,0,.2)',
                        }}
                      />
                      <div
                        style={{
                          width: '132px',
                          height: '24px',
                          background: '#3F6B6B',
                          borderRadius: '1px',
                          boxShadow: 'inset 0 2px 0 rgba(255,255,255,.12), inset 0 -3px 0 rgba(0,0,0,.2)',
                        }}
                      />
                      <div
                        style={{
                          width: '126px',
                          height: '22px',
                          background: '#6B4A33',
                          borderRadius: '1px',
                          boxShadow: 'inset 0 2px 0 rgba(255,255,255,.12), inset 0 -3px 0 rgba(0,0,0,.2)',
                        }}
                      />
                    </div>
                  )}{' '}
                  {d.pic && (
                    <img
                      loading="lazy"
                      decoding="async"
                      src={d.src}
                      alt=""
                      style={{
                        flex: 'none',
                        display: 'block',
                        margin: `0 ${d.mr}px 0 ${d.ml}px`,
                        width: `${d.w}px`,
                        height: `${d.h}px`,
                        imageRendering: d.ir,
                        filter: 'drop-shadow(0 3px 3px rgba(0,0,0,.4))',
                      }}
                    />
                  )}{' '}
                  {d.bookend && (
                    <div
                      style={{
                        flex: 'none',
                        margin: `0 ${d.mr}px 0 ${d.ml}px`,
                        position: 'relative',
                        width: '34px',
                        height: '96px',
                      }}
                    >
                      <div
                        style={{
                          position: 'absolute',
                          left: '0',
                          bottom: '0',
                          width: '14px',
                          height: '96px',
                          borderRadius: '7px 7px 0 0',
                          background: 'linear-gradient(90deg, #8E6A24, #E2C068 45%, #A57E2E)',
                        }}
                      />
                      <div
                        style={{
                          position: 'absolute',
                          left: '0',
                          bottom: '0',
                          width: '34px',
                          height: '8px',
                          borderRadius: '0 3px 3px 0',
                          background: 'linear-gradient(#D9B25A, #8E6A24)',
                        }}
                      />
                    </div>
                  )}{' '}
                  {d.real && (
                    <button
                      onClick={d.pick}
                      aria-label={d.label}
                      className="bkspine"
                      style={{
                        position: 'relative',
                        flex: 'none',
                        width: `${d.w}px`,
                        height: `${d.h}px`,
                        padding: '7px 0',
                        border: 'none',
                        borderRadius: '2px 2px 1px 1px',
                        background: d.bg,
                        color: d.fg,
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '6px',
                        overflow: 'hidden',
                        boxSizing: 'border-box',
                        zIndex: d.z,
                        transform: d.tf,
                        opacity: d.op,
                        boxShadow: `inset 3px 0 0 rgba(255,255,255,.12), inset -4px 0 0 rgba(0,0,0,.25), ${d.shadow}`,
                        transition: 'transform .45s cubic-bezier(.3,.7,.3,1), translate .25s, box-shadow .25s',
                      }}
                    >
                      {d.txt && (
                        <>
                          <span
                            style={{
                              writingMode: 'vertical-rl',
                              fontFamily: 'Newsreader, serif',
                              fontSize: `${d.fs}px`,
                              lineHeight: '1',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {d.name}
                          </span>{' '}
                          <span
                            style={{
                              writingMode: 'vertical-rl',
                              font: '600 8px Inter, sans-serif',
                              letterSpacing: '.06em',
                              textTransform: 'uppercase',
                              opacity: '.8',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {d.author}
                          </span>
                        </>
                      )}
                    </button>
                  )}
                </Fragment>
              ))}
            </div>
            <div
              style={{
                height: '16px',
                margin: '0 -22px',
                background: 'linear-gradient(#9A6A44, #6E4728)',
                boxShadow: '0 6px 10px rgba(0,0,0,.35), inset 0 1px 0 rgba(255,255,255,.15)',
                position: 'relative',
                zIndex: '1',
              }}
            />
            <div
              style={{
                position: 'relative',
                height: '214px',
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'center',
                gap: '2px',
                padding: '0 16px',
                boxSizing: 'border-box',
              }}
            >
              {shelfMid.map((d, dIndex) => (
                <Fragment key={dIndex}>
                  {d.dummy && (
                    <div
                      style={{
                        position: 'relative',
                        flex: 'none',
                        width: `${d.w}px`,
                        height: `${d.h}px`,
                        background: d.bg,
                        borderRadius: '2px 2px 1px 1px',
                        boxShadow:
                          'inset 2px 0 0 rgba(255,255,255,.10), inset -3px 0 0 rgba(0,0,0,.22), 0 2px 3px rgba(0,0,0,.3)',
                      }}
                    >
                      <div
                        style={{
                          position: 'absolute',
                          left: '0',
                          right: '0',
                          top: `${d.b1}px`,
                          height: `${d.bh}px`,
                          background: d.band,
                        }}
                      />
                      <div
                        style={{
                          position: 'absolute',
                          left: '0',
                          right: '0',
                          bottom: `${d.b2}px`,
                          height: `${d.bh}px`,
                          background: d.band,
                        }}
                      />
                    </div>
                  )}{' '}
                  {d.flat && (
                    <div
                      style={{
                        flex: 'none',
                        margin: `0 ${d.mr}px 0 ${d.ml}px`,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '1px',
                      }}
                    >
                      <div
                        style={{
                          width: '118px',
                          height: '20px',
                          background: '#C9A04A',
                          borderRadius: '1px',
                          boxShadow: 'inset 0 2px 0 rgba(255,255,255,.12), inset 0 -3px 0 rgba(0,0,0,.2)',
                        }}
                      />
                      <div
                        style={{
                          width: '132px',
                          height: '24px',
                          background: '#3F6B6B',
                          borderRadius: '1px',
                          boxShadow: 'inset 0 2px 0 rgba(255,255,255,.12), inset 0 -3px 0 rgba(0,0,0,.2)',
                        }}
                      />
                      <div
                        style={{
                          width: '126px',
                          height: '22px',
                          background: '#6B4A33',
                          borderRadius: '1px',
                          boxShadow: 'inset 0 2px 0 rgba(255,255,255,.12), inset 0 -3px 0 rgba(0,0,0,.2)',
                        }}
                      />
                    </div>
                  )}{' '}
                  {d.pic && (
                    <img
                      loading="lazy"
                      decoding="async"
                      src={d.src}
                      alt=""
                      style={{
                        flex: 'none',
                        display: 'block',
                        margin: `0 ${d.mr}px 0 ${d.ml}px`,
                        width: `${d.w}px`,
                        height: `${d.h}px`,
                        imageRendering: d.ir,
                        filter: 'drop-shadow(0 3px 3px rgba(0,0,0,.4))',
                      }}
                    />
                  )}{' '}
                  {d.bookend && (
                    <div
                      style={{
                        flex: 'none',
                        margin: `0 ${d.mr}px 0 ${d.ml}px`,
                        position: 'relative',
                        width: '34px',
                        height: '96px',
                      }}
                    >
                      <div
                        style={{
                          position: 'absolute',
                          left: '0',
                          bottom: '0',
                          width: '14px',
                          height: '96px',
                          borderRadius: '7px 7px 0 0',
                          background: 'linear-gradient(90deg, #8E6A24, #E2C068 45%, #A57E2E)',
                        }}
                      />
                      <div
                        style={{
                          position: 'absolute',
                          left: '0',
                          bottom: '0',
                          width: '34px',
                          height: '8px',
                          borderRadius: '0 3px 3px 0',
                          background: 'linear-gradient(#D9B25A, #8E6A24)',
                        }}
                      />
                    </div>
                  )}{' '}
                  {d.real && (
                    <button
                      onClick={d.pick}
                      aria-label={d.label}
                      className="bkspine"
                      style={{
                        position: 'relative',
                        flex: 'none',
                        width: `${d.w}px`,
                        height: `${d.h}px`,
                        padding: '7px 0',
                        border: 'none',
                        borderRadius: '2px 2px 1px 1px',
                        background: d.bg,
                        color: d.fg,
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '6px',
                        overflow: 'hidden',
                        boxSizing: 'border-box',
                        zIndex: d.z,
                        transform: d.tf,
                        opacity: d.op,
                        boxShadow: `inset 3px 0 0 rgba(255,255,255,.12), inset -4px 0 0 rgba(0,0,0,.25), ${d.shadow}`,
                        transition: 'transform .45s cubic-bezier(.3,.7,.3,1), translate .25s, box-shadow .25s',
                      }}
                    >
                      {d.txt && (
                        <>
                          <span
                            style={{
                              writingMode: 'vertical-rl',
                              fontFamily: 'Newsreader, serif',
                              fontSize: `${d.fs}px`,
                              lineHeight: '1',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {d.name}
                          </span>{' '}
                          <span
                            style={{
                              writingMode: 'vertical-rl',
                              font: '600 8px Inter, sans-serif',
                              letterSpacing: '.06em',
                              textTransform: 'uppercase',
                              opacity: '.8',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {d.author}
                          </span>
                        </>
                      )}
                    </button>
                  )}
                </Fragment>
              ))}
            </div>
            <div
              style={{
                height: '16px',
                margin: '0 -22px',
                background: 'linear-gradient(#9A6A44, #6E4728)',
                boxShadow: '0 6px 10px rgba(0,0,0,.35), inset 0 1px 0 rgba(255,255,255,.15)',
                position: 'relative',
                zIndex: '1',
              }}
            />
            <div
              style={{
                position: 'relative',
                height: '176px',
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'center',
                gap: '2px',
                padding: '0 16px',
                boxSizing: 'border-box',
              }}
            >
              {shelfBot.map((d, dIndex) => (
                <Fragment key={dIndex}>
                  {d.dummy && (
                    <div
                      style={{
                        position: 'relative',
                        flex: 'none',
                        width: `${d.w}px`,
                        height: `${d.h}px`,
                        background: d.bg,
                        borderRadius: '2px 2px 1px 1px',
                        boxShadow:
                          'inset 2px 0 0 rgba(255,255,255,.10), inset -3px 0 0 rgba(0,0,0,.22), 0 2px 3px rgba(0,0,0,.3)',
                      }}
                    >
                      <div
                        style={{
                          position: 'absolute',
                          left: '0',
                          right: '0',
                          top: `${d.b1}px`,
                          height: `${d.bh}px`,
                          background: d.band,
                        }}
                      />
                      <div
                        style={{
                          position: 'absolute',
                          left: '0',
                          right: '0',
                          bottom: `${d.b2}px`,
                          height: `${d.bh}px`,
                          background: d.band,
                        }}
                      />
                    </div>
                  )}{' '}
                  {d.flat && (
                    <div
                      style={{
                        flex: 'none',
                        margin: `0 ${d.mr}px 0 ${d.ml}px`,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '1px',
                      }}
                    >
                      <div
                        style={{
                          width: '118px',
                          height: '20px',
                          background: '#C9A04A',
                          borderRadius: '1px',
                          boxShadow: 'inset 0 2px 0 rgba(255,255,255,.12), inset 0 -3px 0 rgba(0,0,0,.2)',
                        }}
                      />
                      <div
                        style={{
                          width: '132px',
                          height: '24px',
                          background: '#3F6B6B',
                          borderRadius: '1px',
                          boxShadow: 'inset 0 2px 0 rgba(255,255,255,.12), inset 0 -3px 0 rgba(0,0,0,.2)',
                        }}
                      />
                      <div
                        style={{
                          width: '126px',
                          height: '22px',
                          background: '#6B4A33',
                          borderRadius: '1px',
                          boxShadow: 'inset 0 2px 0 rgba(255,255,255,.12), inset 0 -3px 0 rgba(0,0,0,.2)',
                        }}
                      />
                    </div>
                  )}{' '}
                  {d.pic && (
                    <img
                      loading="lazy"
                      decoding="async"
                      src={d.src}
                      alt=""
                      style={{
                        flex: 'none',
                        display: 'block',
                        margin: `0 ${d.mr}px 0 ${d.ml}px`,
                        width: `${d.w}px`,
                        height: `${d.h}px`,
                        imageRendering: d.ir,
                        filter: 'drop-shadow(0 3px 3px rgba(0,0,0,.4))',
                      }}
                    />
                  )}{' '}
                  {d.bookend && (
                    <div
                      style={{
                        flex: 'none',
                        margin: `0 ${d.mr}px 0 ${d.ml}px`,
                        position: 'relative',
                        width: '34px',
                        height: '96px',
                      }}
                    >
                      <div
                        style={{
                          position: 'absolute',
                          left: '0',
                          bottom: '0',
                          width: '14px',
                          height: '96px',
                          borderRadius: '7px 7px 0 0',
                          background: 'linear-gradient(90deg, #8E6A24, #E2C068 45%, #A57E2E)',
                        }}
                      />
                      <div
                        style={{
                          position: 'absolute',
                          left: '0',
                          bottom: '0',
                          width: '34px',
                          height: '8px',
                          borderRadius: '0 3px 3px 0',
                          background: 'linear-gradient(#D9B25A, #8E6A24)',
                        }}
                      />
                    </div>
                  )}{' '}
                  {d.real && (
                    <button
                      onClick={d.pick}
                      aria-label={d.label}
                      className="bkspine"
                      style={{
                        position: 'relative',
                        flex: 'none',
                        width: `${d.w}px`,
                        height: `${d.h}px`,
                        padding: '7px 0',
                        border: 'none',
                        borderRadius: '2px 2px 1px 1px',
                        background: d.bg,
                        color: d.fg,
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '6px',
                        overflow: 'hidden',
                        boxSizing: 'border-box',
                        zIndex: d.z,
                        transform: d.tf,
                        opacity: d.op,
                        boxShadow: `inset 3px 0 0 rgba(255,255,255,.12), inset -4px 0 0 rgba(0,0,0,.25), ${d.shadow}`,
                        transition: 'transform .45s cubic-bezier(.3,.7,.3,1), translate .25s, box-shadow .25s',
                      }}
                    >
                      {d.txt && (
                        <>
                          <span
                            style={{
                              writingMode: 'vertical-rl',
                              fontFamily: 'Newsreader, serif',
                              fontSize: `${d.fs}px`,
                              lineHeight: '1',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {d.name}
                          </span>{' '}
                          <span
                            style={{
                              writingMode: 'vertical-rl',
                              font: '600 8px Inter, sans-serif',
                              letterSpacing: '.06em',
                              textTransform: 'uppercase',
                              opacity: '.8',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {d.author}
                          </span>
                        </>
                      )}
                    </button>
                  )}
                </Fragment>
              ))}
            </div>
            <div
              style={{
                height: '22px',
                margin: '0 -22px',
                background: 'linear-gradient(#9A6A44, #6E4728)',
                boxShadow: '0 6px 10px rgba(0,0,0,.35), inset 0 1px 0 rgba(255,255,255,.15)',
                position: 'relative',
                zIndex: '1',
              }}
            />
          </div>
          <div style={{ fontFamily: 'Newsreader, serif', fontStyle: 'italic', fontSize: '15px', color: '#D7D1C8' }}>
            {shelfNote}
          </div>
          {fly.on && (
            <div
              onClick={bookClose}
              style={{ position: 'absolute', inset: '0', zIndex: '30', perspective: '1800px', cursor: 'pointer' }}
            >
              <div
                style={{
                  position: 'absolute',
                  inset: '0',
                  background: 'rgba(14,9,5,.35)',
                  opacity: fly.dim,
                  transition: 'opacity .5s',
                  pointerEvents: 'none',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  left: '0',
                  top: '0',
                  width: `${fly.w}px`,
                  height: `${fly.h}px`,
                  transformStyle: 'preserve-3d',
                  transform: fly.tf,
                  transition: `transform ${fly.dur}s cubic-bezier(.35,.7,.3,1)`,
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    left: '0',
                    top: '0',
                    width: `${fly.w}px`,
                    height: `${fly.h}px`,
                    background: fly.bg,
                    color: fly.fg,
                    borderRadius: '2px',
                    backfaceVisibility: 'hidden',
                    boxShadow: 'inset 3px 0 0 rgba(255,255,255,.12), inset -4px 0 0 rgba(0,0,0,.25)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '7px 0',
                    boxSizing: 'border-box',
                    gap: '6px',
                    overflow: 'hidden',
                  }}
                >
                  {fly.txt && (
                    <>
                      <span
                        style={{
                          writingMode: 'vertical-rl',
                          fontFamily: 'Newsreader, serif',
                          fontSize: `${fly.fs}px`,
                          lineHeight: '1',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {fly.name}
                      </span>{' '}
                      <span
                        style={{
                          writingMode: 'vertical-rl',
                          font: '600 8px Inter, sans-serif',
                          letterSpacing: '.06em',
                          textTransform: 'uppercase',
                          opacity: '.8',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {fly.author}
                      </span>
                    </>
                  )}
                </div>
                <div
                  style={{
                    position: 'absolute',
                    left: `${fly.w}px`,
                    top: '0',
                    width: `${fly.cw}px`,
                    height: `${fly.h}px`,
                    transformOrigin: '0 50%',
                    transform: 'rotateY(90deg)',
                    backfaceVisibility: 'hidden',
                    background: fly.cbg,
                    borderRadius: '0 3px 3px 0',
                    overflow: 'hidden',
                    boxShadow: '0 30px 60px rgba(0,0,0,.55)',
                  }}
                >
                  <img
                    loading="lazy"
                    decoding="async"
                    src={fly.img}
                    alt={fly.name}
                    style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: '0',
                      background: 'linear-gradient(90deg, rgba(0,0,0,.28), rgba(255,255,255,.08) 4%, rgba(0,0,0,0) 9%)',
                    }}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}
