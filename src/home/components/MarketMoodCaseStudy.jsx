export default function MarketMoodCaseStudy({ v }) {
  const { csClose, csOpen, slCount, slNext, slNo, slPrev, slSrc, slThumbs, toc } = v;
  return (
    <>
      {csOpen && (
        <div className="cs-wrap" role="dialog" aria-label="Financial Prediction from Market Mood case study">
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
              </button>{' '}
              <span className="script" style={{ fontSize: '14px', color: '#686A71' }}>
                case study
              </span>
            </div>
          </div>
          <div style={{ maxWidth: '1120px', margin: '0 auto', padding: '72px 24px 40px' }}>
            <span className="cs-eyebrow">Machine learning · NLP · Fall 2025</span>
            <h1
              className="serif"
              style={{
                margin: '0',
                fontSize: '68px',
                lineHeight: '1.04',
                letterSpacing: '-0.03em',
                color: '#1C1C21',
                maxWidth: '900px',
              }}
            >
              Financial Prediction from <em>Market Mood</em>
            </h1>
            <p
              className="serif"
              style={{
                margin: '14px 0 0',
                fontSize: '30px',
                lineHeight: '1.25',
                fontStyle: 'italic',
                color: '#8A4630',
              }}
            >
              Predicting where the S&amp;P 500 opens tomorrow from today’s news.
            </p>
            <p
              style={{
                margin: '26px 0 0',
                fontFamily: 'Figtree, Inter, sans-serif',
                fontSize: '20px',
                lineHeight: '1.55',
                color: '#58585F',
                maxWidth: '680px',
              }}
            >
              For our Break Through Tech AI Studio project, we tried to predict the next day’s opening price of SPY from
              two things: its price history, and how positive or negative that day’s financial headlines were.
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
              <div>
                <span className="cs-eyebrow" style={{ marginBottom: '6px' }}>
                  Role
                </span>
                <span
                  style={{
                    fontFamily: 'Figtree, Inter, sans-serif',
                    fontSize: '15px',
                    lineHeight: '1.5',
                    color: '#26262B',
                  }}
                >
                  {'Data pipeline, model training & evaluation'}
                </span>
              </div>
              <div>
                <span className="cs-eyebrow" style={{ marginBottom: '6px' }}>
                  Program
                </span>
                <span
                  style={{
                    fontFamily: 'Figtree, Inter, sans-serif',
                    fontSize: '15px',
                    lineHeight: '1.5',
                    color: '#26262B',
                  }}
                >
                  Break Through Tech AI Studio
                </span>
              </div>
              <div>
                <span className="cs-eyebrow" style={{ marginBottom: '6px' }}>
                  Timeline
                </span>
                <span
                  style={{
                    fontFamily: 'Figtree, Inter, sans-serif',
                    fontSize: '15px',
                    lineHeight: '1.5',
                    color: '#26262B',
                  }}
                >
                  Fall 2025
                </span>
              </div>
              <div>
                <span className="cs-eyebrow" style={{ marginBottom: '6px' }}>
                  Tools
                </span>
                <span
                  style={{
                    fontFamily: 'Figtree, Inter, sans-serif',
                    fontSize: '15px',
                    lineHeight: '1.5',
                    color: '#26262B',
                  }}
                >
                  Python, XGBoost, FinBERT, VADER, SHAP, FastAPI
                </span>
              </div>
            </div>
            <div
              style={{
                marginTop: '48px',
                borderRadius: '20px',
                overflow: 'hidden',
                aspectRatio: '16 / 9',
                background: '#2C2D31',
                boxShadow: '0 30px 60px -30px rgba(40,30,20,.35)',
              }}
            >
              <img
                loading="lazy"
                decoding="async"
                src="/media/0bb319f4bdb9.webp"
                alt="Newspaper headline clippings pinned to a chart of SPY’s next-day open from 2018 to 2020, with the model’s predictions over the test period"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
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
                <span className="cs-eyebrow">Contents</span>{' '}
                {toc.map((c, cIndex) => (
                  <button key={cIndex} className="toc-i" onClick={c.go}>
                    {c.l}
                  </button>
                ))}
              </div>
            </aside>
            <div className="cs-body" style={{ maxWidth: '720px' }}>
              <section id="cs-overview" className="cs-sec" style={{ borderTop: 'none' }}>
                <span className="cs-eyebrow">Overview</span>
                <h3>What we were trying to predict</h3>
                <p>
                  SPY is a fund that tracks the S&amp;P 500. We wanted to know whether the tone of financial news adds
                  anything to a price forecast, or whether past prices already tell you everything.
                </p>
                <p>
                  If the news does help, analysts could turn a lot of headlines into a number they can use when the
                  market moves.
                </p>
              </section>
              <section id="cs-role" className="cs-sec">
                <span className="cs-eyebrow">My role</span>
                <h3>What I worked on</h3>
                <p>
                  I worked on the model from start to finish, from building the dataset to checking whether the
                  predictions held up.
                </p>
                <ul>
                  <li>
                    <strong>Building the dataset.</strong> I joined the headline sentiment scores with daily SPY prices,
                    so each of the 619 trading days became one row with 43 features: prices, moving averages,
                    volatility, lagged returns, VADER and FinBERT scores, and calendar features.
                  </li>
                  <li>
                    <strong>Setting up the experiments.</strong> I split the data by date, training on the first 80% of
                    days and testing on the last 20%, so the model never learned from the future. Every model had to
                    beat a simple baseline that predicts tomorrow’s open will match today’s.
                  </li>
                  <li>
                    <strong>Training and comparing models.</strong> I compared XGBoost, a version tuned over 243
                    settings with time-series cross-validation, and a random forest, all on the same split. The untuned
                    XGBoost did best on the held-out months, because the tuned one had overfit to the training data.
                  </li>
                  <li>
                    <strong>Explaining the results.</strong> I used SHAP to see which features drove each prediction.
                    Recent prices mattered most, and sentiment also helped, but by less.
                  </li>
                </ul>
              </section>
              <section id="cs-data" className="cs-sec">
                <span className="cs-eyebrow">Data</span>
                <h3>53,330 headlines and two and a half years of prices</h3>
                <p>
                  The headlines came from <strong>CNBC, The Guardian and Reuters</strong>, and the prices are daily SPY
                  data from early 2018 to mid-2020. Our test period was the last few months, which happened to include
                  the COVID crash, so prices dropped hard and then bounced back.
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', margin: '26px 0' }}>
                  <div
                    style={{
                      padding: '20px',
                      borderRadius: '14px',
                      background: '#fff',
                      boxShadow: '0 1px 2px rgba(60,45,20,.05)',
                    }}
                  >
                    <span style={{ fontFamily: 'Figtree, Inter, sans-serif', fontSize: '12px', color: '#75757F' }}>
                      01
                    </span>
                    <div
                      style={{
                        fontFamily: 'Figtree, Inter, sans-serif',
                        fontSize: '16px',
                        color: '#26262B',
                        margin: '6px 0 4px',
                      }}
                    >
                      Unify sources
                    </div>
                    <div
                      style={{
                        fontFamily: 'Figtree, Inter, sans-serif',
                        fontSize: '14px',
                        lineHeight: '1.55',
                        color: '#686A71',
                      }}
                    >
                      Three news datasets in one format with standardized dates.
                    </div>
                  </div>
                  <div
                    style={{
                      padding: '20px',
                      borderRadius: '14px',
                      background: '#fff',
                      boxShadow: '0 1px 2px rgba(60,45,20,.05)',
                    }}
                  >
                    <span style={{ fontFamily: 'Figtree, Inter, sans-serif', fontSize: '12px', color: '#75757F' }}>
                      02
                    </span>
                    <div
                      style={{
                        fontFamily: 'Figtree, Inter, sans-serif',
                        fontSize: '16px',
                        color: '#26262B',
                        margin: '6px 0 4px',
                      }}
                    >
                      Clean the text
                    </div>
                    <div
                      style={{
                        fontFamily: 'Figtree, Inter, sans-serif',
                        fontSize: '14px',
                        lineHeight: '1.55',
                        color: '#686A71',
                      }}
                    >
                      Expanded contractions, stripped URLs and symbols, then tokenized, removed stopwords and
                      lemmatized.
                    </div>
                  </div>
                  <div
                    style={{
                      padding: '20px',
                      borderRadius: '14px',
                      background: '#fff',
                      boxShadow: '0 1px 2px rgba(60,45,20,.05)',
                    }}
                  >
                    <span style={{ fontFamily: 'Figtree, Inter, sans-serif', fontSize: '12px', color: '#75757F' }}>
                      03
                    </span>
                    <div
                      style={{
                        fontFamily: 'Figtree, Inter, sans-serif',
                        fontSize: '16px',
                        color: '#26262B',
                        margin: '6px 0 4px',
                      }}
                    >
                      Align to trading days
                    </div>
                    <div
                      style={{
                        fontFamily: 'Figtree, Inter, sans-serif',
                        fontSize: '14px',
                        lineHeight: '1.55',
                        color: '#686A71',
                      }}
                    >
                      Weekend and holiday news rolled forward to the next day the market was open.
                    </div>
                  </div>
                  <div
                    style={{
                      padding: '20px',
                      borderRadius: '14px',
                      background: '#fff',
                      boxShadow: '0 1px 2px rgba(60,45,20,.05)',
                    }}
                  >
                    <span style={{ fontFamily: 'Figtree, Inter, sans-serif', fontSize: '12px', color: '#75757F' }}>
                      04
                    </span>
                    <div
                      style={{
                        fontFamily: 'Figtree, Inter, sans-serif',
                        fontSize: '16px',
                        color: '#26262B',
                        margin: '6px 0 4px',
                      }}
                    >
                      Shift for prediction
                    </div>
                    <div
                      style={{
                        fontFamily: 'Figtree, Inter, sans-serif',
                        fontSize: '14px',
                        lineHeight: '1.55',
                        color: '#686A71',
                      }}
                    >
                      Shifted the news by a day, so each day’s headlines are matched with the next morning’s open.
                    </div>
                  </div>
                </div>
              </section>
              <section id="cs-approach" className="cs-sec">
                <span className="cs-eyebrow">Approach</span>
                <h3>How we built it</h3>
                <p>
                  We ended up with <strong>43 features</strong> in five groups: volatility and returns, sentiment
                  scores, calendar patterns, moving averages and volume-weighted indicators. For sentiment we tried two
                  models, <strong>VADER</strong>, which is general-purpose, and <strong>FinBERT</strong>, which is
                  trained on financial text, to see if finance-specific language made a difference.
                </p>
                <p>
                  Every model had to beat a simple baseline that guesses tomorrow’s open will be the same as today’s. We
                  compared Random Forest and XGBoost on a chronological 80/20 split, tuned them with time-series
                  cross-validation, and used SHAP to see which features each prediction relied on.
                </p>
                <figure style={{ margin: '28px 0 0' }}>
                  <img
                    loading="lazy"
                    decoding="async"
                    src="/media/adacfdf53eca.webp"
                    alt="SHAP analysis of feature importance"
                    style={{
                      width: '100%',
                      borderRadius: '14px',
                      display: 'block',
                      boxShadow: '0 1px 2px rgba(60,45,20,.06)',
                    }}
                  />
                  <figcaption
                    style={{
                      fontFamily: 'Figtree, Inter, sans-serif',
                      fontSize: '13px',
                      color: '#75757F',
                      marginTop: '10px',
                    }}
                  >
                    SHAP values for the features that moved the predictions most.
                  </figcaption>
                </figure>
              </section>
              <section id="cs-results" className="cs-sec">
                <span className="cs-eyebrow">Results</span>
                <h3>Results on unseen data</h3>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                    gap: '14px',
                    margin: '8px 0 28px',
                  }}
                >
                  <div style={{ padding: '22px 20px', borderRadius: '16px', background: '#EEF0FB' }}>
                    <div className="serif" style={{ fontSize: '44px', lineHeight: '1', color: '#2F3A8F' }}>
                      95.6%
                    </div>
                    <div
                      style={{
                        fontFamily: 'Figtree, Inter, sans-serif',
                        fontSize: '13px',
                        color: '#5B6290',
                        marginTop: '10px',
                      }}
                    >
                      R² on unseen data
                    </div>
                  </div>
                  <div style={{ padding: '22px 20px', borderRadius: '16px', background: '#FBEDE6' }}>
                    <div className="serif" style={{ fontSize: '44px', lineHeight: '1', color: '#8A4630' }}>
                      19.2%
                    </div>
                    <div
                      style={{
                        fontFamily: 'Figtree, Inter, sans-serif',
                        fontSize: '13px',
                        color: '#9A6650',
                        marginTop: '10px',
                      }}
                    >
                      lower error than the baseline
                    </div>
                  </div>
                  <div style={{ padding: '22px 20px', borderRadius: '16px', background: '#F3EEF8' }}>
                    <div className="serif" style={{ fontSize: '44px', lineHeight: '1', color: '#5A3F8A' }}>
                      $3.71
                    </div>
                    <div
                      style={{
                        fontFamily: 'Figtree, Inter, sans-serif',
                        fontSize: '13px',
                        color: '#75609A',
                        marginTop: '10px',
                      }}
                    >
                      average miss (baseline: $4.60)
                    </div>
                  </div>
                </div>
                <p>
                  XGBoost did best. The untuned version beat the one we tuned with a grid search, which had overfit to
                  the training data. The baseline was hard to beat because SPY moves fairly steadily from one day to the
                  next, so even small improvements took work.
                </p>
                <figure style={{ margin: '28px 0 0' }}>
                  <img
                    loading="lazy"
                    decoding="async"
                    src="/media/ad8875c1e495.webp"
                    alt="Model performance comparison charts"
                    style={{
                      width: '100%',
                      borderRadius: '14px',
                      display: 'block',
                      boxShadow: '0 1px 2px rgba(60,45,20,.06)',
                    }}
                  />
                  <figcaption
                    style={{
                      fontFamily: 'Figtree, Inter, sans-serif',
                      fontSize: '13px',
                      color: '#75757F',
                      marginTop: '10px',
                    }}
                  >
                    Baseline vs. Random Forest vs. XGBoost on the holdout set.
                  </figcaption>
                </figure>
              </section>
              <section id="cs-product" className="cs-sec">
                <span className="cs-eyebrow">The product</span>
                <h3>The app</h3>
                <p>
                  We also built <strong>PRISCA</strong>, a web app where a FastAPI backend sends predictions to a
                  dashboard showing the next-day forecast, market sentiment and how the model is doing. If we kept
                  going, we’d deploy it to the cloud and connect live market and news data so it updates every day.
                </p>
              </section>
              <section id="cs-learn" className="cs-sec">
                <span className="cs-eyebrow">Takeaways</span>
                <h3>What I learned</h3>
                <ul>
                  <li>
                    Headlines about the overall market moved the index more than news about single companies, and the
                    effect showed up at the open, when traders react.
                  </li>
                  <li>
                    Comparing against a “same as today” baseline gave us a more honest picture of how good the model
                    was.
                  </li>
                  <li>
                    Getting the dates right took as much care as building the model, because being off by one day means
                    you’re predicting with news you wouldn’t have had yet.
                  </li>
                  <li>
                    People in finance want to know why a model predicted what it did, so we made sure we could explain
                    every prediction.
                  </li>
                </ul>
              </section>
              <section id="cs-slides" className="cs-sec">
                <span className="cs-eyebrow">Slides</span>
                <h3>The final presentation</h3>
                <div
                  style={{
                    position: 'relative',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    aspectRatio: '16 / 9',
                    background: '#E9E5DF',
                    boxShadow: '0 20px 40px -24px rgba(40,30,20,.35)',
                  }}
                >
                  <img
                    loading="lazy"
                    decoding="async"
                    src={slSrc}
                    alt={`Presentation slide ${slNo}`}
                    style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
                  />
                </div>
                <div
                  style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '16px' }}
                >
                  <button className="sl-btn" onClick={slPrev} aria-label="Previous slide">
                    ←
                  </button>{' '}
                  <span style={{ fontFamily: 'Figtree, Inter, sans-serif', fontSize: '14px', color: '#686A71' }}>
                    {slNo} / {slCount}
                  </span>{' '}
                  <button className="sl-btn" onClick={slNext} aria-label="Next slide">
                    →
                  </button>
                </div>
                <div
                  style={{ display: 'flex', gap: '8px', overflowX: 'auto', marginTop: '16px', paddingBottom: '6px' }}
                >
                  {slThumbs.map((th, thIndex) => (
                    <button
                      key={thIndex}
                      className="sl-th"
                      onClick={th.go}
                      style={{ opacity: th.op, borderColor: th.bc }}
                    >
                      <img loading="lazy" decoding="async" src={th.src} alt="" />
                    </button>
                  ))}
                </div>
              </section>
              <section className="cs-sec">
                <span className="cs-eyebrow">Code</span>
                <h3>The code</h3>
                <p>The pipeline, notebooks and app are on GitHub.</p>
                <a
                  className="gh-btn"
                  href="https://github.com/aazeltan/market-mood-to-financial-moves"
                  target="_blank"
                  rel="noopener"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
                  </svg>
                  View on GitHub ↗
                </a>
              </section>
              <div style={{ paddingTop: '40px' }}>
                <button className="back-btn" onClick={csClose}>
                  ← Back home
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
