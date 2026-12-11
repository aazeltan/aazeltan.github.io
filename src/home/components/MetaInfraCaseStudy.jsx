const label = { fontFamily: 'Figtree, Inter, sans-serif', fontSize: '15px', lineHeight: '1.5', color: '#26262B' };
const ink = '#2F5FB0';

const facts = [
  ['Role', 'Data Scientist, Ads Infra'],
  ['Timeline', 'Jun 2026 – Present'],
  ['Scope', '6 workstreams, 30+ shipped code changes'],
  ['Tools', 'SQL, Python, data pipelines, dashboard code, LLMs'],
];

const skills = [
  'Experiment design',
  'A/B tests and holdouts',
  'Causal attribution',
  'Curve fitting and bootstrapping',
  'Data pipelines',
  'Dashboard engineering',
  'LLM assistants',
  'Code review',
];

const rows = [
  [
    'mf-reg',
    '01 · Measuring losses',
    'Putting a dollar figure on slowdowns.',
    'When the ad system slows down or breaks, it ranks fewer ads and earns less. There was no reliable way to say how much each problem cost.',
    'Built a method to estimate the revenue lost to each incident, handling overlapping problems so nothing was counted twice, and added it to the team’s dashboard.',
    'The team can see what each incident cost, day by day, without waiting on a one-off analysis.',
  ],
  [
    'mf-cap',
    '02 · Capacity experiments',
    'How much is more computing power worth?',
    'The team answers this with experiments that give some traffic more or less computing power. For a new serving platform, those experiments ran months apart, so the results didn’t line up.',
    'Checked that each experiment was valid, dropped the data that wasn’t, and built a statistical adjustment so experiments from different months could be compared fairly, with uncertainty ranges.',
    'The new platform’s first value curve, presented at an infrastructure review and shipped into the team’s capacity planning tool.',
  ],
  [
    'mf-launch',
    '03 · Launch tests',
    'Do launches deliver what their A/B tests promised?',
    'Every launch is A/B tested before it ships, then measured again later with a holdout. The two numbers didn’t always agree.',
    'Compared them across hundreds of launches, found where the tests overstated the impact, and audited how the holdout was set up in the code.',
    'Found gaps between the written rules and the code, and made the case for keeping both measurements.',
  ],
  [
    'mf-gpu',
    '04 · GPU costs',
    'How much goes to experiments?',
    'The dashboard’s number for GPU spending on model experiments was blank at first, then far too high once it loaded.',
    'Fixed the bug, then redesigned the calculation to compare each experiment with what the production model would have spent on the same work.',
    'A more accurate number, tracked daily as a trend instead of a single bar.',
  ],
  [
    'mf-dur',
    '05 · Long-term value',
    'Is extra capacity still worth what it was?',
    'The return on extra computing power looked like it was falling, and the team needed to know why.',
    'Split it into two questions: is the hardware doing less work, and is that work earning less? Then traced each one to specific causes.',
    'A daily production metric that matched every reference value in validation.',
  ],
  [
    'mf-tools',
    '06 · Data tools',
    'Making the data easier to use without me.',
    'People kept asking the same questions about what the dashboard numbers meant.',
    'Added breakdowns, daily snapshots of past data and in-dashboard explanations, then built an AI assistant that answers questions using the live numbers.',
    'It answered all 65 test questions correctly, and another team now uses it in their own tool.',
  ],
];

const rowLabel = {
  fontFamily: 'Figtree, Inter, sans-serif',
  fontSize: '12px',
  letterSpacing: '.06em',
  textTransform: 'uppercase',
  color: '#75757F',
  paddingTop: '3px',
};
const rowText = { fontFamily: 'Figtree, Inter, sans-serif', fontSize: '16px', lineHeight: '1.6', color: '#3C3C43' };

export default function MetaInfraCaseStudy({ v }) {
  const { csClose, mfOpen, mfToc } = v;
  if (!mfOpen) return null;
  return (
    <div className="cs-wrap" role="dialog" aria-label="Meta Ads Infra case study">
      <div
        style={{
          position: 'sticky',
          top: '0',
          zIndex: '2',
          background: 'rgba(246,244,241,.72)',
          backdropFilter: 'blur(14px)',
          borderBottom: '1px solid rgba(232,232,228,.8)',
        }}
      >
        <div
          style={{
            maxWidth: '1120px',
            margin: '0 auto',
            padding: '16px 24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <button className="back-btn" onClick={csClose}>
            ← Back home
          </button>
          <span className="script" style={{ fontSize: '14px', color: '#686A71' }}>
            case study
          </span>
        </div>
      </div>
      <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '72px 24px 40px' }}>
        <span className="cs-eyebrow">Data science · Ads infrastructure · 2026</span>
        <h1
          className="serif"
          style={{
            margin: '0',
            fontSize: '68px',
            lineHeight: '1.04',
            letterSpacing: '-0.03em',
            color: '#1C1C21',
            maxWidth: '920px',
          }}
        >
          What ads <em>capacity</em> is worth
        </h1>
        <p
          className="serif"
          style={{ margin: '14px 0 0', fontSize: '30px', lineHeight: '1.25', fontStyle: 'italic', color: ink }}
        >
          Measuring the cost and value of the machines that serve Meta’s ads.
        </p>
        <p
          style={{
            margin: '26px 0 0',
            fontFamily: 'Figtree, Inter, sans-serif',
            fontSize: '20px',
            lineHeight: '1.55',
            color: '#58585F',
            maxWidth: '700px',
          }}
        >
          Every ad on Facebook and Instagram is chosen by software running on a huge number of computers. I measure what
          those computers cost and what they earn, so the company knows where more computing power is worth it.
        </p>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
            gap: '24px',
            marginTop: '48px',
            paddingTop: '24px',
            borderTop: '1px solid #E8E8E4',
          }}
        >
          {facts.map(([k, val]) => (
            <div key={k}>
              <span className="cs-eyebrow" style={{ marginBottom: '6px' }}>
                {k}
              </span>
              <span style={label}>{val}</span>
            </div>
          ))}
        </div>
        <div
          style={{
            marginTop: '48px',
            borderRadius: '20px',
            overflow: 'hidden',
            background: '#EEF4FD',
            boxShadow: '0 30px 60px -30px rgba(40,30,20,.35)',
          }}
        >
          <video
            src="/media/8730ba59420e.mp4"
            poster="/media/73a75e18f5c6.webp"
            muted
            autoPlay
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            style={{ display: 'block', width: '100%', height: 'auto' }}
          />
        </div>
      </div>
      <div
        style={{
          maxWidth: '1120px',
          margin: '0 auto',
          padding: '0 24px 120px',
          display: 'grid',
          gridTemplateColumns: '200px minmax(0, 1fr)',
          gap: '72px',
        }}
      >
        <aside>
          <div style={{ position: 'sticky', top: '100px', paddingTop: '56px' }}>
            <span className="cs-eyebrow">Contents</span>
            {mfToc.map((c) => (
              <button key={c.l} className="toc-i" onClick={c.go}>
                {c.l}
              </button>
            ))}
          </div>
        </aside>
        <div className="cs-body" style={{ maxWidth: '760px' }}>
          <section id="mf-overview" className="cs-sec" style={{ borderTop: 'none' }}>
            <span className="cs-eyebrow">Overview</span>
            <h3>The short version.</h3>
            <p>
              Meta spends a lot on the computers that pick which ads people see. My team works out whether adding or
              removing that computing power is worth the money. I design the experiments and analyses behind those
              answers, then build them into dashboards and tools the team uses every day.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '8px' }}>
              {skills.map((s) => (
                <span key={s} className="tool-chip">
                  {s}
                </span>
              ))}
            </div>
          </section>
          {rows.map(([id, eyebrow, h, problem, did, result]) => (
            <section key={id} id={id} className="cs-sec">
              <span className="cs-eyebrow">{eyebrow}</span>
              <h3>{h}</h3>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '120px minmax(0, 1fr)',
                  rowGap: '14px',
                  columnGap: '20px',
                  marginTop: '18px',
                }}
              >
                {[
                  ['Problem', problem],
                  ['What I did', did],
                  ['Outcome', result],
                ].map(([k, t]) => [
                  <span key={k + 'l'} style={rowLabel}>
                    {k}
                  </span>,
                  <span key={k + 't'} style={k === 'Outcome' ? { ...rowText, color: ink } : rowText}>
                    {t}
                  </span>,
                ])}
              </div>
            </section>
          ))}
          <section id="mf-learn" className="cs-sec">
            <span className="cs-eyebrow">Takeaways</span>
            <h3>What I learned.</h3>
            <ul>
              <li>Plan the experiment around the analysis you’ll need later. It saves weeks of cleanup.</li>
              <li>A number on a dashboard needs tests and upkeep, the same as any product.</li>
              <li>Check the code, not just the documentation. Twice they didn’t match.</li>
            </ul>
          </section>
          <div style={{ paddingTop: '40px' }}>
            <button className="back-btn" onClick={csClose}>
              ← Back home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
