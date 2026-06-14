import { useEffect, useRef } from 'react'
import type { CSSProperties, ReactNode, RefObject } from 'react'
import './App.css'

/* ------------------------------------------------------------------ */
/*  Content                                                            */
/* ------------------------------------------------------------------ */

const navLinks = [
  { label: 'Studio', href: '#studio' },
  { label: 'Showcase', href: '#showcase' },
  { label: 'Customers', href: '#customers' },
]

const rotatingWords = ['campaigns', 'trailers', 'launches', 'stories']

const chips = ['Text-to-video', 'Brand kits', '4K render', 'Auto-storyboard']

const metrics = [
  { value: '12×', label: 'faster than a traditional edit' },
  { value: '4K·60', label: 'native cinematic render' },
  { value: '2.4M', label: 'scenes generated to date' },
]

const logos = ['NOVA', 'Aperture', 'MONOLITH', 'Vertex', 'HÄLO', 'Kintsugi', 'Lumen']

const styleSwatches = ['#863bff', '#aa3bff', '#47bfff', '#ede6ff']

/* ------------------------------------------------------------------ */
/*  Small presentational helpers                                       */
/* ------------------------------------------------------------------ */

/** The Kubric lightning mark, reused from the favicon, with a brand gradient. */
function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 48 46" role="presentation" focusable="false">
        <defs>
          <linearGradient id="brand-grad" x1="0" y1="0" x2="48" y2="46" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#ede6ff" />
            <stop offset="0.5" stopColor="#aa3bff" />
            <stop offset="1" stopColor="#7e14ff" />
          </linearGradient>
        </defs>
        <path
          fill="url(#brand-grad)"
          d="M25.946 44.938c-.664.845-2.021.375-2.021-.698V33.937a2.26 2.26 0 0 0-2.262-2.262H10.287c-.92 0-1.456-1.04-.92-1.788l7.48-10.471c1.07-1.497 0-3.578-1.842-3.578H1.237c-.92 0-1.456-1.04-.92-1.788L10.013.474c.214-.297.556-.474.92-.474h28.894c.92 0 1.456 1.04.92 1.788l-7.48 10.471c-1.07 1.498 0 3.579 1.842 3.579h11.377c.943 0 1.473 1.088.89 1.83L25.947 44.94z"
        />
      </svg>
    </span>
  )
}

/** A single headline word that masks up into view, staggered by index. */
function Word({ i, children }: { i: number; children: ReactNode }) {
  return (
    <span className="word">
      <span className="word-inner" style={{ '--i': i } as CSSProperties}>
        {children}
      </span>
    </span>
  )
}

const ArrowIcon = () => (
  <svg viewBox="0 0 24 24" className="ico" aria-hidden="true" focusable="false">
    <path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" className="ico" aria-hidden="true" focusable="false">
    <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
  </svg>
)

/* ------------------------------------------------------------------ */
/*  Decorative 3D "generation canvas" stage                            */
/* ------------------------------------------------------------------ */

function Stage({ rootRef }: { rootRef: RefObject<HTMLDivElement | null> }) {
  return (
    // Decorative product mock-up: hidden from assistive tech, the meaning
    // lives entirely in the surrounding copy.
    <div className="stage" id="studio" ref={rootRef} aria-hidden="true">
      <div className="stage-glow glow-violet" />
      <div className="stage-glow glow-blue" />
      <div className="stage-ring" />

      <div className="stage-inner">
        {/* Main generation canvas */}
        <div className="layer layer-canvas">
          <div className="bob">
            <article className="canvas">
              <header className="canvas-bar">
                <span className="dot" />
                <span className="dot" />
                <span className="dot" />
                <span className="canvas-title">kubric · untitled scene</span>
                <span className="canvas-live">● live</span>
              </header>

              <div className="canvas-view">
                <div className="canvas-art" />
                <div className="play-btn"><PlayIcon /></div>
                <div className="render-pill">
                  <span className="render-spin" /> Rendering 4K · 87%
                </div>
                <div className="scrub"><span className="scrub-fill" /></div>
              </div>

              <div className="prompt-bar">
                <span className="prompt-spark">✦</span>
                <span className="prompt-text">
                  a neon skyline at dusk, slow drone push<span className="caret" />
                </span>
                <span className="prompt-go">Generate</span>
              </div>
            </article>
          </div>
        </div>

        {/* Floating style card */}
        <div className="layer layer-style">
          <div className="bob bob-slow">
            <div className="mini-card">
              <span className="mini-label">Style</span>
              <strong className="mini-value">Cinematic</strong>
              <div className="swatches">
                {styleSwatches.map((c) => (
                  <span key={c} style={{ background: c }} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Floating storyboard card */}
        <div className="layer layer-board">
          <div className="bob bob-slower">
            <div className="mini-card">
              <span className="mini-label">Storyboard</span>
              <div className="frames">
                <span className="frame f1" />
                <span className="frame f2" />
                <span className="frame f3" />
              </div>
              <div className="eq" aria-hidden="true"><span /><span /><span /><span /></div>
            </div>
          </div>
        </div>

        {/* Toast */}
        <div className="layer layer-toast">
          <div className="bob bob-slow">
            <div className="toast">
              <span className="toast-check">✓</span> Scene generated in 8s
            </div>
          </div>
        </div>

        {/* Isometric stacked motif — Kubric's signature extruded square */}
        <div className="layer layer-iso">
          <div className="bob">
            <div className="iso">
              <span className="iso-top" />
              <span className="iso-base" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  App                                                                */
/* ------------------------------------------------------------------ */

function App() {
  const stageRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLElement>(null)

  // Pointer-driven parallax tilt for the visual. Disabled for coarse
  // pointers (touch) and when the user asks for reduced motion.
  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return

    const fine = window.matchMedia('(pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduce) return

    let raf = 0
    let mx = 0
    let my = 0

    const apply = () => {
      raf = 0
      stage.style.setProperty('--mx', mx.toFixed(3))
      stage.style.setProperty('--my', my.toFixed(3))
    }
    const schedule = () => {
      if (!raf) raf = window.requestAnimationFrame(apply)
    }
    const onMove = (event: PointerEvent) => {
      const rect = stage.getBoundingClientRect()
      mx = Math.max(-0.5, Math.min(0.5, (event.clientX - rect.left) / rect.width - 0.5))
      my = Math.max(-0.5, Math.min(0.5, (event.clientY - rect.top) / rect.height - 0.5))
      schedule()
    }
    const onLeave = () => {
      mx = 0
      my = 0
      schedule()
    }

    const target = stage.closest('.hero') ?? stage
    target.addEventListener('pointermove', onMove as EventListener)
    target.addEventListener('pointerleave', onLeave)
    return () => {
      target.removeEventListener('pointermove', onMove as EventListener)
      target.removeEventListener('pointerleave', onLeave)
      if (raf) window.cancelAnimationFrame(raf)
    }
  }, [])

  // Solidify the header once the page is scrolled a little.
  useEffect(() => {
    const header = headerRef.current
    if (!header) return
    const onScroll = () => {
      header.classList.toggle('is-stuck', window.scrollY > 24)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="shell" id="top">
      {/* Cinematic background layers */}
      <div className="bg" aria-hidden="true">
        <div className="bg-grid" />
        <div className="bg-beam beam-1" />
        <div className="bg-beam beam-2" />
        <div className="bg-glow" />
        <div className="bg-grain" />
        <div className="bg-vignette" />
      </div>

      <a className="skip-link" href="#hero-title">Skip to content</a>

      <header className="site-header" ref={headerRef}>
        <nav className="nav" aria-label="Primary">
          <a className="brand" href="#top" aria-label="Kubric — home">
            <BrandMark />
            <span className="brand-name">Kubric</span>
          </a>

          <ul className="nav-links">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <a className="ghost-link" href="#top">Sign in</a>
            <a className="btn btn-primary btn-sm" href="#start">
              Start creating
              <ArrowIcon />
            </a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-dot" />
              Introducing Kubric&nbsp;2.0 — the generative video engine
            </p>

            <h1
              id="hero-title"
              className="headline"
              aria-label="Direct cinematic campaigns at the speed of thought."
            >
              <span className="line" aria-hidden="true">
                <Word i={0}>Direct</Word> <Word i={1}>cinematic</Word>
              </span>
              <span className="rotator" aria-hidden="true">
                {rotatingWords.map((word, index) => (
                  <span key={word} className="rot-word" style={{ '--n': index } as CSSProperties}>
                    {word}
                  </span>
                ))}
              </span>
              <span className="line" aria-hidden="true">
                <Word i={2}>at</Word> <Word i={3}>the</Word> <Word i={4}>speed</Word>{' '}
                <Word i={5}>of</Word> <Word i={6}>thought.</Word>
              </span>
            </h1>

            <p className="lede">
              Kubric is the AI-native creative studio where teams turn a single prompt into
              broadcast-ready video — storyboard, render and ship cinematic content in minutes,
              not weeks.
            </p>

            <ul className="chips" aria-label="Platform capabilities">
              {chips.map((chip) => (
                <li className="chip" key={chip}>{chip}</li>
              ))}
            </ul>

            <div className="actions">
              <a className="btn btn-primary" id="start" href="#start">
                Start creating — it&apos;s free
                <ArrowIcon />
              </a>
              <a className="btn btn-ghost" href="#showcase">
                <span className="play-chip"><PlayIcon /></span>
                Watch the reel
              </a>
            </div>

            <p className="reassure">No credit card required · Cancel anytime · 4K export</p>

            <dl className="metrics" aria-label="Product metrics">
              {metrics.map((metric) => (
                <div className="metric" key={metric.label}>
                  <dt>{metric.value}</dt>
                  <dd>{metric.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="hero-visual">
            <Stage rootRef={stageRef} />
          </div>
        </section>

        <section className="proof" id="customers" aria-label="Trusted by creative teams">
          <p className="proof-kicker">Powering creative teams at</p>
          <div className="marquee" id="showcase">
            <div className="marquee-track">
              {[...logos, ...logos].map((logo, index) => (
                <span className="logo" key={`${logo}-${index}`}>{logo}</span>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
