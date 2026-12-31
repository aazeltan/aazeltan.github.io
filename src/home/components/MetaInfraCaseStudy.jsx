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
    h: 'Testing what extra computing power is worth.',
    intro:
      'The team gives some traffic more or less computing power, compares it with a control group, and measures the effect on revenue. I owned turning those A/B tests into a curve that shows the return on each extra unit of capacity for a new serving platform.',
    points: [
      [
        'Check the test before reading it.',
        'I checked whether each test group got the change it was meant to get, whether traffic was balanced, and whether failed requests were skewing the result.',
      ],
      [
        'Make the comparison fair.',
        'The tests ran months apart, so I adjusted the revenue readings for how conditions had changed and reported the result with confidence intervals.',
      ],
      [
        'Check that results last.',
        'I compared pre-launch A/B tests with the later holdout across hundreds of launches. Most agreed within the uncertainty. One group had overstated its effect several times over.',
      ],
    ],
    call: [
      'Throw out a flawed test period instead of patching it.',
      'One group on the older platform got less capacity than it asked for, and removing a few bad days couldn’t fix that. I also pushed for running the groups at the same time next round.',
    ],
  },
  {
    id: 'mf-metrics',
    eyebrow: '02 · Metrics',
    h: 'Defining numbers the team can trust.',
    intro:
      'The team’s main metric counted how much ranking work the system did, but not what that work was worth. I built the metrics that connect it to money.',
    points: [
      [
        'Revenue lost to incidents.',
        'A daily dollar estimate of what each slowdown cost, with overlapping incidents counted only once and a range where the cause was unclear.',
      ],
      [
        'GPU spend on experiments.',
        'The old number was far too high because it counted real launches and hardware moves as experiments. I redefined it as the cost compared with what the production model would have spent on the same traffic.',
      ],
      [
        'Return on capacity.',
        'A daily read on whether extra ranking work still brings in as much revenue as it used to.',
      ],
    ],
    call: [
      'Price each day’s total loss once, then split it across that day’s incidents.',
      'Pricing every incident on its own would have double counted and overstated the total.',
    ],
  },
  {
    id: 'mf-deep',
    eyebrow: '03 · Deep-dive analysis',
    h: 'Explaining why a number moved.',
    intro:
      'The return on extra capacity looked like it was falling, and the team needed to know why. I broke the question into parts that could each be tested.',
    points: [
      [
        'Is the hardware doing less work?',
        'Yes. I traced most of the change to one stage of the system on one type of machine, and ruled out traffic and hardware mix.',
      ],
      [
        'Is that work earning less?',
        'Also yes. I narrowed down when the shift began and which ad surfaces it came from.',
      ],
      [
        'How sure can we be?',
        'Each reading covers 14 days and overlaps the next, so I was clear that the trend holds less evidence than it appears to.',
      ],
    ],
    call: [
      'Split “capacity is worth less” into two questions before looking for a cause.',
      'Hardware doing less work and work earning less money have different causes and different fixes.',
    ],
  },
  {
    id: 'mf-data',
    eyebrow: '04 · Pipelines and dashboards',
    h: 'Turning one-off analyses into daily data.',
    intro:
      'An analysis is more useful when it updates itself. I built the pipelines behind these metrics and shipped them into the team’s dashboard.',
    points: [
      [
        'Reliable pipelines.',
        'I wrote the daily jobs, backfilled the history, added tests, and checked the output against the original analysis.',
      ],
      [
        'Dashboards people can explore.',
        'I added trends, breakdowns by region, hardware and page type, and short explanations of how each number is calculated.',
      ],
      [
        'An assistant for common questions.',
        'I built an LLM assistant that answers questions using the dashboard’s live numbers. It got all 65 test questions right, and another team now uses it in their own tool.',
      ],
    ],
    call: [
      'Have the assistant decline to give a single dollar value per unit of ranking work.',
      'That value depends on how busy the system is, and a single number would get quoted out of context.',
    ],
  },
  {
    id: 'mf-comm',
    eyebrow: '05 · Recommendations',
    h: 'Getting the work used in decisions.',
    intro: 'I shared results with the point of view and the caveats a team needs to act on them.',
    points: [
      [
        'Present the result.',
        'I presented the new platform’s capacity curve at the infrastructure review and shipped it into the calculator the team uses for capacity.',
      ],
      [
        'Take a position.',
        'I argued for keeping both pre-launch tests and the holdout. Most launches looked tiny on their own, but together they made up most of the total.',
      ],
      [
        'Follow through.',
        'I wrote up the method for other data scientists, and kept a log of each time the return metric crossed its threshold and what the team did about it.',
      ],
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
            <h3>Is more computing power worth the money?</h3>
            <p>
              My team works out how much computing power the ads system should use and what it earns in return. I run
              the experiments and analysis behind those answers, define the metrics, and build the pipelines and
              dashboards that keep them up to date.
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
                {points.map(([t, b]) => (
                  <li key={t}>
                    <strong>{t}</strong> {b}
                  </li>
                ))}
              </ul>
              {call && <Call call={call} />}
            </section>
          ))}
          <section id="mf-learn" className="cs-sec">
            <span className="cs-eyebrow">Takeaways</span>
            <h3>What I learned.</h3>
            <ul>
              <li>
                Design the experiment around the analysis you’ll need. Running groups months apart cost weeks of work.
              </li>
              <li>A number on a dashboard is a product. It needs tests, documentation and upkeep.</li>
              <li>Say what a number can’t tell you, not only what it can.</li>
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
