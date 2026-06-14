import './App.css'

const metrics = [
  { value: '0.8s', label: 'first impression' },
  { value: '42%', label: 'more scroll depth' },
  { value: '3D', label: 'CSS motion system' },
]

const chips = ['Cinematic launch', 'Text reveal', 'Glass UI', 'No-code ready']
const words = ['builds', 'launches', 'animates']

function App() {
  return (
    <main className="page-shell">
      <div className="noise" aria-hidden="true" />
      <div className="aurora aurora-one" aria-hidden="true" />
      <div className="aurora aurora-two" aria-hidden="true" />

      <a className="skip-link" href="#hero-title">Skip to hero content</a>

      <nav className="topbar" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="Kubric home">
          <span className="brand-mark">K</span>
          <span>Kubric</span>
        </a>
        <div className="nav-links" aria-label="Sections">
          <a href="#studio">Studio</a>
          <a href="#motion">Motion</a>
          <a href="#pricing">Pricing</a>
        </div>
        <a className="nav-cta" href="#demo">Book a demo</a>
      </nav>

      <section id="top" className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="pulse-dot" aria-hidden="true" />
            Animated hero kit for premium launches
          </div>

          <h1 id="hero-title" className="headline">
            <span className="line line-one">The hero that</span>
            <span className="rotator" aria-label="builds, launches, or animates">
              {words.map((word) => (
                <span key={word}>{word}</span>
              ))}
            </span>
            <span className="line line-three">your product story.</span>
          </h1>

          <p className="hero-lede">
            Kubric turns a static landing page into a living first screen: kinetic type,
            layered glass, orbital product cards, and a cinematic gradient system built
            entirely with React and CSS.
          </p>

          <div className="chip-row" aria-label="Highlights">
            {chips.map((chip) => (
              <span className="chip" key={chip}>{chip}</span>
            ))}
          </div>

          <div className="actions">
            <a className="button button-primary" href="#demo">
              Start the sequence
              <span aria-hidden="true">→</span>
            </a>
            <a className="button button-ghost" href="#motion">Watch motion</a>
          </div>

          <dl className="metrics" aria-label="Product proof metrics">
            {metrics.map((metric) => (
              <div className="metric" key={metric.label}>
                <dt>{metric.value}</dt>
                <dd>{metric.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero-visual" id="motion" aria-label="Animated Kubric interface preview">
          <div className="orbital-ring ring-one" aria-hidden="true" />
          <div className="orbital-ring ring-two" aria-hidden="true" />

          <div className="scene-card main-card">
            <div className="card-header">
              <span />
              <span />
              <span />
            </div>
            <div className="screen-grid">
              <div className="screen-title shimmer">Kubric Motion</div>
              <div className="timeline">
                <span style={{ '--i': 0 } as React.CSSProperties} />
                <span style={{ '--i': 1 } as React.CSSProperties} />
                <span style={{ '--i': 2 } as React.CSSProperties} />
                <span style={{ '--i': 3 } as React.CSSProperties} />
              </div>
              <div className="mock-visual">
                <span className="cube cube-a" />
                <span className="cube cube-b" />
                <span className="cube cube-c" />
              </div>
            </div>
          </div>

          <div className="float-card float-card-one">
            <span className="icon-burst">✦</span>
            <strong>Type choreography</strong>
            <small>Letters reveal with spring-like cadence</small>
          </div>

          <div className="float-card float-card-two">
            <strong>Live composition</strong>
            <small>Grid, cards and glow react in layers</small>
            <div className="mini-bars" aria-hidden="true"><span /><span /><span /></div>
          </div>

          <div className="marquee" aria-hidden="true">
            <span>KUBRIC / HERO / MOTION / PRODUCT / </span>
            <span>KUBRIC / HERO / MOTION / PRODUCT / </span>
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
