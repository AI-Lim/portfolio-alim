import { colors, stats, heroTags } from '../tokens'
import Icon from '../components/Icon'
import photo from '../assets/photo.jpg'

const tagPositions = [
  { top: '6%',     left:  '-48px' },
  { top: '26%',    right: '-56px' },
  { bottom: '30%', left:  '-56px' },
  { bottom: '12%', right: '-48px' },
]

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Caveat:wght@400;600&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  @keyframes blobPulse {
    0%, 100% { transform: scale(1) rotate(0deg); }
    33% { transform: scale(1.05) rotate(3deg); }
    66% { transform: scale(.97) rotate(-2deg); }
  }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes floatTag {
    0%, 100% { transform: translateY(0px) rotate(-1deg); }
    50%      { transform: translateY(-8px) rotate(1deg); }
  }
  @keyframes scrollBounce {
    0%, 100% { transform: translateY(0); }
    50%      { transform: translateY(4px); }
  }
  @keyframes shimmer {
    from { background-position: -200% 0; }
    to   { background-position: 200% 0; }
  }

  .btn {
    font-family: 'Bebas Neue', sans-serif;
    font-size: 15px;
    letter-spacing: 2px;
    padding: 13px 28px;
    border-radius: 4px;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
    transition: all .3s cubic-bezier(.25,.46,.45,.94);
    border: none;
    position: relative;
    overflow: hidden;
  }
  .btn::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(120deg, transparent 30%, rgba(255,255,255,.12) 50%, transparent 70%);
    background-size: 200% 100%;
    opacity: 0;
    transition: opacity .3s;
  }
  .btn:hover::after { opacity: 1; animation: shimmer .6s ease; }

  .btn-fill {
    background: #254f24;
    color: #f5f0e8;
    box-shadow: 0 4px 20px rgba(37,79,36,.3);
  }
  .btn-fill:hover {
    background: #1e3f1d;
    transform: translateY(-2px);
    box-shadow: 0 8px 28px rgba(37,79,36,.4);
  }
  .btn-outline {
    background: transparent;
    color: #254f24;
    border: 1.5px solid #254f24;
  }
  .btn-outline:hover {
    background: rgba(37,79,36,.06);
    transform: translateY(-2px);
    box-shadow: 0 4px 16px rgba(37,79,36,.12);
  }

  /* ── HERO LAYOUT ── */
  .hero-section {
    min-height: 100svh;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 100px clamp(20px, 5vw, 56px) 80px;
    position: relative;
    overflow: hidden;
    background: #f5f0e8;
  }

  .hero-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: clamp(32px, 6vw, 80px);
    align-items: center;
    position: relative;
    z-index: 5;
    max-width: 1200px;
    margin: 0 auto;
    width: 100%;
  }

  /* ── WATERMARK ── */
  .watermark {
    font-family: 'Bebas Neue', sans-serif;
    position: absolute;
    right: 4%;
    top: 50%;
    transform: translateY(-50%);
    font-size: clamp(100px, 22vw, 320px);
    color: rgba(189,206,94,.05);
    line-height: 1;
    pointer-events: none;
    user-select: none;
    letter-spacing: -4px;
  }

  /* ── LEFT COL ── */
  .hero-left { min-width: 0; }

  .hero-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-family: 'Caveat', cursive;
    font-size: clamp(15px, 2.2vw, 20px);
    color: #254f24;
    margin-bottom: 12px;
    animation: fadeUp .6s .2s both;
  }

  .hero-name-primary {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(72px, 14vw, 180px);
    line-height: .85;
    color: #1a2e1a;
    letter-spacing: -2px;
    animation: fadeUp .7s .3s both;
  }

  .hero-name-secondary {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(36px, 7vw, 110px);
    line-height: 1;
    color: transparent;
    -webkit-text-stroke: 2px #254f24;
    letter-spacing: 4px;
    margin-left: clamp(6px, 1.5vw, 24px);
    animation: fadeUp .7s .35s both;
  }

  .hero-tagline {
    font-size: clamp(10px, 1.4vw, 13px);
    font-weight: 600;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: #4a4a3a;
    margin: 16px 0 28px;
    animation: fadeUp .6s .5s both;
    line-height: 1.8;
  }

  .hero-ctas {
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
    animation: fadeUp .6s .6s both;
  }

  /* ── STATS ── */
  .hero-stats {
    display: flex;
    gap: clamp(16px, 3.5vw, 40px);
    flex-wrap: wrap;
    margin-top: 36px;
    padding-top: 28px;
    border-top: 1px solid rgba(37,79,36,.12);
    animation: fadeUp .6s .7s both;
  }

  .stat-item { flex: 0 0 auto; }

  .stat-number {
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(22px, 3.5vw, 36px);
    color: #254f24;
    line-height: 1;
    margin-top: 4px;
  }

  .stat-label {
    font-size: 10px;
    color: #7a7a6a;
    letter-spacing: 1px;
    text-transform: uppercase;
    margin-top: 3px;
  }

  /* ── RIGHT COL — POLAROID ── */
  .hero-right {
    display: flex;
    justify-content: center;
    animation: fadeUp .8s .4s both;
  }

  .polaroid-wrapper {
    position: relative;
    max-width: 340px;
    width: 100%;
  }

  .polaroid {
    background: #fff;
    padding: 14px 14px 52px;
    box-shadow: 6px 10px 40px rgba(37,79,36,.16), 0 2px 8px rgba(0,0,0,.08);
    transform: rotate(2deg);
    transition: transform .4s cubic-bezier(.25,.46,.45,.94), box-shadow .4s;
    position: relative;
  }

  .polaroid:hover {
    transform: rotate(0deg) scale(1.02);
    box-shadow: 10px 18px 50px rgba(37,79,36,.22), 0 4px 12px rgba(0,0,0,.1);
  }

  .polaroid img {
    width: 100%;
    height: clamp(240px, 38vw, 400px);
    object-fit: cover;
    object-position: top;
    display: block;
    filter: sepia(10%) contrast(1.05);
  }

  .polaroid-caption {
    position: absolute;
    bottom: 12px;
    left: 0; right: 0;
    text-align: center;
    font-family: 'Caveat', cursive;
    font-size: 16px;
    color: #4a4a3a;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
  }

  /* ── FLOAT TAGS ── */
  .float-tag {
    position: absolute;
    background: #254f24;
    color: #f5f0e8;
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1px;
    text-transform: uppercase;
    padding: 7px 14px;
    border-radius: 20px;
    white-space: nowrap;
    box-shadow: 2px 4px 12px rgba(37,79,36,.22);
  }

  /* ── SCROLL HINT ── */
  .scroll-hint {
    position: absolute;
    bottom: 32px;
    left: clamp(20px, 5vw, 56px);
    display: flex;
    align-items: center;
    gap: 12px;
    animation: fadeUp .6s 1.2s both;
    z-index: 10;
  }

  .scroll-line { width: 36px; height: 1px; background: #254f24; }

  .scroll-text {
    font-size: 10px;
    letter-spacing: 3px;
    text-transform: uppercase;
    color: #254f24;
  }

  .scroll-icon { animation: scrollBounce 1.8s ease-in-out infinite; }

  /* ══════════════════════════════════════════
     RESPONSIVE BREAKPOINTS
  ══════════════════════════════════════════ */

  /* ── Tablet (≤ 900px): stack vertically ── */
  @media (max-width: 900px) {
    .hero-section {
      padding: 90px clamp(20px, 5vw, 40px) 80px;
    }

    .hero-grid {
      grid-template-columns: 1fr;
      gap: 48px;
    }

    /* Right col goes first on mobile → reorder */
    .hero-right { order: -1; }

    .polaroid-wrapper {
      max-width: 280px;
    }

    /* Float tags: hide the two lateral ones, keep top + bottom */
    .float-tag:nth-child(2),
    .float-tag:nth-child(3) {
      display: none;
    }
    /* Reposition visible tags so they don't overflow */
    .float-tag:nth-child(1) { top: -16px; left: 50%; transform: translateX(-50%); }
    .float-tag:nth-child(4) { bottom: -16px; left: 50%; transform: translateX(-50%); }

    .watermark {
      font-size: clamp(80px, 30vw, 200px);
      right: 50%;
      transform: translate(50%, -50%);
      opacity: .6;
    }

    .hero-name-primary  { font-size: clamp(64px, 20vw, 140px); }
    .hero-name-secondary { font-size: clamp(32px, 10vw, 80px); }

    .hero-stats { gap: clamp(16px, 5vw, 32px); }
  }

  /* ── Mobile (≤ 540px): tighten further ── */
  @media (max-width: 540px) {
    .hero-section { padding: 80px 20px 72px; }

    .polaroid-wrapper { max-width: 240px; }

    .hero-name-primary  { font-size: clamp(56px, 22vw, 120px); letter-spacing: -1px; }
    .hero-name-secondary { font-size: clamp(28px, 11vw, 70px); letter-spacing: 2px; -webkit-text-stroke-width: 1.5px; }

    .hero-tagline {
      font-size: 9.5px;
      letter-spacing: 2px;
    }

    .btn { font-size: 13px; padding: 11px 22px; }

    .hero-stats { gap: 16px; }
    .stat-number { font-size: clamp(20px, 7vw, 32px); }

    .scroll-hint { bottom: 20px; }

    /* Tags smaller */
    .float-tag { font-size: 10px; padding: 6px 12px; letter-spacing: .5px; }
  }

  /* ── Large desktop (≥ 1400px): max out nicely ── */
  @media (min-width: 1400px) {
    .hero-section { padding: 110px 80px 80px; }
    .polaroid-wrapper { max-width: 380px; }
  }
`

export default function Hero() {
  return (
    <>
      <style>{css}</style>

      <section id="hero" className="hero-section">

        {/* Blob */}
        <div style={{
          position: 'absolute', top: '-10%', right: '-8%',
          width: 'clamp(280px, 50vw, 660px)', height: 'clamp(280px, 50vw, 660px)',
          background: 'radial-gradient(ellipse, rgba(189,206,94,.18) 0%, transparent 70%)',
          borderRadius: '60% 40% 55% 45%/50% 60% 40% 50%',
          animation: 'blobPulse 8s ease-in-out infinite', pointerEvents: 'none',
        }} />

        {/* Geo lines */}
        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }} viewBox="0 0 1200 800" fill="none" aria-hidden="true">
          <line x1="0" y1="200" x2="400" y2="0" stroke="#254f24" strokeWidth=".8" strokeOpacity=".1"/>
          <line x1="0" y1="400" x2="300" y2="100" stroke="#bdce5e" strokeWidth=".6" strokeOpacity=".12"/>
          <line x1="800" y1="800" x2="1200" y2="400" stroke="#254f24" strokeWidth=".8" strokeOpacity=".08"/>
          <circle cx="960" cy="160" r="90" stroke="#254f24" strokeWidth=".8" strokeOpacity=".06" fill="none"/>
          <circle cx="960" cy="160" r="44" stroke="#bdce5e" strokeWidth=".6" strokeOpacity=".1" fill="none"/>
          <polygon points="100,700 160,600 220,700" stroke="#254f24" strokeWidth="1" strokeOpacity=".07" fill="rgba(37,79,36,.02)"/>
          <line x1="1100" y1="0" x2="1200" y2="200" stroke="#254f24" strokeWidth="1.5" strokeOpacity=".1"/>
        </svg>

        {/* Watermark */}
        <div className="watermark" aria-hidden="true">20</div>

        {/* Main grid */}
        <div className="hero-grid">

          {/* ── LEFT ── */}
          <div className="hero-left">

            <div className="hero-eyebrow">
              <Icon name="Sparkles" size={16} color="#bdce5e" strokeWidth={1.5} />
              Bienvenue dans mon univers
            </div>

            <h1 className="hero-name-primary">ALIM</h1>
            <h1 className="hero-name-secondary">BACHABI</h1>

            <p className="hero-tagline">
              The CreaBuilder &middot; <span style={{color:'#254f24'}}>Étudiant IA</span> &middot; Danseur &middot; <span style={{color:'#254f24'}}>Fondateur</span>
            </p>

            <div className="hero-ctas">
              <a href="#projects" className="btn btn-fill">
                Voir mes projets <Icon name="ArrowRight" size={14} color="#f5f0e8" />
              </a>
              <a href="#contact" className="btn btn-outline">
                Me contacter <Icon name="ArrowUpRight" size={14} color="#254f24" />
              </a>
            </div>

            {/* Stats */}
            <div className="hero-stats">
              {stats.map(s => (
                <div key={s.l} className="stat-item">
                  <Icon name={s.icon} size={14} color="#bdce5e" strokeWidth={1.8} style={{ opacity: .75 }} />
                  <div className="stat-number">{s.n}</div>
                  <div className="stat-label">{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── RIGHT — Polaroid ── */}
          <div className="hero-right">
            <div className="polaroid-wrapper">

              <div
                className="polaroid"
                onMouseEnter={e => { e.currentTarget.style.transform = 'rotate(0deg) scale(1.02)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'rotate(2deg)' }}
              >
                <img src={photo} alt="Alim Bachabi" />
                <div className="polaroid-caption">
                  <Icon name="MapPin" size={14} color="#4a4a3a" /> Abomey-Calavi, Bénin 🇧🇯
                </div>
              </div>

              {/* Float tags */}
              {heroTags.map((tag, i) => (
                <div
                  key={tag.label}
                  className="float-tag"
                  style={{
                    ...tagPositions[i],
                    animation: `floatTag ${3.5 + i * .4}s ${i * .6}s ease-in-out infinite`,
                  }}
                >
                  <Icon name={tag.icon} size={12} color="#f5f0e8" strokeWidth={2} />
                  {tag.label}
                </div>
              ))}

            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="scroll-hint">
          <div className="scroll-line" />
          <span className="scroll-text">Scroll</span>
          <span className="scroll-icon">
            <Icon name="ChevronDown" size={14} color="#254f24" />
          </span>
        </div>

      </section>
    </>
  )
}