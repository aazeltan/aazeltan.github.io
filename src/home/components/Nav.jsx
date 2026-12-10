export default function Nav({ v }) {
  const { navEnter } = v;
  return (
    <nav
      style={{
        position: 'sticky',
        top: '0',
        zIndex: '5',
        background: 'rgba(246,244,241,0.45)',
        backdropFilter: 'blur(14px)',
      }}
    >
      <div
        style={{
          maxWidth: '1040px',
          margin: '0 auto',
          padding: '13px 24px',
          display: 'flex',
          alignItems: 'center',
          gap: '28px',
        }}
      >
        <a href="#" className="navlogo" aria-label="Aazel Tan, home" style={{ display: 'block', lineHeight: '0' }}>
          <img
            loading="lazy"
            decoding="async"
            src="/media/06a5b4c60502.webp"
            alt=""
            width="28"
            height="29"
            style={{ display: 'block', width: '28px', height: '29px' }}
          />
        </a>{' '}
        <a
          href="/playground.html"
          onClick={navEnter}
          className="script navlink"
          style={{ fontSize: '17px', marginLeft: 'auto' }}
        >
          playground
        </a>{' '}
        <a
          href="https://www.linkedin.com/in/aazeltan"
          target="_blank"
          rel="noopener noreferrer"
          className="script navlink"
          style={{ fontSize: '17px' }}
        >
          linkedin
        </a>
      </div>
    </nav>
  );
}
