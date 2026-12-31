const label = { fontFamily: 'Figtree, Inter, sans-serif', fontSize: '15px', lineHeight: '1.5', color: '#26262B' };
const stepBody = { fontFamily: 'Figtree, Inter, sans-serif', fontSize: '14px', lineHeight: '1.55', color: '#686A71' };
const ink = '#2F5FB0';

const facts = [
  ['Role', 'Data Scientist, Ads Infra'],
  ['Timeline', 'Jun 2026 – Present'],
  ['Scope', '6 workstreams, 30+ shipped code changes'],
  ['Tools', 'SQL, Python, data pipelines, dashboard code, LLMs'],
];

const skills = [
  'A/B testing',
  'Holdouts',
  'Metric design',
  'Deep-dive analysis',
  'Bootstrapping',
  'Data pipelines',
  'Dashboards',
  'LLM assistants',
];

// one section per core data science idea: what it was for, what I did, and the main judgment call
const sections = [
  {
    id: 'mf-exp',
    eyebrow: '01 · Experimentation',
    h: 'A/B testing how much capacity to run',
    intro:
      'The team runs A/B tests where some traffic gets more or less computing power than the control group, then measures the change in revenue. I used those tests to fit the first return-on-capacity curve for a new serving platform.',
    points: [
      'Before using a test, I checked whether each group got the capacity change it was supposed to, whether traffic was balanced between groups, and whether failed requests were biasing the results.',
      'The tests ran months apart, so I adjusted the revenue numbers for what had changed in production in between, and used bootstrapping to get confidence intervals.',
      'I also compared pre-launch A/B tests with the end-of-half holdout for hundreds of launches. Most of them matched within the margin of error, but one group of launches had looked several times better before launch than after.',
    ],
    call: [
      'I dropped one test period completely instead of removing a few bad days.',
      'A test group on the older platform got noticeably less capacity than it asked for, and taking out individual days wouldn’t have fixed it.',
    ],
  },
  {
    id: 'mf-metrics',
    eyebrow: '02 · Metrics',
    h: 'The metrics I worked on',
    intro:
      'The team’s main metric counts how many ads the system ranks. I worked on three others that estimate revenue and cost.',
    points: [
      'Revenue lost to incidents: how much each slowdown cost per day, with a range when the cause was unclear.',
      'GPU spend on experiments: the old number was too high because it included launches and hardware moves. I changed it to compare each experiment with what the production model would have spent on the same traffic.',
      'Return on capacity: how much revenue extra ranking brings in, updated daily so the team can see if it’s dropping.',
    ],
    call: [
      'When incidents overlapped, I estimated the total loss for the day and then split it between them.',
      'Estimating each one separately would have counted some of the loss twice.',
    ],
  },
  {
    id: 'mf-deep',
    eyebrow: '03 · Deep-dive analysis',
    h: 'Why the return on capacity was falling',
    intro:
      'Extra capacity seemed to be bringing in less revenue than before, and the team wanted to know why. I looked at the hardware and the revenue separately, since each would need a different fix.',
    points: [
      'The same hardware was ranking fewer ads. Most of that came from one serving stage on one type of machine, and changes in traffic or hardware mix didn’t explain it.',
      'Each extra ad ranked was also bringing in less revenue. I found roughly when that started and which ad surfaces it came from.',
      'The readings use overlapping 14-day windows, so I noted that the trend was based on less independent data than it seemed.',
    ],
  },
  {
    id: 'mf-data',
    eyebrow: '04 · Pipelines and dashboards',
    h: 'Building the data behind the dashboard',
    intro: 'I turned these analyses into pipelines and added the results to the team’s dashboard.',
    points: [
      'I wrote the daily jobs, backfilled past data, added tests, and checked the output against the original analysis.',
      'On the dashboard, I added trend charts, breakdowns by region, hardware and page type, and notes on how each number is calculated.',
      'I built an LLM assistant that answers questions about the dashboard using live data. It got 65 out of 65 test questions right, and another team now uses it too.',
    ],
    call: [
      'The assistant won’t give one fixed dollar value for ranking more ads.',
      'The value changes with how busy the system is, and people would have quoted the number without that context.',
    ],
  },
  {
    id: 'mf-comm',
    eyebrow: '05 · Recommendations',
    h: 'Sharing results and what I recommended',
    intro:
      'I presented the capacity curve at the infrastructure review and added it to the team’s capacity calculator.',
    points: [
      'I recommended running all the test groups at the same time in the next round, so the results won’t need adjusting.',
      'I recommended keeping both the pre-launch tests and the holdout. Most launches had a tiny effect individually, but together they made up most of the total.',
      'I wrote up the method for other data scientists, and kept a log of what the team did each time the return on capacity crossed its threshold.',
    ],
  },
];

function Call({ call: [what, why] }) {
  return (
    <div
      style={{
        margin: '26px 0 4px',
        padding: '16px 20px',
        borderRadius: '12px',
        background: '#EEF3FB',
        borderLeft: `3px solid ${ink}`,
      }}
    >
      <span className="cs-eyebrow" style={{ color: ink, marginBottom: '6px' }}>
        The call I made
      </span>
      <div style={{ ...label, fontSize: '16px', marginBottom: '4px' }}>{what}</div>
      <div style={stepBody}>
        <b style={{ fontWeight: 500, color: '#3C3C43' }}>Why: </b>
        {why}
      </div>
    </div>
  );
}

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
          Every ad run on Meta’s platforms is selected by several stages of a ranking system, running on thousands of
          CPUs and GPUs. Those machines are expensive, so it matters how much ranking they do and how much revenue extra
          computing power actually brings in.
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
            <h3>What I work on</h3>
            <p>
              My team measures how much revenue Meta gets from the computing power it uses to rank ads. I analyze the
              experiments, build the metrics, and maintain the pipelines and dashboards the team uses.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '8px' }}>
              {skills.map((s) => (
                <span key={s} className="tool-chip">
                  {s}
                </span>
              ))}
            </div>
          </section>
          {sections.map(({ id, eyebrow, h, intro, points, call }) => (
            <section key={id} id={id} className="cs-sec">
              <span className="cs-eyebrow">{eyebrow}</span>
              <h3>{h}</h3>
              <p>{intro}</p>
              <ul>
                {points.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              {call && <Call call={call} />}
            </section>
          ))}
          <section id="mf-learn" className="cs-sec">
            <span className="cs-eyebrow">Takeaways</span>
            <h3>What I learned</h3>
            <ul>
              <li>
                Plan how you’ll analyze an experiment before running it. Adjusting for tests that ran months apart took
                weeks.
              </li>
              <li>
                Dashboards need tests and documentation too. I caught a few mistakes by checking the numbers against the
                original analysis.
              </li>
              <li>
                Check the code as well as the docs. Twice, the rule people described wasn’t the one actually running.
              </li>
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
