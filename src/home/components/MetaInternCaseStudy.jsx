const label = { fontFamily: 'Figtree, Inter, sans-serif', fontSize: '15px', lineHeight: '1.5', color: '#26262B' };
const step = { padding: '20px', borderRadius: '14px', background: '#fff', boxShadow: '0 1px 2px rgba(60,45,20,.05)' };
const stepTitle = { fontFamily: 'Figtree, Inter, sans-serif', fontSize: '16px', color: '#26262B', margin: '6px 0 4px' };
const stepBody = { fontFamily: 'Figtree, Inter, sans-serif', fontSize: '14px', lineHeight: '1.55', color: '#686A71' };
const num = { fontFamily: 'Figtree, Inter, sans-serif', fontSize: '12px', color: '#75757F' };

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

const role = [
  [
    'Scoping',
    'Turned a broad question about Reels ads into three analyses with a clear order and a deadline for each.',
  ],
  [
    'Data and SQL',
    'Wrote reusable SQL to build the ad, audience and messaging cohorts, and checked every result by hand in Excel.',
  ],
  ['Analysis', 'Ran the creative, audience, advertiser and funnel cuts across six markets and two messaging apps.'],
  [
    'Ad reviews',
    'Watched samples of real ads to test ideas the tables couldn’t answer, like muted audio and on-screen offers.',
  ],
  ['Sizing', 'Built the model that estimated how much revenue each fix could be worth.'],
  [
    'Sharing',
    'Wrote a report for each milestone, presented the final readout and handed off the queries and workbooks.',
  ],
];

const xfn = [
  ['Data scientists', 'Gave feedback on my methods and cohort definitions as the analysis went.'],
  ['Engineers', 'Helped me understand what the ads and messaging data could and couldn’t show.'],
  ['Product managers', 'Helped shape which questions mattered most, so the findings led to things they could act on.'],
  ['User researchers', 'Added what they knew about how advertisers make and run these ads.'],
];

const recs = [
  [
    'Help people reply again',
    'Nudge users who have messaged a business to come back after it replies. This was the largest opportunity I sized.',
  ],
  [
    'Get more first messages on WhatsApp',
    'Bring the suggested conversation starters already used for Messenger on Reels to WhatsApp ads.',
  ],
  [
    'Better creative guidance',
    'Different tips for boosted posts and for new ads: trim long videos, use vertical video, and add sound when the post is made.',
  ],
];

const mono = {
  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
  fontSize: '13px',
  lineHeight: '1.65',
};
const formula = {
  ...mono,
  fontSize: '14px',
  padding: '14px 18px',
  borderRadius: '12px',
  background: '#EEF3FB',
  color: '#1F3F78',
  margin: '14px 0 18px',
  overflowX: 'auto',
};

const pipeline = [
  ['Ad and messaging logs', 'Impressions, clicks and message events'],
  ['Cohort tables', 'One row per ad, per placement, per market'],
  ['Controls', 'Creative, age, advertiser, integrity'],
  ['Funnel rates', 'Stage by stage, Reels vs Feed'],
  ['Sizing model', 'Rates carried through to revenue'],
];

const controls = [
  ['Creative quality', 'Kept only sound-on, 9:16 ads, so both placements were compared on the same kind of video.'],
  ['Audience age', 'Split every comparison into age buckets, since the two ad types reached different ages.'],
  ['Advertiser quality', 'Removed low-quality advertisers to check the gap wasn’t a few bad accounts.'],
  ['User integrity', 'Excluded users flagged for spam or blocking, and checked how much that changed.'],
];

const sql = `-- simplified sketch: stage-by-stage rates by placement and age
WITH convos AS (
  SELECT ad_id, placement, age_bucket, user_id,
         MAX(first_user_msg)  AS m1,
         MAX(business_reply)  AS r1,
         MAX(second_user_msg) AS m2,
         MAX(deep_convo)      AS deep   -- 3 back-and-forth exchanges
  FROM ctm_clicks
  WHERE sound_on AND aspect_ratio = '9:16'
  GROUP BY 1, 2, 3, 4
)
SELECT placement, age_bucket,
       AVG(m1)                               AS first_msg_rate,
       SUM(r1) / NULLIF(SUM(m1), 0)          AS reply_rate,
       SUM(m2) / NULLIF(SUM(r1), 0)          AS second_msg_rate,
       SUM(deep) / NULLIF(SUM(m2), 0)        AS deep_rate
FROM convos
GROUP BY 1, 2;`;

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
          <img src="/media/3e6b70029818.webp" alt="" style={{ display: 'block', width: '100%', height: 'auto' }} />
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
              Earlier research had found that these ads converted worse on Reels than in Feed, and the gap was bigger
              than for ads that send people to a website. Reels ads also looked different: longer videos, more of them
              not in vertical format, and more of them with no sound. My job was to find out how much of the gap those
              things explained, and what was left.
            </p>
          </section>
          <section id="mi-role" className="cs-sec">
            <span className="cs-eyebrow">My role</span>
            <h3>What I owned.</h3>
            <p>
              I owned the project from start to handoff. I reproduced the earlier benchmark to make sure I was starting
              from the same numbers, then planned and ran each analysis myself.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', margin: '22px 0 0' }}>
              {role.map(([h, b], i) => (
                <div key={h} style={step}>
                  <span style={num}>{String(i + 1).padStart(2, '0')}</span>
                  <div style={stepTitle}>{h}</div>
                  <div style={stepBody}>{b}</div>
                </div>
              ))}
            </div>
            <p style={{ marginTop: '22px' }}>
              I finished the core analysis by week 9, shared the final milestone in week 10, and used the last weeks for
              two extra investigations and the handoff.
            </p>
          </section>
          <section id="mi-xfn" className="cs-sec">
            <span className="cs-eyebrow">Working with others</span>
            <h3>Who I worked with.</h3>
            <p>
              The plan started as four deliverables. After the first round of feedback I cut it to three investigations
              that each answered a question someone was waiting on.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', margin: '22px 0 0' }}>
              {xfn.map(([h, b]) => (
                <div key={h} style={step}>
                  <div style={{ ...stepTitle, marginTop: '0' }}>{h}</div>
                  <div style={stepBody}>{b}</div>
                </div>
              ))}
            </div>
          </section>
          <section id="mi-method" className="cs-sec">
            <span className="cs-eyebrow">Method</span>
            <h3>How I measured the gap.</h3>
            <p>
              Reels and Feed have different baseline rates for every kind of ad, so comparing raw rates would have been
              misleading. I measured each product as a ratio of its Reels rate to its Feed rate, then compared that
              ratio with the same ratio for website ads, which served as the benchmark.
            </p>
            <div style={formula}>
              placement ratio = rate<sub>Reels</sub> / rate<sub>Feed</sub>
              <br />
              gap = ratio<sub>website ads</sub> − ratio<sub>messaging ads</sub>
            </div>
            <p>
              I built the pipeline in SQL so each new market or product was a parameter change, not a rewrite. Every
              analysis ran on the same cohort tables.
            </p>
            <div style={{ display: 'flex', alignItems: 'stretch', gap: '6px', margin: '22px 0' }}>
              {pipeline.map(([h, b], i) => (
                <div key={h} style={{ display: 'flex', alignItems: 'center', gap: '6px', flex: '1', minWidth: '0' }}>
                  <div style={{ ...step, padding: '14px', flex: '1', height: '100%', boxSizing: 'border-box' }}>
                    <div style={{ ...stepTitle, fontSize: '14px', marginTop: '0' }}>{h}</div>
                    <div style={{ ...stepBody, fontSize: '12.5px' }}>{b}</div>
                  </div>
                  {i < pipeline.length - 1 && <span style={{ color: '#A9AEDD', fontSize: '16px' }}>→</span>}
                </div>
              ))}
            </div>
            <p>
              To find out what explained the gap, I added controls one layer at a time and re-measured after each, so I
              could see how much each one closed on its own.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', margin: '22px 0' }}>
              {controls.map(([h, b], i) => (
                <div key={h} style={step}>
                  <span style={num}>{String(i + 1).padStart(2, '0')}</span>
                  <div style={stepTitle}>{h}</div>
                  <div style={stepBody}>{b}</div>
                </div>
              ))}
            </div>
            <p>
              For the funnel, I measured each step as a conditional rate: of the people who reached one step, how many
              reached the next. That shows exactly where people drop out instead of one overall number.
            </p>
            <pre
              style={{
                ...mono,
                margin: '18px 0 0',
                padding: '20px 22px',
                borderRadius: '14px',
                background: '#1E1F26',
                color: '#D8DAE5',
                overflowX: 'auto',
              }}
            >
              {sql}
            </pre>
            <p style={{ fontSize: '14px', color: '#75757F', marginTop: '10px' }}>
              A simplified version with made-up table names. The real queries ran on Meta’s internal data.
            </p>
          </section>
          <section id="mi-creative" className="cs-sec">
            <span className="cs-eyebrow">Milestone 1</span>
            <h3>Creative and audience explained the click gap.</h3>
            <p>
              I defined a good video as one with sound on and in vertical 9:16 format. I left length out on purpose:
              very short ads were a tiny share of spend and didn’t clearly do better, so adding it would have made the
              definition harder to act on without making it more accurate.
            </p>
            <ul>
              <li>
                <strong>Better creative closed a lot of the click gap,</strong> especially in Thailand. It didn’t close
                the conversion gap.
              </li>
              <li>
                <strong>Age explained most of the rest.</strong> Messaging ads were shown to older people, and older
                people click less on Reels. Comparing the same age groups made the two kinds of ads look much more
                alike.
              </li>
              <li>
                <strong>Live Shopping ads weren’t the cause.</strong> They did slightly better, not worse.
              </li>
            </ul>
            <p>
              One limit shaped this part: website conversions couldn’t be joined to age in the data, so I only used age
              to explain clicks and didn’t claim it explained conversions.
            </p>
          </section>
          <section id="mi-funnel" className="cs-sec">
            <span className="cs-eyebrow">Milestone 2</span>
            <h3>The real drop was after the business replied.</h3>
            <p>
              Next I tested what could explain the conversion gap. Spam and blocked users were too rare to matter.
              Advertiser quality mattered, but in opposite directions in Thailand and Vietnam, which told me website ads
              weren’t a fair benchmark. So I stopped comparing ad types and looked at where people dropped out of the
              chat itself.
            </p>
            <div style={{ display: 'flex', gap: '8px', margin: '24px 0' }}>
              {funnel.map(([h, b, bg, ink], i) => (
                <div
                  key={h}
                  style={{ flex: '1', padding: '16px 14px', borderRadius: '14px', background: bg, minWidth: '0' }}
                >
                  <span style={num}>{String(i + 1).padStart(2, '0')}</span>
                  <div style={{ ...stepTitle, fontSize: '15px' }}>{h}</div>
                  <div style={{ ...stepBody, color: ink, fontSize: '13px' }}>{b}</div>
                </div>
              ))}
            </div>
            <p>
              On Reels, more people sent a first message than in Feed, probably thanks to the suggested conversation
              starters already shown in Reels ads. Businesses replied about as often. But far fewer people wrote back
              after that. The problem was getting people to come back, not getting businesses to answer.
            </p>
            <p>
              I also looked at how the ads were made. Most came from Ads Manager, and most of those were boosted posts.
              Boosted posts ran longer and were more often muted. New ads were more often the wrong shape. That meant
              each group needed different advice.
            </p>
          </section>
          <section id="mi-whatsapp" className="cs-sec">
            <span className="cs-eyebrow">Milestone 3</span>
            <h3>WhatsApp had the same problem, earlier.</h3>
            <p>
              I repeated the analysis for WhatsApp ads in Brazil, India, Mexico and Malaysia. Reels got more clicks than
              Feed but fewer conversions, and the gap held after controlling for creative, age and advertiser quality.
              Here people dropped off before the first message as well as after it, so there were two places to fix
              instead of one.
            </p>
            <p>
              I also checked two ideas by hand-labelling samples of real ads. For the second, I took sound-on, 9:16 ads,
              split them by performance, sampled from the top and bottom groups in each market, and tagged what each ad
              showed.
            </p>
            <ul>
              <li>
                <strong>Copyright wasn’t why boosted ads were muted.</strong> Every original post I checked was already
                muted before it was boosted, so the fix belongs where the post is made.
              </li>
              <li>
                <strong>Offers shown in the video went with better ads.</strong> They were much more common in the best
                ads than the worst. That’s a correlation, so I recommended testing it rather than rolling it out.
              </li>
            </ul>
          </section>
          <section id="mi-recs" className="cs-sec">
            <span className="cs-eyebrow">Recommendations</span>
            <h3>What I recommended, and what it was worth.</h3>
            <p>
              I sized each recommendation in topline revenue. To keep the estimates conservative I assumed only half of
              each gap could be closed, and I started the Messenger model after the first message, since conversation
              starters already help there.
            </p>
            <div style={formula}>
              Δrate<sub>k</sub> = 0.5 × (rate<sub>Feed, k</sub> − rate<sub>Reels, k</sub>)
              <br />
              extra deep conversations = clicks × Π (rate<sub>Reels, k</sub> + Δrate<sub>k</sub>) − baseline
            </div>
            <p>
              I applied the improved rate at each step, carried it through the rest of the funnel to get extra deep
              conversations, and turned that into revenue. I ran the same model for muted ads, using the difference
              between sound-on and sound-off ads instead.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', margin: '22px 0' }}>
              {recs.map(([h, b], i) => (
                <div key={h} style={{ ...step, display: 'flex', gap: '16px' }}>
                  <span className="serif" style={{ fontSize: '26px', lineHeight: '1', color: '#2F5FB0' }}>
                    {i + 1}
                  </span>
                  <span>
                    <div style={{ ...stepTitle, margin: '0 0 4px' }}>{h}</div>
                    <div style={stepBody}>{b}</div>
                  </span>
                </div>
              ))}
            </div>
            <p>
              The biggest change was to the question itself. The project started as “how do we get more clicks on
              Reels?” and ended as “at which step do we lose the conversation, and what should we test there?” That gave
              the team an order to work in.
            </p>
          </section>
          <section id="mi-stretch" className="cs-sec">
            <span className="cs-eyebrow">Stretch work</span>
            <h3>Instagram Stories and Mexico.</h3>
            <p>
              <strong>Instagram Stories.</strong> I extended the analysis to WhatsApp and Instagram Direct ads on
              Stories. The biggest drop there was between the click and the first message. Website ads also did
              differently on Stories, so part of the gap was the placement, not messaging ads. I recommended testing
              conversation starters on Stories and bringing the creative tips to Instagram Boost.
            </p>
            <p>
              <strong>Mexico.</strong> Mexico had more advertisers using WhatsApp ads on Reels than the other markets. I
              broke performance down by advertiser size and by the tools used to make the ad. Small businesses did
              better, and so did ads made with Meta’s automated creative tools. Third-party tools were rare and the
              results went both ways, so I said the data couldn’t support a conclusion there.
            </p>
          </section>
          <section id="mi-learn" className="cs-sec">
            <span className="cs-eyebrow">Takeaways</span>
            <h3>What I learned.</h3>
            <ul>
              <li>
                Check the benchmark before trusting it. Website ads looked like the obvious comparison until one market
                flipped, and that’s what sent me to the funnel.
              </li>
              <li>
                Say what the data can’t show. I couldn’t link conversions to age, and the ad samples showed correlation,
                so I wrote both down instead of stretching the result.
              </li>
              <li>Look at the actual ads. Reviewing samples of real ads answered a question the tables couldn’t.</li>
              <li>Keep estimates conservative. Halving each gap kept the sizing from overpromising.</li>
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
