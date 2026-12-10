export default function RoomHints({ v }) {
  const { hBooks, hCoffee, hDine, hKitchen, hRecords, hTv } = v;
  return (
    <div
      className="hints"
      aria-hidden="true"
      style={{
        position: 'absolute',
        left: '0',
        top: '0',
        width: '1280px',
        height: '760px',
        zIndex: '2',
        pointerEvents: 'none',
      }}
    >
      <div className="hg" style={{ opacity: hBooks, animationDelay: '0.1s' }}>
        <div className="hint" style={{ left: '105px', top: '262px', transform: 'rotate(-3deg)' }}>
          browse my bookshelf
        </div>
        <svg
          width="30"
          height="40"
          viewBox="0 0 30 40"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ position: 'absolute', left: '150px', top: '222px', overflow: 'visible' }}
        >
          <path d="M15 38 C 10 26, 20 14, 15 4" />
          <path d="M9 11 L15 3 L21 11" />
        </svg>
      </div>
      <div className="hg" style={{ opacity: hTv, animationDelay: '0.2s' }}>
        <div className="hint" style={{ left: '470px', top: '268px', transform: 'rotate(2deg)' }}>
          {'sit down & watch TV'}
        </div>
        <svg
          width="30"
          height="42"
          viewBox="0 0 30 42"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ position: 'absolute', left: '592px', top: '290px', overflow: 'visible' }}
        >
          <path d="M15 2 C 20 14, 10 26, 15 38" />
          <path d="M9 31 L15 39 L21 31" />
        </svg>
      </div>
      <div className="hg" style={{ opacity: hKitchen, animationDelay: '0.3s' }}>
        <div className="hint" style={{ left: '898px', top: '258px', transform: 'rotate(-2deg)' }}>
          peek in the fridge
        </div>
        <svg
          width="38"
          height="38"
          viewBox="0 0 38 38"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ position: 'absolute', left: '1050px', top: '220px', overflow: 'visible' }}
        >
          <path d="M3 35 C 8 22, 18 12, 33 6" />
          <path d="M24 3 L34 5 L29 14" />
        </svg>
      </div>
      <div className="hg" style={{ opacity: hDine, animationDelay: '0.4s' }}>
        <svg
          width="30"
          height="40"
          viewBox="0 0 30 40"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ position: 'absolute', left: '920px', top: '452px', overflow: 'visible' }}
        >
          <path d="M15 38 C 10 26, 20 14, 15 4" />
          <path d="M9 11 L15 3 L21 11" />
        </svg>
        <div className="hint" style={{ left: '852px', top: '494px', transform: 'rotate(2deg)' }}>
          {'pull up a chair & grab a bite'}
        </div>
      </div>
      <div className="hg" style={{ opacity: hRecords, animationDelay: '0.5s' }}>
        <svg
          width="46"
          height="24"
          viewBox="0 0 46 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ position: 'absolute', left: '206px', top: '416px', overflow: 'visible' }}
        >
          <path d="M44 14 C 32 6, 16 20, 4 12" />
          <path d="M11 5 L3 12 L11 19" />
        </svg>
        <div className="hint" style={{ left: '256px', top: '418px', transform: 'rotate(-2deg)' }}>
          spin a record
        </div>
      </div>
      <div className="hg" style={{ opacity: hCoffee, animationDelay: '0.6s' }}>
        <div className="hint" style={{ left: '922px', top: '572px', transform: 'rotate(-3deg)' }}>
          make an iced latte
        </div>
        <svg
          width="46"
          height="24"
          viewBox="0 0 46 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ position: 'absolute', left: '1068px', top: '570px', overflow: 'visible' }}
        >
          <path d="M2 12 C 14 20, 30 6, 42 13" />
          <path d="M35 5 L43 13 L35 20" />
        </svg>
      </div>
    </div>
  );
}
