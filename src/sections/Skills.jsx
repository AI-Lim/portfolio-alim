import React, { useState } from 'react'
import { useReveal } from '../hooks/useReveal'
import { colors } from '../tokens'
import Icon from '../components/Icon'

/* ─── DATA ───────────────────────────────────────────────────────── */
const certifications = [
  {
    icon: 'Award',
    title: 'Community Manager Certifié',
    org: 'TITA by MTN',
    date: 'Avril 2025',
    color: colors.lime,
  },
  {
    icon: 'Globe',
    title: 'Deep Learning Indaba 2025',
    org: 'Kigali, Rwanda',
    date: 'Août 2025',
    color: '#bdce5e',
  },
  {
    icon: 'Cpu',
    title: 'TensorFlow / Keras Bootcamp',
    org: 'Free Bootcamp Certificate',
    date: '2024',
    color: colors.lime,
  },
  {
    icon: 'Trophy',
    title: 'Bénin Multimodal IA Hackathon',
    org: 'Certificate of Participation',
    date: '2024',
    color: '#bdce5e',
  },
]

const techSkills = [
  { label: 'Python',        level: 78, icon: 'Code' },
  { label: 'React.js',      level: 65, icon: 'Code2' },
  { label: 'TensorFlow / Keras', level: 60, icon: 'Cpu' },
  { label: 'Flask',         level: 55, icon: 'Server' },
  { label: 'NLP / IA multimodale', level: 62, icon: 'Brain' },
  { label: 'Selenium / Scraping', level: 58, icon: 'Globe' },
]

const softSkills = [
  { label: 'Créativité',      level: 95, icon: 'Sparkles' },
  { label: 'Leadership',      level: 82, icon: 'Users' },
  { label: 'Storytelling',    level: 90, icon: 'Mic' },
  { label: 'Adaptabilité',    level: 88, icon: 'Zap' },
  { label: 'Communication',   level: 85, icon: 'MessageCircle' },
]

const tools = [
  { label: 'Canva',              icon: 'Palette',    cat: 'Design' },
  { label: 'Figma',              icon: 'Figma',      cat: 'Design' },
  { label: 'VS Code',            icon: 'Code2',      cat: 'Dev' },
  { label: 'GitHub',             icon: 'Github',     cat: 'Dev' },
  { label: 'Google Colab',       icon: 'Cpu',        cat: 'Dev' },
  { label: 'Jupyter',            icon: 'Terminal',   cat: 'Dev' },
  { label: 'Pandas',             icon: 'BarChart3',  cat: 'Dev' },
  { label: 'CapCut',             icon: 'Video',      cat: 'Contenu' },
  { label: 'DaVinci Resolve',    icon: 'Film',       cat: 'Contenu' },
  { label: 'TikTok',             icon: 'Smartphone', cat: 'Contenu' },
  { label: 'Meta Business Suite',icon: 'LayoutGrid', cat: 'Marketing' },
  { label: 'Google Analytics',   icon: 'TrendingUp', cat: 'Marketing' },
  { label: 'Notion',             icon: 'BookOpen',   cat: 'Prod' },
  { label: 'Trello',             icon: 'Kanban',     cat: 'Prod' },
  { label: 'ChatGPT',            icon: 'Bot',        cat: 'IA' },
  { label: 'Hugging Face',       icon: 'Brain',      cat: 'IA' },
]

const languages = [
  { label: 'Français',  level: 95,  flag: '🇫🇷', note: 'Courant' },
  { label: 'Anglais',   level: 68,  flag: '🇬🇧', note: 'Intermédiaire' },
  { label: 'Fon',       level: 50,  flag: '🇧🇯', note: '' },
]

const CAT_COLORS = {
  Design:    '#bdce5e',
  Dev:       '#254f24',
  Contenu:   '#7a9e3b',
  Marketing: '#e8a020',
  Prod:      '#9ab34a',
  IA:        '#4a7a30',
}

/* ─── Barre de progression — scroll triggered ────────────────────── */
function ProgressBar({ level, color = colors.lime, delay = 0, dark = false }) {
  const ref = React.useRef(null)
  const [filled, setFilled] = React.useState(false)

  React.useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setFilled(true); obs.disconnect() } },
      { threshold: 0.3 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <div ref={ref} style={{
      height: '4px',
      background: dark ? 'rgba(255,255,255,.1)' : 'rgba(37,79,36,.08)',
      borderRadius: '4px',
      overflow: 'hidden',
      marginTop: '8px',
    }}>
      <div style={{
        height: '100%',
        width: filled ? `${level}%` : '0%',
        background: `linear-gradient(to right, ${color}, ${dark ? '#fff' : colors.lime})`,
        borderRadius: '4px',
        transition: `width 1.1s ${delay}s cubic-bezier(.22,1,.36,1)`,
      }}/>
    </div>
  )
}

/* ─── Carte certification ────────────────────────────────────────── */
function CertCard({ c, index }) {
  return (
    <div
      className="reveal"
      style={{
        animationDelay: `${index * 0.1}s`,
        background: 'rgba(255,255,255,.06)',
        border: '1px solid rgba(189,206,94,.2)',
        borderRadius: '8px',
        padding: '20px',
        display: 'flex', gap: '16px', alignItems: 'flex-start',
        transition: 'all .35s cubic-bezier(.22,1,.36,1)',
        cursor: 'default',
        position: 'relative',
        overflow: 'hidden',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.background = 'rgba(189,206,94,.1)'
        e.currentTarget.style.borderColor = 'rgba(189,206,94,.5)'
        e.currentTarget.style.transform = 'translateY(-3px)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.background = 'rgba(255,255,255,.06)'
        e.currentTarget.style.borderColor = 'rgba(189,206,94,.2)'
        e.currentTarget.style.transform = 'translateY(0)'
      }}
    >
      {/* Accent gauche */}
      <div style={{
        position: 'absolute', left: 0, top: '15%', bottom: '15%',
        width: '2px', background: c.color, borderRadius: '2px', opacity: .7,
      }}/>

      <div style={{
        width: '44px', height: '44px', borderRadius: '8px',
        background: 'rgba(189,206,94,.12)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
      }}>
        <Icon name={c.icon} size={20} color={colors.lime} strokeWidth={1.6}/>
      </div>

      <div style={{ flex: 1 }}>
        <div style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 'clamp(12px,1.4vw,14px)', fontWeight: 700,
          color: colors.cream, marginBottom: '4px',
        }}>{c.title}</div>
        <div style={{
          fontSize: '11px', color: 'rgba(245,242,235,.5)',
          fontFamily: "'DM Sans', sans-serif",
        }}>{c.org}</div>
      </div>

      <div style={{
        fontFamily: "'Bebas Neue', sans-serif",
        fontSize: '14px', letterSpacing: '1px',
        color: colors.lime, opacity: .7, flexShrink: 0,
      }}>{c.date}</div>
    </div>
  )
}

/* ─── SKILLS ─────────────────────────────────────────────────────── */
export default function Skills() {
  useReveal()
  const [activecat, setActiveCat] = useState(null)

  return (
    <>
      {/* ══ BLOC 1 — SOMBRE : Certifications ══ */}
      <section
        id="skills"
        className="torn-top"
        style={{
          background: colors.green,
          padding: 'clamp(60px,10vw,100px) clamp(20px,5vw,56px)',
          position: 'relative', overflow: 'hidden',
        }}
      >
        {/* Watermark */}
        <div style={{
          position: 'absolute', right: '-20px', top: '50%',
          transform: 'translateY(-50%)',
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: 'clamp(80px,18vw,220px)',
          color: 'rgba(255,255,255,.025)',
          pointerEvents: 'none', userSelect: 'none',
          letterSpacing: '-4px', lineHeight: 1,
        }}>CERT</div>

        <div className="section-inner">
          {/* Header */}
          <div className="reveal" style={{ marginBottom: 'clamp(36px,5vw,56px)' }}>
            <span style={{
              fontSize: '10px', letterSpacing: '4px', textTransform: 'uppercase',
              fontFamily: "'DM Sans', sans-serif", fontWeight: 700,
              color: colors.lime, opacity: .7, display: 'block', marginBottom: '10px',
            }}>Reconnaissance</span>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(32px,5vw,60px)',
              fontWeight: 900, color: colors.cream, lineHeight: 1,
            }}>
              Certifications<br/>
              <span style={{ color: colors.lime, fontStyle: 'italic' }}>&amp; distinctions</span>
            </h2>
          </div>

          {/* Grille certifs */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
            gap: '16px',
          }}>
            {certifications.map((c, i) => <CertCard key={c.title} c={c} index={i}/>)}
          </div>
        </div>
      </section>

      {/* ══ BLOC 2 — CLAIR : Compétences + Outils + Langues ══ */}
      <section
        className="torn-top"
        style={{
          background: colors.cream2,
          padding: 'clamp(60px,10vw,100px) clamp(20px,5vw,56px)',
        }}
      >
        <div className="section-inner">

          {/* Header */}
          <div className="reveal" style={{ marginBottom: 'clamp(40px,6vw,64px)' }}>
            <span className="eyebrow">Savoir-faire</span>
            <h2 className="section-title">
              Compétences &amp; <span className="acc">outils</span>
            </h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            gap: 'clamp(40px,6vw,72px)',
            alignItems: 'start',
          }}>

            {/* ── COL GAUCHE : Tech + Soft ── */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>

              {/* Tech */}
              <div className="reveal">
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '10px',
                  marginBottom: '24px',
                }}>
                  <div style={{
                    width: '32px', height: '32px', borderRadius: '6px',
                    background: colors.green,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Icon name="Code2" size={16} color={colors.lime} strokeWidth={1.8}/>
                  </div>
                  <div style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: '22px', letterSpacing: '2px', color: colors.ink,
                  }}>Techniques</div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                  {techSkills.map((s, i) => (
                    <div key={s.label}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                          <Icon name={s.icon} size={13} color={colors.green} strokeWidth={1.8}/>
                          <span style={{
                            fontFamily: "'DM Sans', sans-serif",
                            fontSize: '13px', fontWeight: 600, color: colors.ink,
                          }}>{s.label}</span>
                        </div>
                      </div>
                      <ProgressBar level={s.level} color={colors.green} delay={i * 0.08}/>
                    </div>
                  ))}
                </div>
              </div>

              {/* Soft */}
              <div className="reveal d1">
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '10px',
                  marginBottom: '24px',
                }}>
                  <div style={{
                    width: '32px', height: '32px', borderRadius: '6px',
                    background: colors.lime,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Icon name="Sparkles" size={16} color={colors.green} strokeWidth={1.8}/>
                  </div>
                  <div style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: '22px', letterSpacing: '2px', color: colors.ink,
                  }}>Soft Skills</div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                  {softSkills.map((s, i) => (
                    <div key={s.label}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                          <Icon name={s.icon} size={13} color={colors.lime} strokeWidth={1.8} style={{ filter: 'brightness(.7)' }}/>
                          <span style={{
                            fontFamily: "'DM Sans', sans-serif",
                            fontSize: '13px', fontWeight: 600, color: colors.ink,
                          }}>{s.label}</span>
                        </div>
                      </div>
                      <ProgressBar level={s.level} color={colors.lime} delay={i * 0.08}/>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ── COL DROITE : Outils + Langues ── */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>

              {/* Outils */}
              <div className="reveal d2">
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '10px',
                  marginBottom: '24px',
                }}>
                  <div style={{
                    width: '32px', height: '32px', borderRadius: '6px',
                    background: colors.ink,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Icon name="Wrench" size={16} color={colors.cream} strokeWidth={1.8}/>
                  </div>
                  <div style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: '22px', letterSpacing: '2px', color: colors.ink,
                  }}>Outils</div>
                </div>

                {/* Filtre catégorie */}
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>
                  {['Tous', 'Dev', 'Design', 'Contenu', 'Marketing', 'Prod', 'IA'].map(cat => (
                    <button
                      key={cat}
                      onClick={() => setActiveCat(cat === 'Tous' ? null : cat)}
                      style={{
                        padding: '4px 12px',
                        borderRadius: '20px',
                        border: `1px solid ${(cat === 'Tous' && !activecat) || activecat === cat ? colors.green : 'rgba(37,79,36,.2)'}`,
                        background: (cat === 'Tous' && !activecat) || activecat === cat ? colors.green : 'transparent',
                        color: (cat === 'Tous' && !activecat) || activecat === cat ? colors.cream : colors.ink3,
                        fontSize: '9px', letterSpacing: '1.5px',
                        textTransform: 'uppercase', fontWeight: 700,
                        fontFamily: "'DM Sans', sans-serif",
                        cursor: 'pointer', transition: 'all .2s ease',
                      }}
                    >{cat}</button>
                  ))}
                </div>

                {/* Pills outils */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                  {tools
                    .filter(t => !activecat || t.cat === activecat)
                    .map(t => (
                    <div key={t.label} style={{
                      display: 'flex', alignItems: 'center', gap: '7px',
                      background: colors.cream,
                      border: `1px solid rgba(37,79,36,.12)`,
                      borderRadius: '6px',
                      padding: '8px 14px',
                      transition: 'all .25s ease',
                      cursor: 'default',
                    }}
                      onMouseEnter={e => {
                        e.currentTarget.style.background = colors.green
                        e.currentTarget.style.borderColor = colors.green
                        e.currentTarget.querySelectorAll('span').forEach(s => s.style.color = colors.cream)
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.background = colors.cream
                        e.currentTarget.style.borderColor = 'rgba(37,79,36,.12)'
                        e.currentTarget.querySelectorAll('span').forEach(s => s.style.color = '')
                      }}
                    >
                      <Icon name={t.icon} size={13} color={colors.green} strokeWidth={1.8}/>
                      <span style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: '12px', fontWeight: 600, color: colors.ink,
                        transition: 'color .25s ease',
                      }}>{t.label}</span>
                      <span style={{
                        fontSize: '8px', letterSpacing: '1.5px',
                        textTransform: 'uppercase', fontWeight: 700,
                        color: CAT_COLORS[t.cat], opacity: .7,
                        transition: 'color .25s ease',
                      }}>{t.cat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Langues */}
              <div className="reveal d3">
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '10px',
                  marginBottom: '24px',
                }}>
                  <div style={{
                    width: '32px', height: '32px', borderRadius: '6px',
                    background: `rgba(189,206,94,.3)`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Icon name="Languages" size={16} color={colors.green} strokeWidth={1.8}/>
                  </div>
                  <div style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: '22px', letterSpacing: '2px', color: colors.ink,
                  }}>Langues</div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {languages.map((l, i) => (
                    <div key={l.label}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span style={{ fontSize: '18px' }}>{l.flag}</span>
                          <span style={{
                            fontFamily: "'DM Sans', sans-serif",
                            fontSize: '13px', fontWeight: 600, color: colors.ink,
                          }}>{l.label}</span>
                        </div>
                        <span style={{
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: '11px', color: colors.ink3,
                          fontStyle: 'italic',
                        }}>{l.note}</span>
                      </div>
                      <ProgressBar level={l.level} color={colors.green} delay={i * 0.1}/>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
    </>
  )
}