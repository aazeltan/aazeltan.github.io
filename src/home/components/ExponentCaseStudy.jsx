export default function ExponentCaseStudy({ v }) {
  const { csClose, exOpen, exToc } = v;
  return (
    <>
      {exOpen && (
        <div className="cs-wrap" role="dialog" aria-label="Exponent internship case study">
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
            <span className="cs-eyebrow">Exponent · AI product management</span>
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
              AI product work at <em>Exponent</em>
            </h1>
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
              I interned at Exponent twice. Exponent helps people prepare for tech interviews, and most of my work was
              finding places where AI could save the team time on content, then building it. These are the four things I
              spent the most time on.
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
                  AI Product Management Intern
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
                  Apr – Jun 2025
                  <br />
                  Oct 2025 – May 2026
                </span>
              </div>
              <div>
                <span className="cs-eyebrow" style={{ marginBottom: '6px' }}>
                  Location
                </span>
                <span
                  style={{
                    fontFamily: 'Figtree, Inter, sans-serif',
                    fontSize: '15px',
                    lineHeight: '1.5',
                    color: '#26262B',
                  }}
                >
                  San Francisco, CA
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
                  Claude Code, LLM APIs, Notion, Python
                </span>
              </div>
            </div>
            <div
              style={{
                marginTop: '48px',
                borderRadius: '20px',
                overflow: 'hidden',
                aspectRatio: '16 / 9',
                background: '#EFECF7',
                boxShadow: '0 30px 60px -30px rgba(40,30,20,.35)',
              }}
            >
              <video
                src="/media/6a69ee7621bb.mp4"
                poster="/media/eb956f06f249.webp"
                muted
                autoPlay
                loop
                playsInline
                preload="auto"
                aria-hidden="true"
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
                {exToc.map((c, cIndex) => (
                  <button key={cIndex} className="toc-i" onClick={c.go}>
                    {c.l}
                  </button>
                ))}
              </div>
            </aside>
            <div className="cs-body" style={{ maxWidth: '760px' }}>
              <section id="ex-overview" className="cs-sec" style={{ borderTop: 'none' }}>
                <span className="cs-eyebrow">Context</span>
                <h3>Lots of content, a small team.</h3>
                <p>
                  Exponent has courses for each role, interview questions that users submit, and recorded calls with
                  people who just finished interviewing somewhere. Keeping all of that accurate and up to date takes a
                  lot of manual work from a small curriculum team.
                </p>
                <p>
                  I owned several projects at once and saw each one through from scoping to launch: a course
                  recommendation chatbot, an AI workflow that turns interview calls into lessons, an automated APM List
                  and a rebuilt SQL course.
                </p>
              </section>
              <section id="ex-impact" className="cs-sec">
                <span className="cs-eyebrow">Results</span>
                <h3>By the numbers.</h3>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
                    gap: '12px',
                    marginTop: '8px',
                  }}
                >
                  <div style={{ padding: '20px 18px', borderRadius: '16px', background: '#EEF0FB' }}>
                    <div className="serif" style={{ fontSize: '38px', lineHeight: '1', color: '#2F3A8F' }}>
                      50%
                    </div>
                    <div
                      style={{
                        fontFamily: 'Figtree, Inter, sans-serif',
                        fontSize: '13px',
                        lineHeight: '1.45',
                        color: '#5B6290',
                        marginTop: '10px',
                      }}
                    >
                      less time to find a relevant course (estimated)
                    </div>
                  </div>
                  <div style={{ padding: '20px 18px', borderRadius: '16px', background: '#FBEDE6' }}>
                    <div className="serif" style={{ fontSize: '38px', lineHeight: '1', color: '#8A4630' }}>
                      +20%
                    </div>
                    <div
                      style={{
                        fontFamily: 'Figtree, Inter, sans-serif',
                        fontSize: '13px',
                        lineHeight: '1.45',
                        color: '#9A6650',
                        marginTop: '10px',
                      }}
                    >
                      course engagement
                    </div>
                  </div>
                  <div style={{ padding: '20px 18px', borderRadius: '16px', background: '#F3EEF8' }}>
                    <div className="serif" style={{ fontSize: '38px', lineHeight: '1', color: '#5A3F8A' }}>
                      4×
                    </div>
                    <div
                      style={{
                        fontFamily: 'Figtree, Inter, sans-serif',
                        fontSize: '13px',
                        lineHeight: '1.45',
                        color: '#75609A',
                        marginTop: '10px',
                      }}
                    >
                      faster lesson drafting
                    </div>
                  </div>
                  <div style={{ padding: '20px 18px', borderRadius: '16px', background: '#EAF1F4' }}>
                    <div className="serif" style={{ fontSize: '38px', lineHeight: '1', color: '#2D5A6B' }}>
                      −60%
                    </div>
                    <div
                      style={{
                        fontFamily: 'Figtree, Inter, sans-serif',
                        fontSize: '13px',
                        lineHeight: '1.45',
                        color: '#4F7482',
                        marginTop: '10px',
                      }}
                    >
                      time spent on weekly APM List updates
                    </div>
                  </div>
                  <div style={{ padding: '20px 18px', borderRadius: '16px', background: '#F6F0E2' }}>
                    <div className="serif" style={{ fontSize: '38px', lineHeight: '1', color: '#7A5A1E' }}>
                      +15%
                    </div>
                    <div
                      style={{
                        fontFamily: 'Figtree, Inter, sans-serif',
                        fontSize: '13px',
                        lineHeight: '1.45',
                        color: '#8F7440',
                        marginTop: '10px',
                      }}
                    >
                      course ratings
                    </div>
                  </div>
                </div>
              </section>
              <section id="ex-concierge" className="cs-sec">
                <span className="cs-eyebrow">01 · Chatbot</span>
                <h3>A chatbot that recommends courses.</h3>
                <p>
                  The course catalog had grown big enough that new users didn’t know where to start. I took a course
                  recommendation chatbot from an idea to launch. You tell it your role and what you’re preparing for,
                  and it gives you a learning plan.
                </p>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0, 1.6fr) minmax(0, 1fr)',
                    gap: '16px',
                    marginTop: '22px',
                  }}
                >
                  <div
                    style={{
                      padding: '22px 24px',
                      borderRadius: '16px',
                      background: '#fff',
                      boxShadow: '0 1px 2px rgba(60,45,20,.05)',
                    }}
                  >
                    <span className="cs-eyebrow" style={{ marginBottom: '8px' }}>
                      What I did
                    </span>
                    <ul style={{ margin: '0', fontSize: '15px', lineHeight: '1.6' }}>
                      <li>Scoped the idea and the problem it solves</li>
                      <li>Designed the conversation and the learning plan it returns</li>
                      <li>Saw it through development and launch</li>
                    </ul>
                  </div>
                  <div
                    style={{
                      padding: '22px 24px',
                      borderRadius: '16px',
                      background: '#EFECF7',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '20px',
                    }}
                  >
                    <span className="cs-eyebrow" style={{ marginBottom: '0', color: '#7A6FA8' }}>
                      Result
                    </span>
                    <div>
                      <div className="serif" style={{ fontSize: '40px', lineHeight: '1', color: '#3E3470' }}>
                        50%
                      </div>
                      <div
                        style={{
                          fontFamily: 'Figtree, Inter, sans-serif',
                          fontSize: '13px',
                          lineHeight: '1.45',
                          color: '#6E6596',
                          marginTop: '6px',
                        }}
                      >
                        less time to find a relevant course (estimated)
                      </div>
                    </div>
                    <div>
                      <div className="serif" style={{ fontSize: '40px', lineHeight: '1', color: '#3E3470' }}>
                        +20%
                      </div>
                      <div
                        style={{
                          fontFamily: 'Figtree, Inter, sans-serif',
                          fontSize: '13px',
                          lineHeight: '1.45',
                          color: '#6E6596',
                          marginTop: '6px',
                        }}
                      >
                        course engagement
                      </div>
                    </div>
                  </div>
                </div>
              </section>
              <section id="ex-sme" className="cs-sec">
                <span className="cs-eyebrow">02 · Lessons</span>
                <h3>Turning interview calls into lessons.</h3>
                <p>
                  Exponent records calls with people who recently interviewed at a company, where they talk through what
                  they were asked. There are always more of these, and someone had to read every transcript to pull out
                  anything useful.
                </p>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0, 1.6fr) minmax(0, 1fr)',
                    gap: '16px',
                    marginTop: '22px',
                  }}
                >
                  <div
                    style={{
                      padding: '22px 24px',
                      borderRadius: '16px',
                      background: '#fff',
                      boxShadow: '0 1px 2px rgba(60,45,20,.05)',
                    }}
                  >
                    <span className="cs-eyebrow" style={{ marginBottom: '8px' }}>
                      What I did
                    </span>
                    <ul style={{ margin: '0', fontSize: '15px', lineHeight: '1.6' }}>
                      <li>
                        Built an automated pipeline with Claude Code, Notion and LLM APIs. When a new call comes in, it
                        pulls out the interview questions, tags each one by company, role, level and AI topic, and
                        drafts the lesson.
                      </li>
                      <li>
                        It runs on its own. The only human step is a quality check at the end, before anything is
                        published.
                      </li>
                      <li>
                        Used the same pipeline to generate interview guides for Anthropic, OpenAI and NVIDIA, and set it
                        up to do the same for future companies as new calls come in
                      </li>
                      <li>Also used it to refresh each track’s welcome lesson with recent hiring trends</li>
                      <li>Wrote a handbook on running and maintaining the pipeline</li>
                    </ul>
                  </div>
                  <div
                    style={{
                      padding: '22px 24px',
                      borderRadius: '16px',
                      background: '#EFECF7',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '20px',
                    }}
                  >
                    <span className="cs-eyebrow" style={{ marginBottom: '0', color: '#7A6FA8' }}>
                      Result
                    </span>
                    <div>
                      <div className="serif" style={{ fontSize: '40px', lineHeight: '1', color: '#3E3470' }}>
                        4×
                      </div>
                      <div
                        style={{
                          fontFamily: 'Figtree, Inter, sans-serif',
                          fontSize: '13px',
                          lineHeight: '1.45',
                          color: '#6E6596',
                          marginTop: '6px',
                        }}
                      >
                        faster lesson drafting
                      </div>
                    </div>
                    <div>
                      <div className="serif" style={{ fontSize: '40px', lineHeight: '1', color: '#3E3470' }}>
                        15+
                      </div>
                      <div
                        style={{
                          fontFamily: 'Figtree, Inter, sans-serif',
                          fontSize: '13px',
                          lineHeight: '1.45',
                          color: '#6E6596',
                          marginTop: '6px',
                        }}
                      >
                        tracks
                      </div>
                    </div>
                  </div>
                </div>
              </section>
              <section id="ex-apm" className="cs-sec">
                <span className="cs-eyebrow">03 · Automation</span>
                <h3>Automating the APM List.</h3>
                <p>
                  Exponent keeps a public list of 100+ APM and early-career PM programs. Programs open, close and change
                  links all the time, so every week someone had to go through the whole list, update it by hand and send
                  out an email announcing what changed.
                </p>
                <p>
                  The list also has to stay relevant. Someone has to decide which companies to add or drop, based on how
                  in-demand they are and whether the roles still exist.
                </p>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0, 1.6fr) minmax(0, 1fr)',
                    gap: '16px',
                    marginTop: '22px',
                  }}
                >
                  <div
                    style={{
                      padding: '22px 24px',
                      borderRadius: '16px',
                      background: '#fff',
                      boxShadow: '0 1px 2px rgba(60,45,20,.05)',
                    }}
                  >
                    <span className="cs-eyebrow" style={{ marginBottom: '8px' }}>
                      What I did
                    </span>
                    <ul style={{ margin: '0', fontSize: '15px', lineHeight: '1.6' }}>
                      <li>Set up an automation that checks every link and flags listings that changed</li>
                      <li>Had it write a summary of what it did at the end of each run</li>
                      <li>Kept a person in the loop before anything gets emailed out</li>
                      <li>Wrote a short guide on adding and removing companies</li>
                    </ul>
                  </div>
                  <div
                    style={{
                      padding: '22px 24px',
                      borderRadius: '16px',
                      background: '#EFECF7',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '20px',
                    }}
                  >
                    <span className="cs-eyebrow" style={{ marginBottom: '0', color: '#7A6FA8' }}>
                      Result
                    </span>
                    <div>
                      <div className="serif" style={{ fontSize: '40px', lineHeight: '1', color: '#3E3470' }}>
                        −60%
                      </div>
                      <div
                        style={{
                          fontFamily: 'Figtree, Inter, sans-serif',
                          fontSize: '13px',
                          lineHeight: '1.45',
                          color: '#6E6596',
                          marginTop: '6px',
                        }}
                      >
                        time spent on weekly updates
                      </div>
                    </div>
                    <div>
                      <div className="serif" style={{ fontSize: '40px', lineHeight: '1', color: '#3E3470' }}>
                        100+
                      </div>
                      <div
                        style={{
                          fontFamily: 'Figtree, Inter, sans-serif',
                          fontSize: '13px',
                          lineHeight: '1.45',
                          color: '#6E6596',
                          marginTop: '6px',
                        }}
                      >
                        programs tracked
                      </div>
                    </div>
                  </div>
                </div>
              </section>
              <section id="ex-sql" className="cs-sec">
                <span className="cs-eyebrow">04 · Course</span>
                <h3>Reworking the SQL interview course.</h3>
                <p>
                  Exponent wanted a stronger SQL course for data candidates. Before changing anything, I scraped other
                  prep platforms and forums to see what they offered and what people said about them.
                </p>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0, 1.6fr) minmax(0, 1fr)',
                    gap: '16px',
                    marginTop: '22px',
                  }}
                >
                  <div
                    style={{
                      padding: '22px 24px',
                      borderRadius: '16px',
                      background: '#fff',
                      boxShadow: '0 1px 2px rgba(60,45,20,.05)',
                    }}
                  >
                    <span className="cs-eyebrow" style={{ marginBottom: '8px' }}>
                      What I did
                    </span>
                    <ul style={{ margin: '0', fontSize: '15px', lineHeight: '1.6' }}>
                      <li>Started each lesson with an example interview question in place of a “Goal” section</li>
                      <li>
                        Renamed topics that confused people, for example “has/has-not joins” became semi-joins and
                        anti-joins
                      </li>
                      <li>
                        Added a SQL Patterns class with the most common patterns, starter code and when to use each
                      </li>
                      <li>Added an intro to every class and a link from each lesson back to the main lesson</li>
                      <li>Cleaned up the lesson URLs for search and helped plan how to reach data candidates</li>
                    </ul>
                  </div>
                  <div
                    style={{
                      padding: '22px 24px',
                      borderRadius: '16px',
                      background: '#EFECF7',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '20px',
                    }}
                  >
                    <span className="cs-eyebrow" style={{ marginBottom: '0', color: '#7A6FA8' }}>
                      Result
                    </span>
                    <div>
                      <div className="serif" style={{ fontSize: '40px', lineHeight: '1', color: '#3E3470' }}>
                        +15%
                      </div>
                      <div
                        style={{
                          fontFamily: 'Figtree, Inter, sans-serif',
                          fontSize: '13px',
                          lineHeight: '1.45',
                          color: '#6E6596',
                          marginTop: '6px',
                        }}
                      >
                        course ratings
                      </div>
                    </div>
                    <div>
                      <div className="serif" style={{ fontSize: '40px', lineHeight: '1', color: '#3E3470' }}>
                        100+
                      </div>
                      <div
                        style={{
                          fontFamily: 'Figtree, Inter, sans-serif',
                          fontSize: '13px',
                          lineHeight: '1.45',
                          color: '#6E6596',
                          marginTop: '6px',
                        }}
                      >
                        lessons updated
                      </div>
                    </div>
                  </div>
                </div>
              </section>
              <section id="ex-learn" className="cs-sec">
                <span className="cs-eyebrow">Reflections</span>
                <h3>What I learned.</h3>
                <p>
                  Most of the work wasn’t the AI part. It was deciding what output we could trust enough to publish. A
                  model will happily fill in a plausible-sounding interview question if you let it, which is the last
                  thing an interview prep site should publish, so the prompts had to be strict about only using what was
                  actually said.
                </p>
                <p>
                  I also got into the habit of treating new content as an experiment. For the AI company guides, I wrote
                  down what we were testing and how we’d know it worked, looking at paid conversions first, then
                  signups, then engagement, before anything went live.
                </p>
                <p>
                  Everything I built also came with a written guide, so my teammates can understand, replicate and
                  improve each process long after my internship.
                </p>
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
