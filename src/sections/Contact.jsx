import { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'
import { useReveal } from '../hooks/useReveal'
import { colors, contactItems } from '../tokens'
import Icon from '../components/Icon'

const EMAILJS_SERVICE  = 'service_85076kf'
const EMAILJS_TEMPLATE = 'template_pw99zzb'
const EMAILJS_KEY      = 'Rj8kmVztUqEyjhBDn'

/* ─── Input stylisé ─────────────────────────────────────────────── */
function Input({ label, type = 'text', name, placeholder, value, onChange, required }) {
  const [focused, setFocused] = useState(false)
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
      <label style={{
        fontSize: '9px', letterSpacing: '2.5px', textTransform: 'uppercase',
        fontWeight: 700, color: 'rgba(245,242,235,.4)',
        fontFamily: "'DM Sans', sans-serif",
      }}>{label}</label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          background: focused ? 'rgba(255,255,255,.09)' : 'rgba(255,255,255,.05)',
          border: `1px solid ${focused ? colors.lime + '60' : 'rgba(255,255,255,.08)'}`,
          borderRadius: '4px',
          padding: '13px 16px',
          fontFamily: "'DM Sans', sans-serif",
          fontSize: '14px',
          color: colors.cream,
          outline: 'none',
          transition: 'all .25s ease',
          width: '100%',
          boxSizing: 'border-box',
        }}
      />
    </div>
  )
}

function Textarea({ label, name, placeholder, value, onChange, required }) {
  const [focused, setFocused] = useState(false)
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
      <label style={{
        fontSize: '9px', letterSpacing: '2.5px', textTransform: 'uppercase',
        fontWeight: 700, color: 'rgba(245,242,235,.4)',
        fontFamily: "'DM Sans', sans-serif",
      }}>{label}</label>
      <textarea
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        rows={5}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          background: focused ? 'rgba(255,255,255,.09)' : 'rgba(255,255,255,.05)',
          border: `1px solid ${focused ? colors.lime + '60' : 'rgba(255,255,255,.08)'}`,
          borderRadius: '4px',
          padding: '13px 16px',
          fontFamily: "'DM Sans', sans-serif",
          fontSize: '14px',
          color: colors.cream,
          outline: 'none',
          resize: 'none',
          transition: 'all .25s ease',
          width: '100%',
          boxSizing: 'border-box',
        }}
      />
    </div>
  )
}

/* ─── CONTACT ────────────────────────────────────────────────────── */
export default function Contact() {
  useReveal()
  const formRef = useRef()
  const [form, setForm]     = useState({ from_name: '', from_email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async () => {
    if (!form.from_name || !form.from_email || !form.message) return
    setStatus('sending')
    try {
      await emailjs.send(EMAILJS_SERVICE, EMAILJS_TEMPLATE, {
        from_name:  form.from_name,
        from_email: form.from_email,
        message:    form.message,
      }, EMAILJS_KEY)
      setStatus('sent')
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  return (
    <section
      id="contact"
      className="torn-top"
      style={{
        background: colors.green,
        padding: 'clamp(60px,10vw,100px) clamp(20px,5vw,56px)',
        position: 'relative', overflow: 'hidden',
      }}
    >
      {/* Watermark */}
      <div style={{
        position: 'absolute', bottom: '-40px', right: '-10px',
        fontFamily: "'Bebas Neue', sans-serif",
        fontSize: 'clamp(100px,22vw,280px)',
        color: 'rgba(255,255,255,.03)',
        pointerEvents: 'none', letterSpacing: '-8px',
        userSelect: 'none', lineHeight: 1,
      }}>TALK</div>

      {/* Cercles déco */}
      <div style={{
        position: 'absolute', top: '-80px', left: '-80px',
        width: '300px', height: '300px', borderRadius: '50%',
        border: '1px solid rgba(189,206,94,.08)',
        pointerEvents: 'none',
      }}/>
      <div style={{
        position: 'absolute', top: '-40px', left: '-40px',
        width: '180px', height: '180px', borderRadius: '50%',
        border: '1px solid rgba(189,206,94,.06)',
        pointerEvents: 'none',
      }}/>

      <div className="section-inner" style={{ position: 'relative', zIndex: 5 }}>

        {/* Header centré */}
        <div className="reveal" style={{ textAlign: 'center', marginBottom: 'clamp(48px,7vw,80px)' }}>
          {/* Badge disponibilité */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'rgba(189,206,94,.12)',
            border: '1px solid rgba(189,206,94,.3)',
            borderRadius: '20px',
            padding: '6px 16px',
            marginBottom: '24px',
          }}>
            <div style={{
              width: '7px', height: '7px', borderRadius: '50%',
              background: colors.lime,
              boxShadow: `0 0 8px ${colors.lime}`,
              animation: 'pulse 2s ease-in-out infinite',
            }}/>
            <span style={{
              fontSize: '10px', letterSpacing: '2px', textTransform: 'uppercase',
              fontWeight: 700, color: colors.lime,
              fontFamily: "'DM Sans', sans-serif",
            }}>Disponible pour des projets</span>
          </div>

          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(36px,6vw,72px)',
            fontWeight: 900, color: colors.cream,
            lineHeight: 1, marginBottom: '16px',
          }}>
            Travaillons<br/>
            <span style={{ color: colors.lime, fontStyle: 'italic' }}>ensemble</span>
          </h2>

          <p style={{
            fontFamily: "'Caveat', cursive",
            fontSize: '20px', color: 'rgba(245,242,235,.5)',
          }}>
            Un projet ? Une collab ? Une idée folle ? Je suis là.
          </p>
        </div>

        {/* Grid principale */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
          gap: 'clamp(32px,5vw,64px)',
          alignItems: 'start',
        }}>

          {/* ── COLONNE GAUCHE : infos contact ── */}
          <div className="reveal">

            {/* Temps de réponse */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: '12px',
              background: 'rgba(255,255,255,.04)',
              border: '1px solid rgba(255,255,255,.06)',
              borderRadius: '8px',
              padding: '16px 18px',
              marginBottom: '24px',
            }}>
              <div style={{
                width: '40px', height: '40px', borderRadius: '8px',
                background: 'rgba(189,206,94,.12)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                <Icon name="Clock" size={18} color={colors.lime} strokeWidth={1.6}/>
              </div>
              <div>
                <div style={{
                  fontSize: '11px', fontWeight: 700, color: colors.cream,
                  fontFamily: "'DM Sans', sans-serif", marginBottom: '2px',
                }}>Temps de réponse</div>
                <div style={{
                  fontSize: '12px', color: 'rgba(245,242,235,.45)',
                  fontFamily: "'DM Sans', sans-serif",
                }}>Généralement sous 24h</div>
              </div>
            </div>

            {/* Items contact */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {contactItems.map(item => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  style={{
                    display: 'flex', alignItems: 'center', gap: '14px',
                    textDecoration: 'none', color: colors.cream,
                    padding: '14px 16px',
                    background: 'rgba(255,255,255,.04)',
                    border: '1px solid rgba(255,255,255,.06)',
                    borderRadius: '8px',
                    transition: 'all .3s ease',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = 'rgba(189,206,94,.1)'
                    e.currentTarget.style.borderColor = 'rgba(189,206,94,.25)'
                    e.currentTarget.style.transform = 'translateX(6px)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = 'rgba(255,255,255,.04)'
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,.06)'
                    e.currentTarget.style.transform = 'translateX(0)'
                  }}
                >
                  <div style={{
                    width: '38px', height: '38px',
                    background: colors.lime,
                    borderRadius: '6px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    <Icon name={item.icon} size={17} color={colors.green} strokeWidth={2}/>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{
                      fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase',
                      color: 'rgba(245,242,235,.35)',
                      fontFamily: "'DM Sans', sans-serif", fontWeight: 700,
                      marginBottom: '3px',
                    }}>{item.label}</div>
                    <div style={{
                      fontSize: '13px', fontWeight: 600, color: colors.lime,
                      fontFamily: "'DM Sans', sans-serif",
                    }}>{item.val}</div>
                  </div>
                  <Icon name="ArrowUpRight" size={14} color="rgba(189,206,94,.3)" strokeWidth={2}/>
                </a>
              ))}
            </div>
          </div>

          {/* ── COLONNE DROITE : formulaire ── */}
          <div className="reveal d2">
            {status === 'sent' ? (
              /* ── État succès ── */
              <div style={{
                textAlign: 'center', padding: 'clamp(48px,8vw,80px) 24px',
                background: 'rgba(255,255,255,.04)',
                border: '1px solid rgba(189,206,94,.2)',
                borderRadius: '12px',
                animation: 'fadeUp .5s ease both',
              }}>
                <div style={{
                  width: '72px', height: '72px',
                  background: 'rgba(189,206,94,.15)',
                  borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 20px',
                  border: `2px solid ${colors.lime}40`,
                }}>
                  <Icon name="Check" size={34} color={colors.lime} strokeWidth={2}/>
                </div>
                <h3 style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: '28px', fontWeight: 700,
                  color: colors.lime, marginBottom: '12px',
                }}>Message envoyé !</h3>
                <p style={{
                  fontFamily: "'Caveat', cursive",
                  fontSize: '18px', color: 'rgba(245,242,235,.6)',
                  lineHeight: 1.6,
                }}>
                  Je reviens vers toi très vite.<br/>Merci ! ✦
                </p>
                <button
                  onClick={() => { setStatus('idle'); setForm({ from_name: '', from_email: '', message: '' }) }}
                  style={{
                    marginTop: '24px',
                    background: 'transparent',
                    border: `1px solid rgba(189,206,94,.3)`,
                    borderRadius: '4px',
                    padding: '10px 24px',
                    color: colors.lime,
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '11px', fontWeight: 700,
                    letterSpacing: '2px', textTransform: 'uppercase',
                    cursor: 'pointer',
                    transition: 'all .3s ease',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(189,206,94,.1)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              /* ── Formulaire ── */
              <div style={{
                background: 'rgba(255,255,255,.04)',
                border: '1px solid rgba(255,255,255,.07)',
                borderRadius: '12px',
                padding: 'clamp(24px,4vw,40px)',
                display: 'flex', flexDirection: 'column', gap: '18px',
              }}>
                {/* Titre form */}
                <div style={{ marginBottom: '4px' }}>
                  <div style={{
                    fontFamily: "'Bebas Neue', sans-serif",
                    fontSize: '28px', letterSpacing: '2px',
                    color: colors.cream, marginBottom: '4px',
                  }}>Envoie-moi un message</div>
                  <div style={{
                    fontSize: '12px', color: 'rgba(245,242,235,.3)',
                    fontFamily: "'DM Sans', sans-serif",
                  }}>Tous les champs sont requis</div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <Input
                    label="Ton nom"
                    name="from_name"
                    placeholder="Qui es-tu ?"
                    value={form.from_name}
                    onChange={handleChange}
                    required
                  />
                  <Input
                    label="Ton email"
                    type="email"
                    name="from_email"
                    placeholder="ton@email.com"
                    value={form.from_email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <Textarea
                  label="Ton message"
                  name="message"
                  placeholder="Un projet, une collab, une idée folle..."
                  value={form.message}
                  onChange={handleChange}
                  required
                />

                {/* Erreur */}
                {status === 'error' && (
                  <div style={{
                    display: 'flex', alignItems: 'center', gap: '8px',
                    background: 'rgba(239,68,68,.1)',
                    border: '1px solid rgba(239,68,68,.2)',
                    borderRadius: '4px', padding: '10px 14px',
                  }}>
                    <Icon name="AlertCircle" size={14} color="#ef4444" strokeWidth={2}/>
                    <span style={{
                      fontSize: '12px', color: '#ef4444',
                      fontFamily: "'DM Sans', sans-serif",
                    }}>Une erreur s'est produite. Réessaie ou contacte-moi directement.</span>
                  </div>
                )}

                {/* Bouton envoyer */}
                <button
                  onClick={handleSubmit}
                  disabled={status === 'sending'}
                  style={{
                    background: status === 'sending' ? 'rgba(189,206,94,.5)' : colors.lime,
                    color: colors.green,
                    border: 'none',
                    borderRadius: '4px',
                    padding: '15px 28px',
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '11px', fontWeight: 700,
                    letterSpacing: '2px', textTransform: 'uppercase',
                    cursor: status === 'sending' ? 'not-allowed' : 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                    transition: 'all .3s ease',
                    width: '100%',
                  }}
                  onMouseEnter={e => { if (status !== 'sending') e.currentTarget.style.transform = 'translateY(-2px)' }}
                  onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  {status === 'sending' ? (
                    <>
                      <Icon name="Loader" size={14} color={colors.green} strokeWidth={2}/>
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      Envoyer le message
                      <Icon name="Send" size={14} color={colors.green} strokeWidth={2}/>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: .6; transform: scale(1.3); }
        }
      `}</style>
    </section>
  )
}