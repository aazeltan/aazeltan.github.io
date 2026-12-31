import { useState } from 'react';

const sans = { fontFamily: 'Figtree, Inter, sans-serif' };
const label = { ...sans, fontSize: '15px', lineHeight: '1.5', color: '#26262B' };
const step = { padding: '20px', borderRadius: '14px', background: '#fff', boxShadow: '0 1px 2px rgba(60,45,20,.05)' };
const stepTitle = { ...sans, fontSize: '16px', color: '#26262B', margin: '6px 0 4px' };
const stepBody = { ...sans, fontSize: '14px', lineHeight: '1.55', color: '#686A71' };
const num = { ...sans, fontSize: '12px', color: '#75757F' };

const SITE = 'https://sg-property-price.vercel.app';
const CODE = 'https://github.com/aazeltan/sg-property-price';

const facts = [
  ['Role', 'Independent project: data, model and website'],
  ['Timeline', 'Dec 2026'],
  ['Data', '993,585 HDB resale sales, 1990 to 2026'],
  ['Tools', 'Python, LightGBM, SHAP, FastAPI, Vercel'],
];

const sources = [
  ['data.gov.sg', 'Every HDB resale since 1990, in five files: price, block, size, floor band, flat type and lease.'],
  [
    'OneMap',
    'Singapore’s official map service, which gave me coordinates for the MRT stations and 98% of 10,045 addresses.',
  ],
  ['Wikipedia', 'The opening date of each MRT and LRT station, which the map service doesn’t have.'],
];

const cleaning = [
  [
    'Join five files',
    'The columns changed over the years, so each file is put into one format and checked for missing months.',
  ],
  [
    'Locate every block',
    'I only accepted a map result if both the block number and the road matched, since a near match could be on the wrong street.',
  ],
  [
    'Date the stations',
    'Each sale only counts stations that were open at the time, so a flat sold in 2005 doesn’t get credit for a line that opened in 2020.',
  ],
  [
    'Leave gaps blank',
    'Demolished blocks (1.3% of sales) have no location, so I left those blank instead of guessing.',
  ],
];

const features = [
  ['Location', 'Town, latitude, longitude, distance to the city centre'],
  ['Transport', 'Distance to the nearest station open at the time'],
  ['The flat', 'Flat type, size, model, floor, and how tall the block is'],
  ['Lease', 'Years left out of 99'],
  ['Time', 'Month of sale'],
];

const recipe = [
  ['Measure the market', 'Work out how prices moved each month by comparing sales in the same blocks.'],
  [
    'Remove it from each price',
    'Divide each sale by that month’s market level so that 2018 and 2026 sales can be compared.',
  ],
  ['Train the model', 'LightGBM learns what makes one flat worth more than another, regardless of when it was sold.'],
  ['Add today’s market back', 'Multiply by today’s market level, taken from the last few months.'],
];

const models = [
  ['LightGBM, first version', '3.41%', ''],
  ['XGBoost', '3.40%', 'No real gain'],
  ['LightGBM, bigger trees and block height', '3.32%', ''],
  ['The same, plus the recent market trend', '3.24%', 'Used'],
  ['CatBoost, no pricing rules', '3.20%', 'Breaks the rules'],
  ['CatBoost, with pricing rules', '3.50%', 'Worse'],
];

const methods = [
  ['My model', 3.55, '3.55%', '$23.9k'],
  ['Recent sales in the same block', 5.5, '5.5%', '$37.6k'],
  ['Linear model', 7.65, '7.7%', '$52.9k'],
];

const drivers = [
  ['Size and flat type', 105],
  ['Location', 75],
  ['Lease left', 51],
  ['Floor level', 30],
  ['Distance to MRT', 17],
  ['Flat model', 16],
  ['Recent demand', 7],
];

const tradeoffs = [
  [
    'Adding pricing rules',
    'I set a rule that a bigger, higher or longer-lease flat never costs less when everything else is the same. The model scores slightly better without it, but it sometimes says a higher floor is worth less, which would make it hard to trust.',
    '3.24% error with the rule, 3.20% without',
  ],
  [
    'Splitting the data by date',
    'If I split the sales at random, the model could learn from a neighbour’s sale the following month. Splitting by date gives a worse score but is closer to how the model would be used.',
    '3.24% by date, 3.13% at random',
  ],
  [
    'Training on sales since 2017',
    'Buyers valued flats differently in the 1990s, so the model only learns from the 247,382 sales since 2017. I picked that year by judgement and checked it afterwards. The older sales are still used in the price history map.',
    'It made little difference: 3.27% starting in 2012, 3.24% in 2017, 3.22% in 2021',
  ],
  [
    'Showing a range',
    'Two near-identical flats can sell for different prices, so each estimate comes with a range that should include the real price about 80% of the time.',
    'It did 77% of the time in 2026, so it’s slightly too narrow',
  ],
  [
    'Working out prices in advance',
    'The site looks up prices I’ve already calculated, so it loads right away instead of waiting for a server to start. Flat sizes in between are estimated from three stored ones.',
    '0.04% from the live model on average, 6% at worst, over 3,000 sales',
  ],
];

const dropped = [
  ['Distance to primary schools', 'no change, even for popular schools, since the coordinates already cover it.'],
  ['Recent sales nearby', 'almost no difference to the error.'],
  ['A separate trend for each town', 'no better than using one trend for the whole market.'],
];

const screens = [
  [
    'Reasons and outlook',
    '/media/hdb-reasons.webp',
    'Why the flat is worth $505k, starting from the $634k average flat, then prices in 5 and 10 years with weak to strong ranges',
    'How this flat compares with the average one, and what it could be worth in 5 and 10 years.',
  ],
  [
    'Profit calculator',
    '/media/hdb-profit.webp',
    'The profit calculator: sell for $619k to get your money back after 10 years, with sliders for price, years and loan rate',
    'The sale price needed to get your money back, after interest, stamp duty and fees.',
  ],
  [
    'Price map',
    '/media/hdb-map.webp',
    'Map of Singapore coloured by how much 4-room flat prices grew in each town since 2016',
    'Growth in each town since 1990, comparing the same flats over time.',
  ],
];

const panel = { background: '#fff', borderRadius: '14px', boxShadow: '0 1px 2px rgba(60,45,20,.05)' };

function Cards({ items, numbered }) {
  return (
    <div className="hdb-g2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', margin: '26px 0' }}>
      {items.map(([h, b], i) => (
        <div key={h} style={step}>
          {numbered && <span style={num}>{String(i + 1).padStart(2, '0')}</span>}
          <div style={{ ...stepTitle, marginTop: numbered ? '6px' : '0' }}>{h}</div>
          <div style={stepBody}>{b}</div>
        </div>
      ))}
    </div>
  );
}

// A two-column list: a short name, then what it is.
function Rows({ items }) {
  return (
    <dl style={{ ...panel, margin: '26px 0', padding: '4px 20px' }}>
      {items.map(([k, b], i) => (
        <div key={k} className="hdb-row" style={{ borderTop: i ? '1px solid #F1EDE7' : 'none' }}>
          <dt style={{ ...sans, fontSize: '15px', fontWeight: 500, color: '#26262B' }}>{k}</dt>
          <dd style={{ ...stepBody, margin: '0', fontSize: '15px' }}>{b}</dd>
        </div>
      ))}
    </dl>
  );
}

// Horizontal bars, all from zero, each with its value written next to it.
function Bars({ title, items, max, caption, highlight }) {
  return (
    <figure style={{ margin: '26px 0' }}>
      <div style={{ ...panel, padding: '20px' }}>
        <div style={{ ...sans, fontSize: '15px', fontWeight: 500, color: '#26262B', marginBottom: '14px' }}>
          {title}
        </div>
        {items.map(([name, value, text], i) => (
          <div key={name} className="hdb-bar">
            <span style={{ ...sans, fontSize: '14px', lineHeight: '1.35', color: '#3A3A40' }}>{name}</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: '0' }}>
              <span
                aria-hidden="true"
                style={{
                  width: `${(value / max) * 72}%`,
                  height: '14px',
                  borderRadius: '0 4px 4px 0',
                  background: highlight && i ? '#A9BCCB' : '#2F5F8A',
                }}
              />
              <span style={{ ...sans, fontSize: '14px', color: '#26262B', whiteSpace: 'nowrap' }}>{text}</span>
            </span>
          </div>
        ))}
      </div>
      <figcaption style={{ ...sans, fontSize: '13px', lineHeight: '1.5', color: '#75757F', marginTop: '10px' }}>
        {caption}
      </figcaption>
    </figure>
  );
}

// The app screenshots, one at a time, so they don't push the write-up down the page.
function Screens() {
  const [at, setAt] = useState(0);
  const [, src, alt, caption] = screens[at];
  return (
    <figure style={{ margin: '26px 0 0' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '14px' }}>
        {screens.map(([name], i) => (
          <button
            key={name}
            type="button"
            aria-pressed={i === at}
            onClick={() => setAt(i)}
            style={{
              ...sans,
              fontSize: '14px',
              padding: '9px 16px',
              borderRadius: '999px',
              border: `1px solid ${i === at ? '#1C1C21' : '#E4DED8'}`,
              background: i === at ? '#1C1C21' : '#fff',
              color: i === at ? '#fff' : '#26262B',
            }}
          >
            {name}
          </button>
        ))}
      </div>
      <div style={{ ...panel, padding: '14px' }}>
        <img
          src={src}
          alt={alt}
          style={{
            display: 'block',
            width: '100%',
            aspectRatio: '16 / 10',
            objectFit: 'contain',
            objectPosition: 'top',
          }}
        />
      </div>
      <figcaption style={{ ...sans, fontSize: '14px', lineHeight: '1.5', color: '#686A71', marginTop: '10px' }}>
        {caption}
      </figcaption>
    </figure>
  );
}

function OutLink({ href, children, solid }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        ...sans,
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        fontSize: '15px',
        padding: '10px 18px',
        borderRadius: '999px',
        textDecoration: 'none',
        border: '1px solid #1C1C21',
        background: solid ? '#1C1C21' : 'transparent',
        color: solid ? '#fff' : '#1C1C21',
      }}
    >
      {children} <span aria-hidden="true">↗</span>
    </a>
  );
}

// Narrow screens: stack the grids and drop the contents column.
const css = `
.hdb-cs .hdb-row { display: grid; grid-template-columns: 140px minmax(0, 1fr); gap: 20px; padding: 14px 0; }
.hdb-cs .hdb-bar { display: grid; grid-template-columns: 170px minmax(0, 1fr); gap: 16px; align-items: center; padding: 7px 0; }
@media (max-width: 760px) {
  .hdb-cs .hdb-h1 { font-size: 44px !important; }
  .hdb-cs .hdb-sub { font-size: 22px !important; }
  .hdb-cs .hdb-intro { font-size: 17px !important; }
  .hdb-cs .hdb-facts { grid-template-columns: 1fr 1fr !important; }
  .hdb-cs .hdb-g2, .hdb-cs .hdb-g3 { grid-template-columns: 1fr !important; }
  .hdb-cs .hdb-layout { grid-template-columns: minmax(0, 1fr) !important; gap: 0 !important; }
  .hdb-cs .hdb-toc { display: none; }
  .hdb-cs .hdb-row { grid-template-columns: minmax(0, 1fr); gap: 4px; }
  .hdb-cs .hdb-bar { grid-template-columns: minmax(0, 1fr); gap: 4px; }
  .hdb-cs .hdb-hero { padding: 16px !important; }
}
`;

export default function HdbCaseStudy({ v }) {
  const { csClose, hdbOpen, hdbToc } = v;
  if (!hdbOpen) return null;
  const th = { ...sans, fontSize: '12px', fontWeight: 500, color: '#75757F', textAlign: 'right', padding: '10px 12px' };
  const td = { ...sans, fontSize: '14px', color: '#3A3A40', textAlign: 'right', padding: '10px 12px' };
  return (
    <div className="cs-wrap hdb-cs" role="dialog" aria-label="Singapore Flat Price Predictor case study">
      <style>{css}</style>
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
        <span className="cs-eyebrow">Machine learning · Web app · Dec 2026</span>
        <h1
          className="serif hdb-h1"
          style={{
            margin: '0',
            fontSize: '68px',
            lineHeight: '1.04',
            letterSpacing: '-0.03em',
            color: '#1C1C21',
            maxWidth: '920px',
          }}
        >
          Singapore <em>Flat Price</em> Predictor
        </h1>
        <p
          className="serif hdb-sub"
          style={{ margin: '14px 0 0', fontSize: '30px', lineHeight: '1.25', fontStyle: 'italic', color: '#2F5F8A' }}
        >
          What is this HDB flat worth, and why?
        </p>
        <p
          className="hdb-intro"
          style={{
            margin: '26px 0 0',
            ...sans,
            fontSize: '20px',
            lineHeight: '1.55',
            color: '#58585F',
            maxWidth: '700px',
          }}
        >
          A website that prices any HDB resale flat and explains the price in dollars. This page covers how I built the
          model behind it, where the data came from and the trade-offs I made along the way.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '28px' }}>
          <OutLink href={SITE} solid>
            Open the live site
          </OutLink>
          <OutLink href={CODE}>Code on GitHub</OutLink>
        </div>
        <div
          className="hdb-facts"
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
          className="hdb-hero"
          style={{
            marginTop: '48px',
            borderRadius: '20px',
            background: '#DCE6EE',
            padding: '48px 64px',
            boxShadow: '0 30px 60px -30px rgba(40,30,20,.35)',
          }}
        >
          <div style={{ borderRadius: '12px', overflow: 'hidden', background: '#fff' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '11px 14px',
                background: '#FBF8F4',
                borderBottom: '1px solid #EFE7DF',
              }}
            >
              {['#E8A598', '#EED49A', '#B9D1A8'].map((c) => (
                <span key={c} style={{ width: '9px', height: '9px', borderRadius: '50%', background: c }} />
              ))}
              <span style={{ marginLeft: '14px', ...sans, fontSize: '12px', color: '#8A7F78' }}>
                sg-property-price.vercel.app
              </span>
            </div>
            <img
              src="/media/hdb-price.webp"
              alt="The site: dropdowns for a 4 room flat on the left, and its price of $505k with a likely range and reasons on the right"
              style={{ display: 'block', width: '100%', height: 'auto' }}
            />
          </div>
        </div>
      </div>
      <div
        className="hdb-layout"
        style={{
          maxWidth: '1120px',
          margin: '0 auto',
          padding: '0 24px 120px',
          display: 'grid',
          gridTemplateColumns: '200px minmax(0, 1fr)',
          gap: '72px',
        }}
      >
        <aside className="hdb-toc">
          <div style={{ position: 'sticky', top: '100px', paddingTop: '56px' }}>
            <span className="cs-eyebrow">Contents</span>
            {hdbToc.map((c) => (
              <button key={c.l} className="toc-i" onClick={c.go}>
                {c.l}
              </button>
            ))}
          </div>
        </aside>
        <div className="cs-body" style={{ maxWidth: '720px', minWidth: '0' }}>
          <section id="hdb-overview" className="cs-sec" style={{ borderTop: 'none' }}>
            <span className="cs-eyebrow">Overview</span>
            <h3>Why I built it</h3>
            <p>
              Most people in Singapore live in HDB flats, which owners can resell. When you see an asking price, though,
              it’s hard to tell whether it’s fair or what it’s based on.
            </p>
            <p>
              Every resale since 1990 is public, so I wanted to see if I could train a model to price any flat and
              explain how it got there.
            </p>
          </section>
          <section id="hdb-data" className="cs-sec">
            <span className="cs-eyebrow">Data</span>
            <h3>Where the data came from</h3>
            <p>I used 993,585 sales from 1990 to 2026, along with map and station data.</p>
            <Rows items={sources} />
            <p>
              Most of the work was getting these sources to line up, and making sure the model only used information
              that was available when each flat was sold.
            </p>
            <Cards items={cleaning} numbered />
            <p>
              I also kept 319 rows that look like duplicates, because two identical flats in the same block can sell for
              the same price in the same month.
            </p>
          </section>
          <section id="hdb-features" className="cs-sec">
            <span className="cs-eyebrow">Features</span>
            <h3>What the model looks at</h3>
            <p>I picked 12 features that are known to affect HDB prices and that I could look up for any flat.</p>
            <Rows items={features} />
            <p>
              I left out price per square foot on purpose. It’s calculated from the price, so including it would give
              the model the answer and make the test score meaningless.
            </p>
          </section>
          <section id="hdb-approach" className="cs-sec">
            <span className="cs-eyebrow">Approach</span>
            <h3>Separating the flat from the market</h3>
            <p>
              Tree models can’t predict a price higher than any they were trained on, which is a problem when prices
              keep rising. To get around that, the model learns how much a flat is worth compared with others, and I
              adjust for how high the market is today.
            </p>
            <Cards items={recipe} numbered />
            <p>
              Two more models learn the low and high ends of the range. The latest 3 months are held back from them,
              then used to check how much wider the range needs to be.
            </p>
          </section>
          <section id="hdb-choosing" className="cs-sec">
            <span className="cs-eyebrow">Choosing the model</span>
            <h3>Why I went with LightGBM</h3>
            <p>
              Some features matter more in combination, like a high floor being worth more in the city, and tree models
              can pick that up without being told. I compared three libraries on 2025 sales.
            </p>
            <div style={{ ...panel, overflowX: 'auto', margin: '26px 0', padding: '6px 8px' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #EEEAE4' }}>
                    <th style={{ ...th, textAlign: 'left' }}>Version</th>
                    <th style={th}>Average error</th>
                    <th style={th}>Verdict</th>
                  </tr>
                </thead>
                <tbody>
                  {models.map(([name, err, note]) => {
                    const on = note === 'Used';
                    const cell = { ...td, fontWeight: on ? 600 : 400, color: on ? '#1C1C21' : '#3A3A40' };
                    return (
                      <tr key={name} style={{ borderBottom: '1px solid #F4F1EC', background: on ? '#EEF3F8' : 'none' }}>
                        <td style={{ ...cell, textAlign: 'left' }}>{name}</td>
                        <td style={cell}>{err}</td>
                        <td style={cell}>{note}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p>
              CatBoost was 0.04 points better, but only without my pricing rules, and it took about 6 times longer to
              train. I stayed with LightGBM because it was quick to train, worked with the rules and has the
              explanations built in.
            </p>
            <p>I also tried adding more information, but none of it helped enough to keep:</p>
            <ul>
              {dropped.map(([h, b]) => (
                <li key={h}>
                  <strong>{h}:</strong> {b}
                </li>
              ))}
            </ul>
          </section>
          <section id="hdb-testing" className="cs-sec">
            <span className="cs-eyebrow">Testing</span>
            <h3>How I tested it</h3>
            <p>
              I tested the model the way it would be used in practice. It trains on everything up to a certain date,
              predicts the next 3 months, then moves forward and repeats this for a full year.
            </p>
            <ul>
              <li>I used 2025 sales to choose between options and kept 2026 for the final score.</li>
              <li>
                I scored the 2026 sales twice, once for an early version and once for this one, but never used them to
                pick between options.
              </li>
              <li>
                I compared the model with two baselines. One is a simple linear model, and the other is what a careful
                buyer might do by hand, which is look at recent sales in the same block.
              </li>
            </ul>
          </section>
          <section id="hdb-results" className="cs-sec">
            <span className="cs-eyebrow">Results</span>
            <h3>How it did</h3>
            <div
              className="hdb-g3"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                gap: '14px',
                margin: '8px 0 28px',
              }}
            >
              {[
                ['3.55%', 'average error on 2026 sales', '#EEF0FB', '#2F3A8F', '#5B6290'],
                ['35%', 'lower error than recent sales in the same block', '#FBEDE6', '#8A4630', '#8F5A45'],
                ['96%', 'of estimates within 10% of the real price', '#F3EEF8', '#5A3F8A', '#6E5994'],
              ].map(([n, t, bg, ink, soft]) => (
                <div key={n} style={{ padding: '22px 20px', borderRadius: '16px', background: bg }}>
                  <div className="serif" style={{ fontSize: '44px', lineHeight: '1', color: ink }}>
                    {n}
                  </div>
                  <div style={{ ...sans, fontSize: '13px', lineHeight: '1.45', color: soft, marginTop: '10px' }}>
                    {t}
                  </div>
                </div>
              ))}
            </div>
            <Bars
              title="Average error, lower is better"
              max={7.65}
              highlight
              items={methods.map(([n, x, pct, usd]) => [n, x, `${pct} · ${usd}`])}
              caption="Tested on all 25,316 sales in 2026, each priced using only earlier sales."
            />
            <p>
              I don’t think there’s much more accuracy to get out of this data. Near-identical flats sold in the same
              quarter differ in price by about 3.4%, which means even a perfect model would be off by roughly 2.5%.
            </p>
            <Bars
              title="What moves a price most"
              max={105}
              items={drivers.map(([n, x]) => [n, x, `$${x}k`])}
              caption="Average size of each effect, up or down, compared with the average flat. These are SHAP values from 6,000 sales in 2026, so they show how the model works but don’t prove what causes prices."
            />
          </section>
          <section id="hdb-tradeoffs" className="cs-sec">
            <span className="cs-eyebrow">Tradeoffs</span>
            <h3>Trade-offs I made</h3>
            <p>Most of these choices had a downside, so I measured how much they cost where I could.</p>
            <div style={{ display: 'grid', gap: '14px', margin: '26px 0 0' }}>
              {tradeoffs.map(([h, b, cost]) => (
                <div key={h} style={{ ...step, padding: '22px' }}>
                  <div style={{ ...stepTitle, marginTop: '0', fontWeight: 500 }}>{h}</div>
                  <div style={{ ...stepBody, fontSize: '15px' }}>{b}</div>
                  <div
                    style={{
                      ...sans,
                      display: 'inline-block',
                      marginTop: '12px',
                      padding: '5px 12px',
                      borderRadius: '8px',
                      background: '#EEF3F8',
                      fontSize: '13px',
                      lineHeight: '1.45',
                      color: '#2F5F8A',
                    }}
                  >
                    {cost}
                  </div>
                </div>
              ))}
            </div>
          </section>
          <section id="hdb-product" className="cs-sec">
            <span className="cs-eyebrow">The product</span>
            <h3>The website</h3>
            <p>
              My first version was a Streamlit app, but its free host puts it to sleep when nobody visits. I built a
              second site that looks up prices worked out in advance, so it loads right away.
            </p>
            <p>
              Earlier versions could also read pasted ads and replay past policies, but there was too much going on and
              it got confusing. I simplified it to dropdowns on one side and the answer on the other.
            </p>
            <Screens />
          </section>
          <section id="hdb-learn" className="cs-sec">
            <span className="cs-eyebrow">Takeaways</span>
            <h3>What I learned</h3>
            <ul>
              <li>
                Switching libraries made almost no difference. What helped was using bigger trees, adding block height
                and including the recent market trend, which took the error from 3.41% to 3.24%.
              </li>
              <li>
                It’s easy to let information from the future slip into the training data. I had to be careful with dates
                for the stations, the market level and the test split.
              </li>
              <li>
                Working out roughly how low the error could go helped me decide when to stop tuning, since only new
                information would have helped after that.
              </li>
              <li>
                How a site is hosted affects how you build it. For this one, loading quickly mattered more than
                calculating each price live.
              </li>
            </ul>
          </section>
          <section id="hdb-limits" className="cs-sec">
            <span className="cs-eyebrow">Limits</span>
            <h3>What it can’t do</h3>
            <ul>
              <li>It only covers HDB resale flats, so condos and landed homes aren’t included.</li>
              <li>
                It doesn’t know about renovation, views or the condition of the flat, because those aren’t in the data.
              </li>
              <li>It’s less accurate for blocks where nothing has sold before, with an average error of about 5.3%.</li>
              <li>
                The 5 and 10 year outlook is only a rough guide, since nobody can predict the market that far ahead.
              </li>
            </ul>
          </section>
          <section id="hdb-links" className="cs-sec">
            <span className="cs-eyebrow">Code</span>
            <h3>Code and website</h3>
            <p>The code, tests and a longer write-up of every choice are on GitHub.</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '18px' }}>
              <OutLink href={SITE} solid>
                Open the live site
              </OutLink>
              <OutLink href={CODE}>Code on GitHub</OutLink>
            </div>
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
