export default function Avatar({ v }) {
  const { avL, avOp, avT, avTrans, avZ, avatar, bubble, face } = v;
  return (
    <div
      data-av="1"
      style={{
        position: 'absolute',
        left: `${avL}px`,
        top: `${avT}px`,
        width: '60px',
        height: '85px',
        zIndex: avZ,
        opacity: avOp,
        transition: avTrans,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: '8px',
          top: '79px',
          width: '44px',
          height: '10px',
          borderRadius: '50%',
          background: 'rgba(0,0,0,.22)',
        }}
      />
      {bubble && (
        <div className="bubble">
          click anywhere on the floor
          <br />
          to walk me around
        </div>
      )}
      <div style={{ position: 'relative', width: '60px', height: '85px', transform: `scaleX(${face})` }}>
        {avatar.map((r, rIndex) => (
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
