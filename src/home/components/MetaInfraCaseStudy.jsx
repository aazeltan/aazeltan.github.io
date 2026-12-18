const label = { fontFamily: 'Figtree, Inter, sans-serif', fontSize: '15px', lineHeight: '1.5', color: '#26262B' };
const step = { padding: '20px', borderRadius: '14px', background: '#fff', boxShadow: '0 1px 2px rgba(60,45,20,.05)' };
const stepTitle = { fontFamily: 'Figtree, Inter, sans-serif', fontSize: '16px', color: '#26262B', margin: '6px 0 4px' };
const stepBody = { fontFamily: 'Figtree, Inter, sans-serif', fontSize: '14px', lineHeight: '1.55', color: '#686A71' };
const num = { fontFamily: 'Figtree, Inter, sans-serif', fontSize: '12px', color: '#75757F' };
const formula = {
  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
  fontSize: '14px',
  lineHeight: '1.65',
  padding: '14px 18px',
  borderRadius: '12px',
  background: '#EEF3FB',
  color: '#1F3F78',
  margin: '14px 0 18px',
  overflowX: 'auto',
};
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

const work = [
  [
    'Pricing regressions',
    'Turned drops in ranking work into a dollar estimate, then built it into the team’s dashboard.',
    'mf-reg',
  ],
  [
    'Capacity experiments',
    'Fit the first return-on-capacity curve for a new serving platform from experiments that never ran together.',
    'mf-cap',
  ],
  [
    'Launch measurement',
    'Checked whether launch tests held up after launch, and audited the holdout design.',
    'mf-launch',
  ],
  [
    'GPU experiment costs',
    'Rebuilt how GPU experimentation cost is priced and turned it into a daily trend.',
    'mf-gpu',
  ],
  [
    'Durability',
    'Asked whether ranking more ads is still worth what it was, and made the answer a daily metric.',
    'mf-dur',
  ],
  [
    'Data tools and an assistant',
    'New breakdowns, historical snapshots, and an LLM assistant that answers questions about the data.',
    'mf-tools',
  ],
];

const capChecks = [
  ['Delivered vs requested', 'Did each arm actually get the capacity change it asked for?'],
  ['Traffic balance', 'Were test and control getting comparable traffic, by region and over time?'],
  ['Failed requests', 'Was the test arm dropping requests that would bias the reading?'],
  ['Usable dates', 'Which days were clean enough to keep, using 14-day windows instead of noisy daily reads?'],
];

const timeAdj = [
  [
    'Model the drift',
    'Used historical runs on the older platform to estimate how each arm’s reading moved as production conditions changed.',
  ],
  [
    'Adjust, don’t refit',
    'Adjusted the new platform’s revenue readings to one reference date, leaving its measured capacity unchanged.',
  ],
  [
    'Test the choice',
    'Ran a second reference date and alternative adjustment methods as sensitivity checks, and left out a point outside the supported range.',
  ],
  [
    'Carry the uncertainty',
    'Used a 14-day block bootstrap so the intervals include both the experiment noise and the adjustment’s own uncertainty.',
  ],
];

const gpuCases = [
  ['Production model in both windows', 'Price the experiment against the production model on the same traffic.'],
  ['Production model in one window', 'Price each window on its own terms instead of borrowing the other.'],
  ['No usable production baseline', 'Don’t count the whole bill as exploration by default.'],
  ['Brand new model', 'Treat as a launch, not an experiment.'],
];

const tools = [
  [
    'Drilldowns',
    'Added page type, region, hardware, country and user-value breakdowns so people could tell a broad change from a concentrated one.',
  ],
  [
    'Write-once snapshots',
    'Designed daily snapshots so a past date shows what people actually saw that day, not today’s revised answer. Fixed a late-data bug that saved rows under the wrong date.',
  ],
  [
    'Explainers',
    'Added methodology popups that recalculate for the dates and serving stage you pick, with keyboard access.',
  ],
  [
    'Backfills',
    'Recovered history past the normal retention limit with standalone backfills, and checked the results row by row.',
  ],
];

const rigor = [
  'Audited launch records one by one before they could enter the attribution, and excluded launches that were reverted, abandoned or never shipped.',
  'Caught a query comparing against a date that didn’t exist yet, which showed up as a blank bar rather than an error.',
  'Fixed a chart that showed values at one-hundredth of their real size, and a rounding bug that turned exactly 10% into just under 10%.',
  'Found that a dashboard explainer overstated how completely costs were allocated, and reported it.',
  'Reviewed partners’ code and flagged double counting in a GPU efficiency calculation, which changed the reviewed default.',
  'When a change I shipped affected a leadership-facing number more broadly than intended, I wrote the rollbacks for both dashboard versions and checked everything was restored.',
];

// the main judgment call in each workstream, shown at the end of its section
const calls = {
  'mf-reg': [
    'Price each day’s total drop once, then split it across the issues active that day.',
    'Pricing every issue on its own would have counted the steep part of the curve several times and overstated the total.',
  ],
  'mf-cap': [
    'Throw out a flawed experiment period instead of patching it, and adjust the readings over time instead of refitting the curve.',
    'A few date exclusions couldn’t fix an arm that got less capacity than it asked for, and adjusting revenue left the measured capacity untouched.',
  ],
  'mf-launch': [
    'Keep both the pre-launch tests and the holdout, instead of replacing one with the other.',
    'Almost every pre-launch read was tiny on its own, but together they made up most of the total.',
  ],
  'mf-gpu': [
    'Compare each experiment with what the production model would have spent on the same traffic.',
    'The old fallback counted hardware moves and real launches as experimentation, which made the number far too high.',
  ],
  'mf-dur': [
    'Split “capacity is worth less” into two separate questions before looking for a cause.',
    'Hardware doing less work and work earning less money have different causes and different fixes.',
  ],
  'mf-tools': [
    'Have the assistant decline to give a single dollar value per unit of ranking work.',
    'That value depends on how busy the system is, and a single number would get quoted out of context.',
  ],
};

function Call({ id }) {
  const [what, why] = calls[id];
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
          Every ad you see was picked by a ranking system running on a huge fleet of CPUs and GPUs. My team tracks how
          much ranking work that fleet does and what it’s worth. In my first six months I built the methods that put a
          dollar value on it, ran the experiments behind them, and shipped them as tools other people use every day.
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
            <h3>Six problems, one question: what is capacity worth?</h3>
            <p>
              The team’s main metric counts how much ranking work the serving system does. It says nothing about money.
              The value of ranking one more ad changes with how busy the system already is, different stages of the
              system count differently, and a drop can last hours or months. Most of my work was turning that metric
              into something you could price, test and trust.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', margin: '22px 0' }}>
              {work.map(([h, b], i) => (
                <div key={h} style={step}>
                  <span style={num}>{String(i + 1).padStart(2, '0')}</span>
                  <div style={stepTitle}>{h}</div>
                  <div style={stepBody}>{b}</div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '8px' }}>
              {skills.map((s) => (
                <span key={s} className="tool-chip">
                  {s}
                </span>
              ))}
            </div>
          </section>
          <section id="mf-reg" className="cs-sec">
            <span className="cs-eyebrow">01 · Pricing regressions</span>
            <h3>What does a drop in ranking work actually cost?</h3>
            <p>
              My first project was to estimate the revenue lost to serving regressions over the first half of the year.
              Three things made it harder than multiplying by a constant: the curve from ranking work to revenue is
              nonlinear, it needed adjusting to the current production baseline, and on any given day several
              regressions overlap.
            </p>
            <div style={formula}>
              loss<sub>day</sub> = revenue(baseline) − revenue(baseline − Δ<sub>day</sub>)
              <br />
              loss<sub>issue, day</sub> = loss<sub>day</sub> × share of Δ<sub>day</sub> from that issue
            </div>
            <ul>
              <li>
                <strong>Price the day, then split it.</strong> I priced each day’s combined drop on the curve and split
                it across the active issues by their share. Pricing each issue as if it moved the curve on its own would
                have overstated the total.
              </li>
              <li>
                <strong>Integrate the big ones.</strong> For the largest regressions I fitted a baseline from quieter
                periods on either side and measured the area between it and what happened. Where the raw history had
                expired, I used the tracked values and said so instead of reconstructing a series.
              </li>
              <li>
                <strong>Give a range where the data can’t decide.</strong> Unexplained movements got a sensitivity range
                rather than an assumption that every one was harmful, and intentional costs such as experimentation were
                separated from real losses.
              </li>
              <li>
                <strong>Don’t double count.</strong> Incidents already sized elsewhere stayed visible in the workbook
                but out of the headline.
              </li>
            </ul>
            <p>
              Then I turned the one-off analysis into a product. I built a pricing engine and a revenue data feed, added
              per-incident estimates and daily and cumulative loss charts to the team’s dashboard, and wrote tests for
              the edge cases. While testing I caught that the feed used a plausible but different revenue field from the
              reference analysis, and that a missing day could quietly stretch a 7-day average to 8 days.
            </p>
            <Call id="mf-reg" />
          </section>
          <section id="mf-cap" className="cs-sec">
            <span className="cs-eyebrow">02 · Capacity experiments</span>
            <h3>Fitting a curve from experiments that never ran together.</h3>
            <p>
              To know what extra hardware is worth, the team runs experiments that give some traffic more or less
              ranking capacity (−20%, +20%, +40%) and measures the effect on revenue. I owned turning those experiments
              into a response curve for a new serving platform, and comparing it with the older one.
            </p>
            <p>Before fitting anything I checked that each experiment was valid:</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', margin: '18px 0 22px' }}>
              {capChecks.map(([h, b]) => (
                <div key={h} style={step}>
                  <div style={{ ...stepTitle, marginTop: '0' }}>{h}</div>
                  <div style={stepBody}>{b}</div>
                </div>
              ))}
            </div>
            <p>
              One arm on the older platform delivered noticeably less capacity than requested, with more failed requests
              and a lasting regional imbalance. I recommended throwing that period out rather than patching it with a
              few date exclusions.
            </p>
            <p>
              The harder problem was that the new platform’s three arms ran months apart. Production conditions changed
              in between, so a straight fit could say that adding 40% capacity returned less than adding 20%. I built an
              explicit time adjustment:
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', margin: '18px 0 22px' }}>
              {timeAdj.map(([h, b], i) => (
                <div key={h} style={step}>
                  <span style={num}>{String(i + 1).padStart(2, '0')}</span>
                  <div style={stepTitle}>{h}</div>
                  <div style={stepBody}>{b}</div>
                </div>
              ))}
            </div>
            <p>
              I compared three curve-fitting implementations and got them onto one method: 14-day inputs, a curve
              anchored at zero change, and bootstrap intervals. The curve was published, I presented it at the
              infrastructure review, and I shipped it into the team’s capacity calculator. I also wrote up the method so
              other data scientists can reuse it, and argued for running the arms at the same time next round so the
              adjustment isn’t needed.
            </p>
            <Call id="mf-cap" />
          </section>
          <section id="mf-launch" className="cs-sec">
            <span className="cs-eyebrow">03 · Launch measurement</span>
            <h3>Do launch tests hold up after launch?</h3>
            <p>
              Every launch is tested before it ships, and the half ends with a holdout that measures launches together.
              I compared the two across hundreds of launches, checking coverage, data quality, confidence intervals and
              whether both measurements were even looking at the same set of launches.
            </p>
            <ul>
              <li>
                <strong>Where they agreed and didn’t.</strong> For most launches the gap was small next to the
                uncertainty. For one group of launches the pre-launch tests overstated the effect several times over,
                and I traced most of that to two areas.
              </li>
              <li>
                <strong>Small reads add up.</strong> Almost every pre-launch reading was tiny on its own, but together
                they made up most of the total, which is why I argued for keeping both signals.
              </li>
              <li>
                <strong>Auditing the holdout design.</strong> I compared the written policy with the rule in the code.
                The cutoff applied to any of eight metrics, not one, and a rule people believed existed wasn’t in the
                code. I also found that the hardware mix in the holdout didn’t match production.
              </li>
              <li>
                <strong>Cleaning the inputs.</strong> Before any of this could feed the dashboard, I cross-checked four
                sources for launches tied to live experiments, and kept valid experiment data while excluding launches
                that never actually shipped.
              </li>
            </ul>
            <Call id="mf-launch" />
          </section>
          <section id="mf-gpu" className="cs-sec">
            <span className="cs-eyebrow">04 · GPU experiment costs</span>
            <h3>Pricing an experiment against what production would have spent.</h3>
            <p>
              The dashboard has a bar for how much GPU spend goes to model experiments. First it was blank. I found the
              query was comparing against a date that didn’t exist yet. Once fixed, the number was too high: most of it
              came from a fallback that counted the whole bill as experimentation whenever a comparison was missing,
              including hardware moves and real launches.
            </p>
            <p>
              I changed the question. Instead of asking whether the exact same hardware had production traffic, I priced
              each experiment against what the production model would have spent serving the same examples, and handled
              each case explicitly:
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', margin: '18px 0 22px' }}>
              {gpuCases.map(([h, b]) => (
                <div key={h} style={step}>
                  <div style={{ ...stepTitle, marginTop: '0' }}>{h}</div>
                  <div style={stepBody}>{b}</div>
                </div>
              ))}
            </div>
            <p>
              Both 14-day windows are priced the same way, a production model needs at least 10% of traffic to count as
              a baseline, and a separate check catches a production model whose efficiency suddenly gets much worse. I
              added tests with uneven daily counts, which is how I caught a rounding bug at exactly 10%.
            </p>
            <p>
              Then I made it a trend instead of a single bar: a daily pipeline, a backfill for the months past normal
              retention, and a chart comparing this half with the last one on the same elapsed day, with safeguards
              against misleading percentages near zero and lines drawn across missing data.
            </p>
            <Call id="mf-gpu" />
          </section>
          <section id="mf-dur" className="cs-sec">
            <span className="cs-eyebrow">05 · Durability</span>
            <h3>Is ranking more ads still worth what it was?</h3>
            <p>
              The return on extra capacity looked like it was falling. I split that into two separate questions, because
              they have different causes and different fixes.
            </p>
            <ul>
              <li>
                <strong>Does the same hardware buy less ranking work?</strong> Yes, and I traced most of the change to
                one serving stage on one type of host. Traffic and fleet mix didn’t explain it.
              </li>
              <li>
                <strong>Is each unit of ranking work worth less revenue?</strong> I measured the marginal return at the
                actual production level rather than a fixed comparison, and showed the decline wasn’t just production
                sitting at a different point on the curve. I localized the shift to mid-September and to particular
                surfaces, and was explicit that overlapping 14-day windows carry less information than they appear to.
              </li>
            </ul>
            <p>
              Then I made it a daily production metric. I ported the reference analysis into a pipeline, reproduced all
              47 reference values in validation, fixed the job when its production table came up empty, backfilled the
              history and checked the first scheduled runs. I also kept an evidence log of every time the metric crossed
              its threshold and what the team actually did about it.
            </p>
            <Call id="mf-dur" />
          </section>
          <section id="mf-tools" className="cs-sec">
            <span className="cs-eyebrow">06 · Data tools and an assistant</span>
            <h3>Making the numbers easier to use without me.</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', margin: '18px 0 22px' }}>
              {tools.map(([h, b]) => (
                <div key={h} style={step}>
                  <div style={{ ...stepTitle, marginTop: '0' }}>{h}</div>
                  <div style={stepBody}>{b}</div>
                </div>
              ))}
            </div>
            <p>
              <strong>An assistant for the dashboard.</strong> People kept asking the same questions about what the
              numbers meant. I built an LLM assistant on a 60-question cited FAQ, connected it to live values through
              the dashboard’s own calculation logic, and evaluated it at 65 of 65. I wrote rules for when it should
              decline to interpret a result, and stopped it from quoting a single dollar value per unit of ranking work,
              since that number depends on context. Another team started using it in their own tool, and I moved it into
              source control with tests and rollback docs.
            </p>
            <Call id="mf-tools" />
          </section>
          <section id="mf-rigor" className="cs-sec">
            <span className="cs-eyebrow">Rigor</span>
            <h3>The less visible work.</h3>
            <p>
              A lot of the job was making sure an answer was right before anyone used it. I worked with infrastructure
              engineers, capacity planners, finance partners and launch owners, including following up with around 20
              launch owners one by one.
            </p>
            <ul>
              {rigor.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </section>
          <section id="mf-learn" className="cs-sec">
            <span className="cs-eyebrow">Takeaways</span>
            <h3>What I learned.</h3>
            <ul>
              <li>
                Design the experiment for the analysis you’ll need. Arms that ran months apart cost weeks of adjustment
                work, so I pushed for simultaneous arms next time.
              </li>
              <li>
                A number on a dashboard is a product. It needs tests, backfills, documentation and someone checking it
                still matches the reference.
              </li>
              <li>
                Say what a number isn’t. Most of my writeups spend as much time on what can’t be added together or
                compared as on the result.
              </li>
              <li>Check the code, not the policy. Twice the rule people described wasn’t the rule that was running.</li>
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
