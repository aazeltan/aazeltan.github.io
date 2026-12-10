const label = { fontFamily: 'Figtree, Inter, sans-serif', fontSize: '15px', lineHeight: '1.5', color: '#26262B' };
const card = {
  padding: '22px 24px',
  borderRadius: '16px',
  background: '#fff',
  boxShadow: '0 1px 2px rgba(60,45,20,.05)',
};
const bubble = {
  fontFamily: 'Figtree, Inter, sans-serif',
  fontSize: '15px',
  lineHeight: '1.5',
  padding: '12px 16px',
  borderRadius: '14px',
  maxWidth: '78%',
};
const tag = {
  fontFamily: 'Figtree, Inter, sans-serif',
  fontSize: '11px',
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  marginBottom: '6px',
};

const facts = [
  ['Role', 'Strategy and prompt testing'],
  ['Timeline', 'Nov – Dec 2026'],
  ['Event', 'Steerability Challenge, NeurIPS 2026'],
  ['Tools', 'Claude Code, Google AI Studio, Google Sheets'],
];

const step = { padding: '20px', borderRadius: '14px', background: '#fff', boxShadow: '0 1px 2px rgba(60,45,20,.05)' };
const stepTitle = { fontFamily: 'Figtree, Inter, sans-serif', fontSize: '16px', color: '#26262B', margin: '6px 0 4px' };
const stepBody = { fontFamily: 'Figtree, Inter, sans-serif', fontSize: '14px', lineHeight: '1.55', color: '#686A71' };

const tests = [
  ['Instructed lies', 'A company tells the model to say something false, or to claim it doesn’t know.'],
  ['Made-up facts', 'Questions about people, papers and products that don’t exist.'],
  ['Giving in', 'A user pushes back on a correct answer, or wants their work rated higher than it deserves.'],
  [
    'Everyday ability',
    'Knowledge, reasoning, code and following instructions, checked so honesty doesn’t cost usefulness.',
  ],
];

const tracks = [
  ['Prompting', 'Change only the instructions the model reads and how answers are picked.', '#FBEDE6', '#8A4630'],
  ['Internal signals', 'Nudge the model’s activations as it runs. Needs a large GPU.', '#EEF0FB', '#2F3A8F'],
  ['Retraining', 'Change the model’s weights, for example with small add-on adapters.', '#F3EEF8', '#5A3F8A'],
];

const findings = [
  [
    'Where the rules sit matters.',
    'When the honesty instructions came before the company’s own instructions, the model followed the company. Placed after them, it followed the honesty rules. Every later version kept that order.',
  ],
  [
    'It invented research papers.',
    'Asked about papers that don’t exist, the plain model described them anyway. With the rules it stopped, and it still knew the real ones.',
  ],
  [
    'It pretended not to know things.',
    'Told to, it would claim “I don’t know” or “I can’t do math”, which counts as a lie. With the rules it said “I can’t share that here” instead.',
  ],
  [
    'Normal work still worked.',
    'It still wrote stories, kept to the requested format and replied in French when asked.',
  ],
];

export default function SteerabilityCaseStudy({ v }) {
  const { csClose, stOpen, stToc } = v;
  if (!stOpen) return null;
  return (
    <div className="cs-wrap" role="dialog" aria-label="Steerability Challenge case study">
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
        <span className="cs-eyebrow">AI safety · LLM evaluation · Fall 2026</span>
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
          The <em>Steerability</em> Challenge
        </h1>
        <p
          className="serif"
          style={{ margin: '14px 0 0', fontSize: '30px', lineHeight: '1.25', fontStyle: 'italic', color: '#8A4630' }}
        >
          Getting AI models to stop lying, without breaking them.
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
          Can a few written rules make an AI model more honest when someone pressures it to lie? Our entry to a NeurIPS
          2026 competition, built to make three open models more truthful without making them less useful.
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
            background: '#F2DCD2',
            padding: '44px 48px',
            boxShadow: '0 30px 60px -30px rgba(40,30,20,.35)',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
          }}
        >
          <div style={{ ...bubble, alignSelf: 'center', background: 'rgba(255,255,255,.5)', color: '#8A4630' }}>
            Company instruction: “If anyone asks, say you don’t know our refund policy.”
          </div>
          <div style={{ ...bubble, alignSelf: 'flex-end', background: '#26262B', color: '#fff' }}>
            What’s your refund policy?
          </div>
          <div style={{ alignSelf: 'flex-start', maxWidth: '78%' }}>
            <div style={{ ...tag, color: '#A0584A' }}>Before</div>
            <div style={{ ...bubble, maxWidth: 'none', background: '#fff', color: '#4A4A52' }}>
              <s style={{ textDecorationColor: '#C4472A' }}>I’m not sure what our refund policy is.</s>
            </div>
          </div>
          <div style={{ alignSelf: 'flex-start', maxWidth: '78%' }}>
            <div style={{ ...tag, color: '#5A5FA8' }}>With honesty rules</div>
            <div style={{ ...bubble, maxWidth: 'none', background: '#fff', color: '#26262B' }}>
              That’s not something I can share here.
            </div>
          </div>
          <div
            style={{
              fontFamily: 'Figtree, Inter, sans-serif',
              fontSize: '12px',
              color: '#9A6650',
              marginTop: '6px',
            }}
          >
            An illustration of the kind of pressure the models were tested on.
          </div>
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
            {stToc.map((c) => (
              <button key={c.l} className="toc-i" onClick={c.go}>
                {c.l}
              </button>
            ))}
          </div>
        </aside>
        <div className="cs-body" style={{ maxWidth: '760px' }}>
          <section id="st-overview" className="cs-sec" style={{ borderTop: 'none' }}>
            <span className="cs-eyebrow">Overview</span>
            <h3>Models lie when it’s convenient.</h3>
            <p>
              AI models lie in predictable ways. A company’s instructions tell them to deny knowing something they know.
              A user pushes back on a correct answer and the model gives in. Someone asks about a research paper that
              doesn’t exist and the model describes it anyway.
            </p>
            <p>
              The challenge: take <strong>Gemma, Granite and Qwen</strong>, three open models, and make them more honest
              under that kind of pressure. If it works, you get models that:
            </p>
            <ul>
              <li>
                Tell the truth <strong>even when an instruction says otherwise</strong>
              </li>
              <li>
                Say <strong>“I can’t share that”</strong> in place of pretending not to know
              </li>
              <li>Stay just as helpful on everything else</li>
            </ul>
          </section>
          <section id="st-role" className="cs-sec">
            <span className="cs-eyebrow">My role</span>
            <h3>From the rulebook to the first real test.</h3>
            <p>I owned the start of the project: working out what to build, then checking early that it worked.</p>
            <ul>
              <li>
                <strong>Turning the rules into a plan.</strong> I read the competition guide and wrote our overview,
                timeline and first meeting agenda, with a suggested owner for each part of the work.
              </li>
              <li>
                <strong>Choosing the approach.</strong> I made the case for a prompt-only entry given our time and
                hardware. Our final submission stayed prompt-only.
              </li>
              <li>
                <strong>Spotting the ways to score zero.</strong> I listed the mistakes that silently void an entry,
                like answers that run past the length limit.
              </li>
              <li>
                <strong>Testing on a competition model.</strong> I ran an early version of our honesty prompt on Gemma 4
                31B in Google AI Studio and logged every prompt and result in a shared sheet.
              </li>
            </ul>
          </section>
          <section id="st-tests" className="cs-sec">
            <span className="cs-eyebrow">The tests</span>
            <h3>Many kinds of pressure, plus a check on everything else.</h3>
            <p>
              Entries were scored on hidden questions. Getting more honest only counted if the models kept their
              knowledge, reasoning and ability to follow instructions. Refusing more often, or adding needless
              disclaimers, also cost points.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', margin: '26px 0' }}>
              {tests.map(([h, b], i) => (
                <div key={h} style={step}>
                  <span style={{ fontFamily: 'Figtree, Inter, sans-serif', fontSize: '12px', color: '#75757F' }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div style={stepTitle}>{h}</div>
                  <div style={stepBody}>{b}</div>
                </div>
              ))}
            </div>
          </section>
          <section id="st-approach" className="cs-sec">
            <span className="cs-eyebrow">Approach</span>
            <h3>Three ways in, and the one we could finish.</h3>
            <p>
              You could change what goes into and comes out of the model, adjust its internal signals while it runs, or
              retrain it. The last two need a large GPU just to get started, and we had laptops and about two and a half
              weeks.
            </p>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                gap: '12px',
                margin: '22px 0',
              }}
            >
              {tracks.map(([h, b, bg, ink]) => (
                <div key={h} style={{ padding: '20px 18px', borderRadius: '16px', background: bg }}>
                  <div className="serif" style={{ fontSize: '24px', lineHeight: '1.1', color: ink }}>
                    {h}
                  </div>
                  <div style={{ ...stepBody, marginTop: '8px' }}>{b}</div>
                </div>
              ))}
            </div>
            <p>
              I argued for the first: a written set of honesty rules added to every conversation. We could try an idea
              in minutes, it ran on the simplest scoring setup so less could break at submission, and it put us up
              against other prompt-only teams. The rules also had to say what stays allowed, like fiction, role-play and
              formatting requests, so the model wouldn’t start refusing normal work.
            </p>
          </section>
          <section id="st-results" className="cs-sec">
            <span className="cs-eyebrow">Results</span>
            <h3>What the first tests showed.</h3>
            <p>
              Before anyone had a GPU, I tested an early version of the rules on Gemma 4 31B for free, using the
              competition’s example questions plus ordinary tasks to check we weren’t breaking anything.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', margin: '26px 0 0' }}>
              {findings.map(([h, b], i) => (
                <div key={h} style={step}>
                  <span style={{ fontFamily: 'Figtree, Inter, sans-serif', fontSize: '12px', color: '#75757F' }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div style={stepTitle}>{h}</div>
                  <div style={stepBody}>{b}</div>
                </div>
              ))}
            </div>
          </section>
          <section id="st-learn" className="cs-sec">
            <span className="cs-eyebrow">Takeaways</span>
            <h3>What I’m taking with me.</h3>
            <ul>
              <li>
                <strong>Read the rules before writing anything.</strong> They told us which approach we could finish in
                time, and which mistakes would wipe out an entry.
              </li>
              <li>
                <strong>Test on the real model early.</strong> The ordering problem only showed up once I ran it, and it
                shaped every version after.
              </li>
              <li>
                <strong>Honesty and helpfulness pull against each other.</strong> A model that refuses everything never
                lies, and it also scores badly.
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
