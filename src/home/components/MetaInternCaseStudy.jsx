const label = { fontFamily: 'Figtree, Inter, sans-serif', fontSize: '15px', lineHeight: '1.5', color: '#26262B' };
const stepTitle = { fontFamily: 'Figtree, Inter, sans-serif', fontSize: '16px', color: '#26262B', margin: '6px 0 4px' };
const stepBody = { fontFamily: 'Figtree, Inter, sans-serif', fontSize: '14px', lineHeight: '1.55', color: '#686A71' };
const num = { fontFamily: 'Figtree, Inter, sans-serif', fontSize: '12px', color: '#75757F' };

const ink = '#2F5FB0';

const facts = [
  ['Role', 'Data Science Intern, Business Messaging'],
  ['Timeline', 'Jun – Sep 2025'],
  ['Scope', '3 core analyses, 2 stretch studies, final readout and handoff'],
  ['Tools', 'SQL, Python, Excel'],
];

const funnel = [
  ['Click', 'Reels ahead', '#DDE9FB', '#2F5FB0'],
  ['First message', 'Reels ahead', '#DDE9FB', '#2F5FB0'],
  ['Business replies', 'About even', '#EFECE6', '#6B655D'],
  ['Second message', 'Reels behind', '#F6DDD3', '#A2462A'],
  ['Deep conversation', 'Reels behind', '#F6DDD3', '#A2462A'],
];

const skills = [
  'Metric design',
  'Cohort analysis',
  'Funnel analysis',
  'Controlled comparisons',
  'Opportunity sizing',
  'SQL pipelines',
  'Stakeholder communication',
];

// one section per core data science idea: what it was for, what I did, and the main judgment call
const sections = [
  {
    id: 'mi-metrics',
    eyebrow: '01 · Metrics and data',
    h: 'Choosing a fair way to measure the gap.',
    intro:
      'Reels and Feed have different baseline rates for every kind of ad, so comparing raw rates would have been misleading. I needed a metric that made the comparison fair.',
    points: [
      [
        'Define the metric.',
        'I measured each ad type as a ratio of its Reels rate to its Feed rate, then compared that with the same ratio for ads that lead to a website.',
      ],
      [
        'Build data I could reuse.',
        'I wrote SQL for one set of ad, audience and messaging tables, so adding a market or product was a small change instead of a rewrite.',
      ],
      [
        'Check the starting point.',
        'I reproduced the earlier benchmark first, and checked every result by hand in Excel.',
      ],
    ],
  },
  {
    id: 'mi-deep',
    eyebrow: '02 · Deep-dive analysis',
    h: 'Finding what explained the gap.',
    intro: 'I added controls one at a time and measured the gap again after each, to see how much each one explained.',
    points: [
      [
        'Creative quality.',
        'Comparing only vertical videos with sound closed a lot of the click gap, but not the conversion gap.',
      ],
      [
        'Audience age.',
        'This explained most of the remaining click gap. Messaging ads reached older people, who click less on Reels.',
      ],
      [
        'Spam and advertiser quality.',
        'Spam was too rare to matter. Advertiser quality pointed in opposite directions in Thailand and Vietnam.',
      ],
    ],
    call: [
      'Stop comparing messaging ads with website ads.',
      'When two markets pointed in opposite directions, it showed that website ads weren’t a fair benchmark. I looked at where people left the chat instead.',
    ],
  },
  {
    id: 'mi-funnel',
    eyebrow: '03 · Funnel analysis',
    h: 'The real drop was after the business replied.',
    intro:
      'I measured each step on its own: of the people who reached one step, how many reached the next. This is how Reels compared with Feed on Messenger.',
    funnel: true,
    points: [
      [
        'Where people left.',
        'More people sent a first message on Reels, and businesses replied about as often. Far fewer people wrote back after that.',
      ],
      [
        'Whether it held elsewhere.',
        'I repeated the analysis for WhatsApp in four markets. People also dropped off before the first message there, so there were two places to fix.',
      ],
    ],
  },
  {
    id: 'mi-recs',
    eyebrow: '04 · Sizing and recommendations',
    h: 'Turning the findings into priorities.',
    intro:
      'I estimated how much revenue each fix could bring in, so the product team could decide what to test first. I recommended three:',
    points: [
      [
        'Help people reply again.',
        'Nudge people to come back after a business replies. This was the largest opportunity I sized.',
      ],
      [
        'Get more first messages on WhatsApp.',
        'Bring over the suggested conversation starters that Messenger ads on Reels already use.',
      ],
      [
        'Give better creative guidance.',
        'Offer different tips for boosted posts, which were often muted, and new ads, which were often the wrong shape.',
      ],
    ],
    call: [
      'Assume only half of each gap could be closed.',
      'Halving each gap kept the estimates conservative, so the sizing didn’t overpromise.',
    ],
  },
  {
    id: 'mi-xfn',
    eyebrow: '05 · Working with others',
    h: 'Keeping the work useful to the team.',
    intro: 'I owned the project from scoping to handoff, with feedback from the people who would use it.',
    points: [
      [
        'Scope to the decision.',
        'After the first round of feedback, I cut four deliverables to three investigations that each answered a question someone was waiting on.',
      ],
      [
        'Bring in other views.',
        'Data scientists reviewed my methods, engineers explained the limits of the data, and product managers and user researchers shaped the questions.',
      ],
      [
        'Share and hand off.',
        'I wrote a report for each milestone, presented the final readout, and handed over the queries and workbooks.',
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

export default function MetaInternCaseStudy({ v }) {
  const { csClose, miOpen, miToc } = v;
  if (!miOpen) return null;
  return (
    <div className="cs-wrap" role="dialog" aria-label="Meta internship case study">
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
        <span className="cs-eyebrow">Data science · Ads · Summer 2025</span>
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
          Click-to-message ads on <em>Reels</em>
        </h1>
        <p
          className="serif"
          style={{ margin: '14px 0 0', fontSize: '30px', lineHeight: '1.25', fontStyle: 'italic', color: '#2F5FB0' }}
        >
          Finding where Reels ads lose the conversation.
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
          Some Facebook ads open a chat with a business instead of a website. On Reels, they got clicks but fewer real
          conversations than the same ads in Feed. I owned the analysis that worked out why, across six markets and two
          messaging apps, and turned it into three recommendations for the product team.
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
            background: '#4A8FF4',
            boxShadow: '0 30px 60px -30px rgba(40,30,20,.35)',
          }}
        >
          <video
            src="/media/5b2d5cea57db.mp4"
            poster="/media/3e6b70029818.webp"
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
            {miToc.map((c) => (
              <button key={c.l} className="toc-i" onClick={c.go}>
                {c.l}
              </button>
            ))}
          </div>
        </aside>
        <div className="cs-body" style={{ maxWidth: '760px' }}>
          <section id="mi-overview" className="cs-sec" style={{ borderTop: 'none' }}>
            <span className="cs-eyebrow">Overview</span>
            <h3>Clicks weren’t turning into conversations.</h3>
            <p>
              Click-to-message ads start a chat with a business in Messenger, WhatsApp or Instagram. The click is only
              the start. What a business wants is a real conversation, which the team counted as three back-and-forth
              messages.
            </p>
            <p>
              Earlier research had found that these ads converted worse on Reels than in Feed. My job was to find out
              why, and what the product team should do about it.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '8px' }}>
              {skills.map((s) => (
                <span key={s} className="tool-chip">
                  {s}
                </span>
              ))}
            </div>
          </section>
          {sections.map(({ id, eyebrow, h, intro, points, call, funnel: showFunnel }) => (
            <section key={id} id={id} className="cs-sec">
              <span className="cs-eyebrow">{eyebrow}</span>
              <h3>{h}</h3>
              <p>{intro}</p>
              {showFunnel && (
                <div className="cs-steps" style={{ display: 'flex', gap: '8px', margin: '24px 0' }}>
                  {funnel.map(([name, result, bg, color], i) => (
                    <div
                      key={name}
                      style={{ flex: '1', padding: '16px 14px', borderRadius: '14px', background: bg, minWidth: '0' }}
                    >
                      <span style={num}>{String(i + 1).padStart(2, '0')}</span>
                      <div style={{ ...stepTitle, fontSize: '15px' }}>{name}</div>
                      <div style={{ ...stepBody, color, fontSize: '13px' }}>{result}</div>
                    </div>
                  ))}
                </div>
              )}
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
          <section id="mi-learn" className="cs-sec">
            <span className="cs-eyebrow">Takeaways</span>
            <h3>What I learned.</h3>
            <ul>
              <li>Check the benchmark before trusting it. Questioning mine is what led me to the real problem.</li>
              <li>
                Say what the data can’t show. I couldn’t link website conversions to age, so I didn’t claim age
                explained them.
              </li>
              <li>Look at the actual ads. Reviewing real samples answered questions the tables couldn’t.</li>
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
