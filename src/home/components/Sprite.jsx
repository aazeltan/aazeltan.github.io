export default function Sprite({ v }) {
  const { av, avDur, avEase, avHop, avOp, avS, avX, avY, avZ } = v;
  return (
    <div
      aria-hidden="true"
      data-sprite="1"
      style={{
        position: 'absolute',
        left: `${avX}px`,
        top: `${avY}px`,
        zIndex: avZ,
        width: '36px',
        height: '51px',
        opacity: avOp,
        transform: `scale(${avS})`,
        transformOrigin: '50% 100%',
        transition: `left ${avDur}s ${avEase}, top ${avDur}s ${avEase}, opacity .45s, transform .45s`,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: '0',
          top: '0',
          width: '60px',
          height: '85px',
          transformOrigin: '0 0',
          scale: '.6',
          animation: `${avHop} ${avDur}s ease-in-out`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: '10px',
            top: '80px',
            width: '40px',
            height: '8px',
            borderRadius: '50%',
            background: 'rgba(0,0,0,.12)',
          }}
        />
        {av.map((r, rIndex) => (
          <div
            key={rIndex}
            style={{
              position: 'absolute',
              left: `${r.l}px`,
              top: `${r.t}px`,
              width: `${r.w}px`,
              height: `${r.h}px`,
              background: r.c,
            }}
          />
        ))}
      </div>
    </div>
  );
}
