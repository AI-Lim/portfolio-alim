import { useReveal } from '../hooks/useReveal'
import { colors, badges } from '../tokens'
import Icon from '../components/Icon'
import photo from '../assets/photo.jpg'

/* ─── Champ passeport ────────────────────────────────────────────── */
function Field({ label, value, accent = false, wide = false }) {
  return (
    <div style={{
      gridColumn: wide ? 'span 2' : 'span 1',
      borderBottom: '1px solid rgba(37,79,36,.13)',
      paddingBottom: '10px',
    }}>
      <div style={{
        fontSize: '8px', letterSpacing: '2.5px', textTransform: 'uppercase',
        fontFamily: "'DM Sans', sans-serif", fontWeight: 700,
        color: colors.ink3, marginBottom: '5px',
      }}>{label}</div>
      <div style={{
        fontFamily: accent ? "'Bebas Neue', sans-serif" : "'DM Sans', sans-serif",
        fontSize: accent ? 'clamp(18px, 2.5vw, 24px)' : 'clamp(12px, 1.5vw, 14px)',
        fontWeight: accent ? 400 : 600,
        color: accent ? colors.green : colors.ink,
        letterSpacing: accent ? '2px' : '0.3px',
        lineHeight: 1.2,
      }}>{value}</div>
    </div>
  )
}

/* ─── Badge enrichi ──────────────────────────────────────────────── */
function Badge({ b }) {
  return (
    <div
      style={{
        background: colors.cream,
        border: `1px solid rgba(37,79,36,.1)`,
        borderRadius: '6px',
        padding: '20px',
        display: 'flex', flexDirection: 'column', gap: '14px',
        cursor: 'default',
        transition: 'all .35s cubic-bezier(.22,1,.36,1)',
        position: 'relative',
        overflow: 'hidden',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-4px)'
        e.currentTarget.style.boxShadow = '0 16px 40px rgba(37,79,36,.13)'
        e.currentTarget.style.borderColor = `${colors.lime}80`
        e.currentTarget.querySelector('.badge-icon').style.background = colors.green
        e.currentTarget.querySelector('.badge-icon svg') && (e.currentTarget.querySelector('.badge-icon svg').style.color = colors.cream)
        e.currentTarget.querySelector('.badge-bar').style.width = '100%'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.boxShadow = 'none'
        e.currentTarget.style.borderColor = 'rgba(37,79,36,.1)'
        e.currentTarget.querySelector('.badge-icon').style.background = 'rgba(37,79,36,.07)'
        e.currentTarget.querySelector('.badge-bar').style.width = '0%'
      }}
    >
      {/* Barre d'accentuation top */}
      <div className="badge-bar" style={{
        position: 'absolute', top: 0, left: 0,
        height: '2px', width: '0%',
        background: `linear-gradient(to right, ${colors.green}, ${colors.lime})`,
        transition: 'width .4s ease',
        borderRadius: '6px 6px 0 0',
      }}/>

      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        {/* Icône grande */}
        <div className="badge-icon" style={{
          width: '48px', height: '48px',
          background: 'rgba(37,79,36,.07)',
          borderRadius: '8px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
          transition: 'background .35s ease',
        }}>
          <Icon name={b.icon} size={22} color={colors.green} strokeWidth={1.6}/>
        </div>

        {/* Tag catégorie */}
        {b.tag && (
          <div style={{
            fontSize: '8px', letterSpacing: '2px', textTransform: 'uppercase',
            fontWeight: 700, color: colors.lime,
            filter: 'brightness(.75)',
            fontFamily: "'DM Sans', sans-serif",
          }}>{b.tag}</div>
        )}
      </div>

      <div>
        <div style={{
          fontSize: 'clamp(13px, 1.5vw, 15px)', fontWeight: 700,
          color: colors.ink, marginBottom: '5px',
          fontFamily: "'DM Sans', sans-serif",
        }}>{b.title}</div>
        <div style={{
          fontSize: '12px', color: colors.ink3, lineHeight: 1.6,
          fontFamily: "'DM Sans', sans-serif",
        }}>{b.sub}</div>
      </div>
    </div>
  )
}

/* ─── ABOUT ──────────────────────────────────────────────────────── */
export default function About() {
  useReveal()

  return (
    <section
      id="about"
      className="torn-top"
      style={{
        background: colors.cream2,
        padding: 'clamp(60px,10vw,100px) clamp(20px,5vw,56px)',
      }}
    >
      <div className="section-inner">

        {/* Eyebrow */}
        <div className="reveal" style={{ marginBottom: '48px' }}>
          <span className="eyebrow">À propos</span>
          <h2 className="section-title">
            Qui suis-<span className="acc">je</span>
          </h2>
        </div>

        {/* ── CITATION HERO ── */}
        <div className="reveal" style={{ marginBottom: 'clamp(48px,7vw,80px)' }}>
          <div style={{ position: 'relative', display: 'inline-block' }}>
            {/* Guillemet décoratif */}
            <div style={{
              position: 'absolute',
              top: '-24px', left: '-16px',
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(80px, 14vw, 140px)',
              color: colors.lime,
              opacity: 0.18,
              lineHeight: 1,
              userSelect: 'none',
              pointerEvents: 'none',
            }}>"</div>

            <blockquote style={{ margin: 0, padding: '0 0 0 8px' }}>
              <div style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(28px, 5.5vw, 64px)',
                fontWeight: 900,
                lineHeight: 1.1,
                color: colors.ink,
                letterSpacing: '-1px',
              }}>
                Je suis{' '}
                <em style={{
                  color: colors.green,
                  fontStyle: 'italic',
                  position: 'relative',
                }}>
                  multipotentiel.
                  {/* Soulignement décoratif */}
                  <svg
                    viewBox="0 0 300 12"
                    style={{
                      position: 'absolute',
                      bottom: '-6px', left: 0,
                      width: '100%', height: '10px',
                      overflow: 'visible',
                    }}
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M 0 8 Q 75 2 150 8 Q 225 14 300 8"
                      stroke={colors.lime}
                      strokeWidth="2.5"
                      fill="none"
                      strokeLinecap="round"
                      opacity="0.7"
                    />
                  </svg>
                </em>
              </div>
              <div style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(28px, 5.5vw, 64px)',
                fontWeight: 900,
                lineHeight: 1.1,
                color: colors.ink,
                letterSpacing: '-1px',
                marginTop: '8px',
              }}>
                Je refuse de{' '}
                <span style={{
                  color: 'transparent',
                  WebkitTextStroke: `2px ${colors.green}`,
                }}>choisir.</span>
              </div>
            </blockquote>
          </div>
        </div>

        {/* Grid principale */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
          gap: 'clamp(32px, 5vw, 64px)',
          alignItems: 'start',
        }}>

          {/* ── CARTE D'IDENTITÉ ── */}
          <div className="reveal" style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>

            {/* En-tête passeport */}
            <div style={{
              background: colors.green,
              borderRadius: '10px 10px 0 0',
              padding: '18px 24px',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}>
              <div>
                <div style={{
                  fontSize: '8px', letterSpacing: '3px', textTransform: 'uppercase',
                  color: 'rgba(245,242,235,.5)', fontFamily: "'DM Sans',sans-serif", fontWeight: 700,
                  marginBottom: '4px',
                }}>République du Créatif</div>
                <div style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: '22px', letterSpacing: '3px', color: colors.cream,
                }}>CARTE D'IDENTITÉ</div>
              </div>
              <div style={{
                width: '40px', height: '40px', borderRadius: '50%',
                border: '2px solid rgba(245,242,235,.25)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Icon name="Fingerprint" size={20} color="rgba(245,242,235,.6)" strokeWidth={1.4}/>
              </div>
            </div>

            {/* Corps de la carte */}
            <div style={{
              background: '#fff',
              border: '1px solid rgba(37,79,36,.1)',
              borderTop: 'none',
              borderRadius: '0 0 10px 10px',
              padding: '24px',
              display: 'flex', flexDirection: 'column', gap: '0',
            }}>
              {/* Photo + champs principaux */}
              <div style={{ display: 'flex', gap: '20px', marginBottom: '24px' }}>
                {/* Photo */}
                <div style={{
                  width: '90px', flexShrink: 0,
                  border: '2px solid rgba(37,79,36,.12)',
                  borderRadius: '4px', overflow: 'hidden',
                  aspectRatio: '3/4',
                }}>
                  <img
                    src={photo}
                    alt="Alim Bachabi"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', filter: 'sepia(6%) contrast(1.05)' }}
                  />
                </div>

                {/* Nom + identité */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '12px', justifyContent: 'center' }}>
                  <div style={{ borderBottom: '1px solid rgba(37,79,36,.13)', paddingBottom: '10px' }}>
                    <div style={{ fontSize: '8px', letterSpacing: '2.5px', textTransform: 'uppercase', fontFamily: "'DM Sans',sans-serif", fontWeight: 700, color: colors.ink3, marginBottom: '5px' }}>Nom complet</div>
                    <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 'clamp(20px,3vw,28px)', color: colors.green, letterSpacing: '2px', lineHeight: 1.1 }}>ALIM<br/>BACHABI</div>
                  </div>
                  <div style={{ borderBottom: '1px solid rgba(37,79,36,.13)', paddingBottom: '10px' }}>
                    <div style={{ fontSize: '8px', letterSpacing: '2.5px', textTransform: 'uppercase', fontFamily: "'DM Sans',sans-serif", fontWeight: 700, color: colors.ink3, marginBottom: '5px' }}>Titre</div>
                    <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: '12px', fontWeight: 600, color: colors.ink }}>The CreaBuilder</div>
                  </div>
                </div>
              </div>

              {/* Grille de champs */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px 24px', marginBottom: '24px' }}>
                <Field label="Nationalité" value="Béninois 🇧🇯" />
                <Field label="Ville" value="Cotonou" />
                <Field label="Formation" value="Licence IA — IFRI-UAC" accent />
                <Field label="Statut" value="Fondateur · Étudiant" accent />
                <Field label="Entreprises" value="SMARTB · BAYO" wide />
                <Field label="Passions" value="IA · Danse · Storytelling · Création" wide />
              </div>

              {/* Citation MRZ style */}
              <div style={{
                background: 'rgba(37,79,36,.04)',
                border: '1px dashed rgba(37,79,36,.15)',
                borderRadius: '4px',
                padding: '12px 16px',
                fontFamily: "'Courier New', monospace",
                fontSize: '10px',
                color: colors.ink3,
                letterSpacing: '1.5px',
                lineHeight: 1.8,
                userSelect: 'none',
              }}>
                BACHABI{'<'}{'<'}ALIM{'<'}{'<'}{'<'}{'<'}CREABUILDER{'<'}{'<'}BJ<br/>
                IA{'<'}DANSE{'<'}STORYTELLING{'<'}{'<'}{'<'}2025{'<'}{'<'}{'<'}
              </div>

             
            </div>
            

            {/* Citation */}
            <blockquote style={{
              marginTop: '24px',
              borderLeft: `3px solid ${colors.lime}`,
              padding: '14px 20px',
              background: 'rgba(189,206,94,.07)',
              borderRadius: '0 4px 4px 0',
              fontFamily: "'Caveat', cursive",
              fontSize: 'clamp(17px,2.2vw,21px)',
              color: colors.green, lineHeight: 1.6,
            }}>
              "Je crée. Je construis. Je laisse une trace."
            </blockquote>
          </div>

          {/* ── BADGES ENRICHIS ── */}
          <div className="reveal d2" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {/* Titre colonne */}
            <div style={{
              fontSize: '9px', letterSpacing: '3px', textTransform: 'uppercase',
              fontFamily: "'DM Sans',sans-serif", fontWeight: 700,
              color: colors.ink3, marginBottom: '8px',
              display: 'flex', alignItems: 'center', gap: '10px',
            }}>
              <div style={{ flex: 1, height: '1px', background: 'rgba(37,79,36,.12)' }}/>
              Expériences
              <div style={{ flex: 1, height: '1px', background: 'rgba(37,79,36,.12)' }}/>
            </div>

            {badges.map(b => <Badge key={b.title} b={b}/>)}
          </div>

        </div>
      </div>
    </section>
  )
}