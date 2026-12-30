const sans = { fontFamily: 'Figtree, Inter, sans-serif' };
const label = { ...sans, fontSize: '15px', lineHeight: '1.5', color: '#26262B' };
const step = { padding: '20px', borderRadius: '14px', background: '#fff', boxShadow: '0 1px 2px rgba(60,45,20,.05)' };
const stepTitle = { ...sans, fontSize: '16px', color: '#26262B', margin: '6px 0 4px' };
const stepBody = { ...sans, fontSize: '14px', lineHeight: '1.55', color: '#686A71' };
const num = { ...sans, fontSize: '12px', color: '#75757F' };

const SITE = 'https://sg-property-price.vercel.app';
const CODE = 'https://github.com/aazeltan/sg-property-price';

const facts = [
  ['Role', 'Independent project'],
  ['Timeline', 'Dec 2026'],
  ['Data', '993,585 HDB resale sales, 1990 to 2026'],
  ['Tools', 'Python, LightGBM, SHAP, FastAPI, Vercel'],
];

const features = [
  ['Today’s price', 'An estimate with a likely range, and the reasons in dollars.'],
  ['Paste a listing', 'Compares the asking price with the estimate.'],
  ['5 and 10 year outlook', 'Weak, middle and strong cases, shown as a range, never one number.'],
  ['Policy “what if”', 'Replays real periods, like the 2013 cooling measures. Scenarios, not forecasts.'],
  ['Profit calculator', 'What you need to sell for, after loan interest, stamp duty and fees.'],
  ['Price history map', 'Growth across the island since 1990, comparing the same flats over time.'],
];

const results = [
  ['My model (LightGBM)', '3.55%', '$23.9k', '96%'],
  ['Recent sales in the same block', '5.5%', '$37.6k', '86%'],
  ['Linear model', '7.7%', '$52.9k', '71%'],
];

const dropped = [
  ['XGBoost', 'Scored about the same as LightGBM, so the first choice stayed.'],
  ['Distance to primary schools', 'The flat’s location already covers it.'],
  ['Recent nearby sales', 'Made no real difference to the error.'],
  ['New flat supply', 'Did not reliably improve the 5 and 10 year outlook on past years.'],
];

function Figure({ src, alt, caption }) {
  return (
    <figure style={{ margin: '26px 0 8px' }}>
      <div
        style={{
          borderRadius: '16px',
          overflow: 'hidden',
          background: '#fff',
          padding: '14px',
          boxShadow: '0 1px 2px rgba(60,45,20,.05)',
        }}
      >
        <img src={src} alt={alt} loading="lazy" style={{ display: 'block', width: '100%', height: 'auto' }} />
      </div>
      {caption && (
        <figcaption style={{ ...sans, fontSize: '13px', color: '#8A8A92', marginTop: '10px' }}>{caption}</figcaption>
      )}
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
@media (max-width: 760px) {
  .hdb-cs .hdb-h1 { font-size: 44px !important; }
  .hdb-cs .hdb-sub { font-size: 22px !important; }
  .hdb-cs .hdb-intro { font-size: 17px !important; }
  .hdb-cs .hdb-facts { grid-template-columns: 1fr 1fr !important; }
  .hdb-cs .hdb-g2, .hdb-cs .hdb-g3 { grid-template-columns: 1fr !important; }
  .hdb-cs .hdb-layout { grid-template-columns: minmax(0, 1fr) !important; gap: 0 !important; }
  .hdb-cs .hdb-toc { display: none; }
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
          A website that prices any HDB resale flat, explains the price in dollars, and shows where it could go in 5 and
          10 years. It is trained on every resale since 1990.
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
              alt="The site pricing a 4 room flat at $505k, with a likely range and the reasons in dollars"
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
        <div className="cs-body" style={{ maxWidth: '760px', minWidth: '0' }}>
          <section id="hdb-problem" className="cs-sec" style={{ borderTop: 'none' }}>
            <span className="cs-eyebrow">The problem</span>
            <h3>Is this asking price fair?</h3>
            <p>
              Most people in Singapore live in HDB flats, and owners can resell them. Buyers and sellers see an asking
              price, but they can’t easily tell if it’s fair, or why it’s that number.
            </p>
            <p>
              Every resale since 1990 is public, so the answer is in the data. It just isn’t easy to read. This site
              turns it into a price for one flat, with the reasons.
            </p>
          </section>
          <section id="hdb-what" className="cs-sec">
            <span className="cs-eyebrow">What it does</span>
            <h3>One flat, six ways to look at it.</h3>
            <div
              className="hdb-g2"
              style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', margin: '24px 0' }}
            >
              {features.map(([h, b], i) => (
                <div key={h} style={step}>
                  <span style={num}>{String(i + 1).padStart(2, '0')}</span>
                  <div style={stepTitle}>{h}</div>
                  <div style={stepBody}>{b}</div>
                </div>
              ))}
            </div>
            <p>
              Paste a listing and it picks out the block, floor, size and asking price, asks about anything missing, and
              says how far the asking price is from the estimate.
            </p>
            <Figure
              src="/media/hdb-listing.webp"
              alt="A pasted listing asking $520k, read into the form and priced at $505k, with the asking price 3% above the estimate"
              caption="The site’s own example listing. The asking price is 3% above the estimate, inside the likely range."
            />
            <p>
              The outlook never gives one number. It shows a weak, middle and strong case, and the shaded range is the
              part to trust.
            </p>
            <Figure
              src="/media/hdb-outlook.webp"
              alt="Chart of the flat’s possible price over 10 years, with a widening shaded range and past sales as dots"
            />
            <Figure
              src="/media/hdb-profit.webp"
              alt="The profit calculator: sell for $736k to get your money back after 10 years, with sliders for price, loan and years"
              caption="The profit calculator works out the sale price needed to get your money back, or to beat leaving it in savings."
            />
            <Figure
              src="/media/hdb-map.webp"
              alt="Map of Singapore coloured by how much 4-room flat prices grew in each town since 2016"
            />
          </section>
          <section id="hdb-data" className="cs-sec">
            <span className="cs-eyebrow">The data</span>
            <h3>Every resale since 1990.</h3>
            <p>
              993,585 HDB resale sales from January 1990 to December 2026, from data.gov.sg. Each one is joined to its
              block’s location and to the nearest MRT station.
            </p>
            <ul>
              <li>
                <strong>No peeking at the future.</strong> A station only counts if it was open when the flat was sold.
                A flat sold in 2005 doesn’t get credit for a line that opened in 2020.
              </li>
              <li>
                <strong>No giving away the answer.</strong> Price per square foot is in the data for charts, but it is
                never a model input. Price is just price per square foot times size.
              </li>
            </ul>
          </section>
          <section id="hdb-model" className="cs-sec">
            <span className="cs-eyebrow">The model</span>
            <h3>LightGBM, with SHAP for the reasons.</h3>
            <p>
              The price comes from LightGBM, a tree model. SHAP splits each price into dollar amounts for location,
              distance to MRT, size, lease left, floor and so on. These explain what the model did. They don’t prove
              what causes prices.
            </p>
            <p>
              Tree models can’t predict prices higher than any they have seen, so the market trend is taken out before
              training and added back at the end.
            </p>
            <p>
              To test it the way it would be used, I took the latest 12 months of sales, then retrained every 3 months
              on earlier sales only and predicted the next 3. Design choices were made on 2025 sales, so the 2026 test
              wasn’t used to tune anything.
            </p>
          </section>
          <section id="hdb-results" className="cs-sec">
            <span className="cs-eyebrow">Results</span>
            <h3>3.55% average error.</h3>
            <p>Tested on all 25,316 sales in 2026, each priced using only earlier sales.</p>
            <div
              style={{
                overflowX: 'auto',
                margin: '22px 0',
                background: '#fff',
                borderRadius: '14px',
                padding: '6px 8px',
              }}
            >
              <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '460px' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #EEEAE4' }}>
                    <th style={{ ...th, textAlign: 'left' }}>Method</th>
                    <th style={th}>Average error</th>
                    <th style={th}>In dollars</th>
                    <th style={th}>Within 10%</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((r, j) => (
                    <tr key={r[0]} style={{ borderBottom: '1px solid #F4F1EC' }}>
                      {r.map((c, i) => (
                        <td
                          key={i}
                          style={{
                            ...td,
                            textAlign: i ? 'right' : 'left',
                            fontWeight: j === 0 ? 500 : 400,
                            color: j === 0 ? '#1C1C21' : '#3A3A40',
                          }}
                        >
                          {c}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul>
              <li>
                <strong>Better than the obvious shortcut.</strong> Compared with going by recent sales in the same
                block, the model’s error is about a third lower.
              </li>
              <li>
                <strong>The range is honest.</strong> It aims to contain the real price 80% of the time. In 2026 it did
                77% of the time.
              </li>
              <li>
                <strong>There is a floor.</strong> Near-identical flats sold in the same quarter differ by about 3.4%,
                so even a perfect model would be off by roughly 2.5%.
              </li>
            </ul>
          </section>
          <section id="hdb-dropped" className="cs-sec">
            <span className="cs-eyebrow">What I tried and dropped</span>
            <h3>Ideas that didn’t earn their place.</h3>
            <p>Each was tested on 2025 sales. None reliably improved results, so the simpler model stayed.</p>
            <div
              className="hdb-g2"
              style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', margin: '22px 0 0' }}
            >
              {dropped.map(([h, b]) => (
                <div key={h} style={step}>
                  <div style={{ ...stepTitle, marginTop: '0' }}>{h}</div>
                  <div style={stepBody}>{b}</div>
                </div>
              ))}
            </div>
          </section>
          <section id="hdb-eng" className="cs-sec">
            <span className="cs-eyebrow">Engineering</span>
            <h3>A site that never sleeps.</h3>
            <p>
              The first version was a Streamlit app. Its free host puts it to sleep when nobody visits, so the next
              visitor waited for it to wake up.
            </p>
            <div
              className="hdb-g3"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                gap: '12px',
                margin: '22px 0',
              }}
            >
              {[
                [
                  'Prices stored in advance',
                  'A second site with no server. Every block, flat type and floor is priced ahead of time, so the page opens at once.',
                  '#E4ECF7',
                  '#2A5DA8',
                ],
                [
                  'Live where it has to be',
                  'Pasted listings can’t be priced ahead, so a small Vercel Python function runs the model on demand.',
                  '#FBE9DE',
                  '#A4501F',
                ],
                [
                  'Tests keep them in step',
                  'Some sums run in the browser as well as in Python. Automated tests check both give the same numbers.',
                  '#E0F1EA',
                  '#22735A',
                ],
              ].map(([h, b, bg, ink]) => (
                <div key={h} style={{ padding: '20px 18px', borderRadius: '16px', background: bg }}>
                  <div className="serif" style={{ fontSize: '22px', lineHeight: '1.15', color: ink }}>
                    {h}
                  </div>
                  <div style={{ ...stepBody, marginTop: '8px' }}>{b}</div>
                </div>
              ))}
            </div>
            <p>
              The live function had to fit Vercel’s size limit, so it leaves out libraries that only training needs.
              Tests check that prices don’t change without them.
            </p>
          </section>
          <section id="hdb-limits" className="cs-sec">
            <span className="cs-eyebrow">Limits</span>
            <h3>What it can’t do.</h3>
            <ul>
              <li>
                <strong>HDB resale flats only.</strong> Not condos or landed homes.
              </li>
              <li>
                <strong>It can’t see inside the flat.</strong> Renovation and condition aren’t in the data.
              </li>
              <li>
                <strong>New blocks are harder.</strong> Blocks with no past sales are less accurate, about 5.3% error.
              </li>
              <li>
                <strong>The listing reader is simple.</strong> It uses text patterns, not AI, and fully read 45% of my
                test listings.
              </li>
              <li>
                <strong>The outlook is not a promise.</strong> It is a range of scenarios. Nobody can predict the market
                10 years out.
              </li>
            </ul>
          </section>
          <section id="hdb-links" className="cs-sec">
            <span className="cs-eyebrow">Try it</span>
            <h3>Price a flat yourself.</h3>
            <p>
              The site is free and opens at once. The code, tests and a longer write-up of every choice are on GitHub.
            </p>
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
