import { colors, socials, navLinks } from '../tokens'
import Icon from '../components/Icon'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer style={{
      background: colors.ink,
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Ligne de séparation top lime */}
      <div style={{
        height: '1px',
        background: `linear-gradient(to right, transparent, ${colors.lime}40, transparent)`,
      }}/>

      {/* Contenu principal */}
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: 'clamp(40px,6vw,64px) clamp(20px,5vw,56px) clamp(24px,4vw,40px)',
        display: 'grid',
        gridTemplateColumns: 'auto 1fr auto',
        alignItems: 'center',
        gap: '32px',
      }}>

        {/* Signature gauche */}
        <div>
          <a href="#hero" style={{ textDecoration: 'none', display: 'block' }}>
            <div style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 'clamp(32px,5vw,48px)',
              letterSpacing: '4px',
              color: colors.cream,
              lineHeight: 1,
              transition: 'color .3s ease',
            }}
              onMouseEnter={e => e.currentTarget.style.color = colors.lime}
              onMouseLeave={e => e.currentTarget.style.color = colors.cream}
            >ALIM</div>
          </a>
          <div style={{
            fontFamily: "'Caveat', cursive",
            fontSize: '13px',
            color: 'rgba(245,242,235,.25)',
            marginTop: '2px',
            letterSpacing: '0.5px',
          }}>The CreaBuilder ✦</div>
        </div>

        {/* Nav centre */}
        <nav style={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: 'clamp(16px,3vw,32px)',
        }}>
          {navLinks.map(l => (
            <a
              key={l.label}
              href={l.href}
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '10px', letterSpacing: '2px',
                textTransform: 'uppercase', fontWeight: 700,
                color: 'rgba(245,242,235,.25)',
                textDecoration: 'none',
                transition: 'color .2s ease',
              }}
              onMouseEnter={e => e.currentTarget.style.color = colors.lime}
              onMouseLeave={e => e.currentTarget.style.color = 'rgba(245,242,235,.25)'}
            >{l.label}</a>
          ))}
        </nav>

        {/* Socials droite */}
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          {socials.map(s => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              title={s.label}
              style={{
                width: '36px', height: '36px',
                borderRadius: '6px',
                border: '1px solid rgba(255,255,255,.08)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'all .25s ease',
                color: 'rgba(245,242,235,.3)',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = `${colors.lime}50`
                e.currentTarget.style.background = `rgba(189,206,94,.08)`
                e.currentTarget.style.color = colors.lime
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,.08)'
                e.currentTarget.style.background = 'transparent'
                e.currentTarget.style.color = 'rgba(245,242,235,.3)'
              }}
            >
              <Icon name={s.icon} size={15} color="currentColor" strokeWidth={1.8}/>
            </a>
          ))}
        </div>
      </div>

      {/* Bas de footer */}
      <div style={{
        borderTop: '1px solid rgba(255,255,255,.05)',
        padding: 'clamp(14px,2vw,20px) clamp(20px,5vw,56px)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '12px',
        maxWidth: '1200px',
        margin: '0 auto',
      }}>
        <p style={{
          fontSize: '11px',
          color: 'rgba(245,242,235,.18)',
          fontFamily: "'DM Sans', sans-serif",
          letterSpacing: '0.5px',
        }}>
          © {year} Abdel Alim Bachabi — Tous droits réservés
        </p>

        <div style={{
          display: 'flex', alignItems: 'center', gap: '6px',
          fontSize: '11px',
          color: 'rgba(245,242,235,.18)',
          fontFamily: "'DM Sans', sans-serif",
        }}>
          <span>Fait avec</span>
          <Icon name="Heart" size={11} color={colors.lime} strokeWidth={2} style={{ opacity: .7 }}/>
          <span>depuis Cotonou 🇧🇯</span>
        </div>
      </div>

      {/* Watermark ALIM fond */}
      <div style={{
        position: 'absolute',
        bottom: '-16px', left: '50%',
        transform: 'translateX(-50%)',
        fontFamily: "'Bebas Neue', sans-serif",
        fontSize: 'clamp(60px,12vw,140px)',
        color: 'rgba(255,255,255,.02)',
        letterSpacing: '16px',
        userSelect: 'none', pointerEvents: 'none',
        whiteSpace: 'nowrap',
        lineHeight: 1,
      }}>ALIM BACHABI</div>
    </footer>
  )
}