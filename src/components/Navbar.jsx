import { useState, useEffect, useRef } from 'react'
import { colors, siteData } from '../tokens'
import Icon from './Icon'

/* ─── Liens nav ──────────────────────────────────────────────────── */
const PRIMARY_LINKS = [
  { label: 'À propos',  href: '#about'    },
  { label: 'Univers',   href: '#universe' },
  { label: 'Ventures',  href: '#ventures' },
  { label: 'Projets',   href: '#projects' },
  { label: 'Services',  href: '#services' },
]

const MORE_LINKS = [
  { label: 'Skills',   href: '#skills', icon: 'Code2'    },
  { label: 'Journal',  href: '#blog',   icon: 'PenLine'  },
  { label: 'Contact',  href: '#contact',icon: 'Mail'     },
]

const ALL_MOBILE = [...PRIMARY_LINKS, ...MORE_LINKS]

/* ─── NavLink desktop ────────────────────────────────────────────── */
function NavLink({ href, children, onClick }) {
  const [hovered, setHovered] = useState(false)
  return (
    <a
      href={href}
      onClick={onClick}
      style={{
        fontFamily: "'DM Sans', sans-serif",
        fontSize: '11px', fontWeight: 600,
        color: hovered ? colors.green : colors.ink2,
        textDecoration: 'none',
        letterSpacing: '2px', textTransform: 'uppercase',
        paddingBottom: '4px',
        borderBottom: hovered ? `2px solid ${colors.lime}` : '2px solid transparent',
        transition: 'all .2s',
        whiteSpace: 'nowrap',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >{children}</a>
  )
}

/* ─── Menu "Plus" dropdown ───────────────────────────────────────── */
function MoreMenu() {
  const [open, setOpen] = useState(false)
  const ref = useRef()

  // Fermer si clic dehors
  useEffect(() => {
    const fn = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', fn)
    return () => document.removeEventListener('mousedown', fn)
  }, [])

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          display: 'flex', alignItems: 'center', gap: '5px',
          background: 'none', border: 'none', cursor: 'pointer',
          fontFamily: "'DM Sans', sans-serif",
          fontSize: '11px', fontWeight: 600,
          color: open ? colors.green : colors.ink2,
          letterSpacing: '2px', textTransform: 'uppercase',
          paddingBottom: '4px',
          borderBottom: open ? `2px solid ${colors.lime}` : '2px solid transparent',
          transition: 'all .2s',
          padding: '0 0 4px 0',
        }}
      >
        Plus
        <Icon
          name="ChevronDown"
          size={12}
          color={open ? colors.green : colors.ink2}
          strokeWidth={2.5}
          style={{
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform .25s ease',
          }}
        />
      </button>

      {/* Dropdown */}
      {open && (
        <div style={{
          position: 'absolute', top: 'calc(100% + 14px)', right: 0,
          background: colors.cream,
          border: '1px solid rgba(37,79,36,.1)',
          borderRadius: '8px',
          boxShadow: '0 16px 40px rgba(37,79,36,.12)',
          minWidth: '180px',
          overflow: 'hidden',
          animation: 'slideDown .2s ease both',
          zIndex: 100,
        }}>
          {MORE_LINKS.map((l, i) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{
                display: 'flex', alignItems: 'center', gap: '12px',
                padding: '12px 18px',
                textDecoration: 'none',
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '12px', fontWeight: 600,
                letterSpacing: '1.5px', textTransform: 'uppercase',
                color: colors.ink2,
                borderBottom: i < MORE_LINKS.length - 1 ? '1px solid rgba(37,79,36,.06)' : 'none',
                transition: 'all .2s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'rgba(37,79,36,.04)'
                e.currentTarget.style.color = colors.green
                e.currentTarget.style.paddingLeft = '22px'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'transparent'
                e.currentTarget.style.color = colors.ink2
                e.currentTarget.style.paddingLeft = '18px'
              }}
            >
              <div style={{
                width: '28px', height: '28px', borderRadius: '6px',
                background: 'rgba(37,79,36,.07)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                <Icon name={l.icon} size={13} color={colors.green} strokeWidth={1.8}/>
              </div>
              {l.label}
            </a>
          ))}
        </div>
      )}
    </div>
  )
}

/* ─── NAVBAR ─────────────────────────────────────────────────────── */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen]  = useState(false)
  const [hidden, setHidden]      = useState(false)

  const lastY = useRef(0)

  useEffect(() => {
    const fn = () => {
      const y = window.scrollY
      setScrolled(y > 60)
      if (y > lastY.current + 10 && y > 120) {
        setHidden(true)
        setMenuOpen(false)
      } else if (y < lastY.current - 8) {
        setHidden(false)
      }
      lastY.current = y
    }
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, width: '100%', zIndex: 900,
        padding: '18px clamp(20px,5vw,56px)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        background: scrolled ? 'rgba(245,242,235,.94)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        boxShadow: scrolled ? '0 2px 32px rgba(37,79,36,.08)' : 'none',
        transform: hidden ? 'translateY(-110%)' : 'translateY(0)',
        transition: 'all .4s cubic-bezier(.22,1,.36,1)',
        boxSizing: 'border-box',
      }}>

        {/* Logo */}
        <a href="#hero" style={{ textDecoration: 'none', lineHeight: 1, flexShrink: 0 }}>
          <div style={{
            fontFamily: "'Caveat', cursive",
            fontSize: '11px', letterSpacing: '3px',
            color: colors.lime, filter: 'brightness(.7)',
            textTransform: 'uppercase',
          }}>the</div>
          <div style={{
            fontFamily: "'Caveat', cursive",
            fontSize: '26px', fontWeight: 700,
            color: colors.green, lineHeight: 1,
          }}>CreaBuilder</div>
        </a>

        {/* Desktop nav */}
        <ul className="hide-mobile" style={{
          display: 'flex', gap: 'clamp(12px,2vw,28px)',
          listStyle: 'none', alignItems: 'center', margin: 0, padding: 0,
        }}>
          {PRIMARY_LINKS.map(link => (
            <li key={link.label}>
              <NavLink href={link.href}>{link.label}</NavLink>
            </li>
          ))}
          <li><MoreMenu /></li>
          <li>
            <a
              href="#contact"
              className="btn btn-fill"
              style={{
                fontSize: '11px', padding: '10px 20px',
                display: 'flex', alignItems: 'center', gap: '6px',
                whiteSpace: 'nowrap',
              }}
            >
              Travailler ensemble
              <Icon name="ArrowUpRight" size={13} color={colors.cream}/>
            </a>
          </li>
        </ul>

        {/* Hamburger mobile */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="hide-desktop"
          aria-label="Menu"
          style={{
            background: 'none', border: 'none', cursor: 'pointer',
            display: 'flex', flexDirection: 'column', gap: '5px', padding: '4px',
          }}
        >
          {menuOpen
            ? <Icon name="X" size={24} color={colors.green}/>
            : <Icon name="Menu" size={24} color={colors.green}/>
          }
        </button>
      </nav>

      {/* ── Mobile overlay ── */}
      <div style={{
        position: 'fixed', inset: 0,
        background: colors.green, zIndex: 800,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        gap: '4px',
        opacity: menuOpen ? 1 : 0,
        pointerEvents: menuOpen ? 'all' : 'none',
        transition: 'opacity .35s',
      }}>
        {ALL_MOBILE.map((link, i) => (
          <a
            key={link.label}
            href={link.href}
            onClick={() => setMenuOpen(false)}
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: 'clamp(32px,7vw,52px)',
              color: colors.cream,
              textDecoration: 'none',
              letterSpacing: '4px',
              opacity: menuOpen ? 1 : 0,
              transform: menuOpen ? 'translateY(0)' : 'translateY(20px)',
              transition: `all .4s ${i * .05}s`,
              display: 'flex', alignItems: 'center', gap: '12px',
            }}
          >
            {link.label}
          </a>
        ))}

        <a
          href={`mailto:${siteData.email}`}
          style={{
            fontFamily: "'Caveat', cursive",
            fontSize: '16px', color: colors.lime,
            textDecoration: 'none',
            marginTop: '20px',
            display: 'flex', alignItems: 'center', gap: '8px',
            opacity: menuOpen ? 1 : 0,
            transition: 'opacity .4s .4s',
          }}
        >
          <Icon name="Mail" size={16} color={colors.lime}/>
          {siteData.email}
        </a>
      </div>

      <style>{`
        @media(max-width:768px){
          .hide-mobile { display: none !important; }
        }
        @media(min-width:769px){
          .hide-desktop { display: none !important; }
        }
      `}</style>
    </>
  )
}