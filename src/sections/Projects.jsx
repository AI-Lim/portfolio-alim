import { useState } from 'react'
import { useReveal } from '../hooks/useReveal'
import { colors } from '../tokens'
import Icon from '../components/Icon'
import imgSweetEra from '../assets/design-sweet-era.png'
import imgClems    from '../assets/design-clems.png'
import imgSeoul    from '../assets/design-seoul-kpop.png'

/* ─── DATA projets ───────────────────────────────────────────────── */
const projects = [
  /* ── IA & Dev ── */
  {
    cat: 'IA & Dev',
    icon: 'TrendingUp',
    title: 'InsuranceApp',
    desc: 'Application IA de prédiction du prix de l\'assurance maladie des patients. Modèle de régression déployé en production.',
    techs: ['Python', 'Scikit-learn', 'Streamlit'],
    link: 'https://insurance-appp-jmhvajuqnkbdsc9xawcqsp.streamlit.app/',
    linkLabel: 'Voir l\'app',
    linkIcon: 'ExternalLink',
    featured: true,
  },
  {
    cat: 'IA & Dev',
    icon: 'Eye',
    title: 'StyleVision',
    desc: 'Application de segmentation et recommandation d\'images sur la mode. Déployée sur Hugging Face Spaces.',
    techs: ['Python', 'Segmentation', 'HuggingFace'],
    link: 'https://huggingface.co/spaces/AI-lim/StyleVision',
    linkLabel: 'Hugging Face',
    linkIcon: 'ExternalLink',
    featured: true,
  },
  {
    cat: 'IA & Dev',
    icon: 'Brain',
    title: 'ImageClassificator',
    desc: 'Modèle CNN basé sur MobileNetV2 pour classifier des images de chats et chiens. Architecture de transfer learning.',
    techs: ['Python', 'TensorFlow', 'MobileNetV2', 'CNN'],
    link: null,
    linkLabel: 'GitHub',
    linkIcon: 'Github',
  },
  {
    cat: 'IA & Dev',
    icon: 'Image',
    title: 'PixelCrafter',
    desc: 'Application de traitement d\'image multi-effets avec OpenCV, skimage et Gradio. Transformations en temps réel.',
    techs: ['Python', 'OpenCV', 'skimage', 'Gradio'],
    link: null,
    linkLabel: 'GitHub',
    linkIcon: 'Github',
  },
  {
    cat: 'IA & Dev',
    icon: 'BarChart3',
    title: 'Surveillance Marchés Publics',
    desc: 'Système IA de collecte et analyse automatisée des marchés publics du Bénin. Scraping intelligent + NLP prédictif.',
    techs: ['Selenium', 'NLP', 'Pandas', 'Flask'],
    link: null,
    linkLabel: 'Stage ACXSIT',
    linkIcon: 'Building',
    featured: true,
  },
  /* ── CM & Contenu ── */
  {
    cat: 'CM & Contenu',
    icon: 'Users',
    title: 'Nali Crochet',
    desc: 'Gestion complète des réseaux sociaux, création de contenu vidéo et stratégie éditoriale pour une marque crochet.',
    techs: ['TikTok', 'Instagram', 'CapCut', 'Canva'],
    link: null,
    linkLabel: 'Client',
    linkIcon: 'Briefcase',
  },
  {
    cat: 'CM & Contenu',
    icon: 'Footprints',
    title: 'Danse MGX',
    desc: 'Gestion et création de contenu pour le compte du groupe de danse K-pop MGX',
    techs: ['Vidéo','Montage','TikTok'],
    link: null,
    linkLabel: 'Bénin',
    linkIcon: 'Footprints',
  },
  {
    cat: 'CM & Contenu',
    icon: 'Globe',
    title: 'Espace Détente — Togo',
    desc: 'Community management et création de contenu pour un espace bien-être au Togo.',
    techs: ['Facebook', 'Instagram', 'Montage vidéo'],
    link: null,
    linkLabel: 'Client Togo',
    linkIcon: 'Briefcase',
  },
   {
    cat: 'CM & Contenu',
    icon: 'Globe',
    title: 'RMG-Gouadeloupe',
    desc: 'Community management et création de contenu pour 4 entreprises en Guadeloupe.',
    techs: ['Pub Facebook','Design'],
    link: null,
    linkLabel: 'Client Guadeloupe',
    linkIcon: 'Briefcase',
  },
  {
    cat: 'CM & Contenu',
    icon: 'Shirt',
    title: 'Milalo — Togo',
    desc: 'Stratégie digitale et production de contenu pour une marque togolaise. Visuels, reels, gestion de communauté.',
    techs: ['TikTok', 'Canva', 'Stratégie digitale'],
    link: null,
    linkLabel: 'Client Togo',
    linkIcon: 'Briefcase',
  },
  /* ── Web ── */
  {
    cat: 'IA & Dev',
    icon: 'Globe',
    title: 'Seoul At Home 2026',
    desc: 'Site web événementiel K-Pop avec gestion de tickets et billetterie en ligne. Expérience immersive culture coréenne à Cotonou — 23 Mai 2026.',
    techs: ['React', 'Vercel', 'Événementiel', 'Billetterie'],
    image: imgSeoul,
    link: 'https://seoul-at-home-2026.vercel.app/',
    linkLabel: 'Voir le site',
    linkIcon: 'ExternalLink',
    featured: true,
  },
  /* ── Design ── */
  {
    cat: 'Design',
    icon: 'Palette',
    title: 'Sweet Era',
    desc: 'Logo pour une pâtisserie afro. Illustration d\'un personnage féminin aux cheveux naturels avec toque de chef — identité chaleureuse et moderne.',
    techs: ['Canva', 'Illustration', 'Branding'],
    image: imgSweetEra,
    link: null,
    linkLabel: 'Identité visuelle',
    linkIcon: 'Palette',
    featured: true,
  },
  {
    cat: 'Design',
    icon: 'Palette',
    title: "Clem's",
    desc: "Logo pour un restaurant africain — \"Le repos des mamans\". Typographie africaine avec motif kente intégré et chef cuisinier stylisé.",
    techs: ['Canva', 'Typographie', 'Branding'],
    image: imgClems,
    link: null,
    linkLabel: 'Identité visuelle',
    linkIcon: 'Palette',
    featured: true,
  },
]

const CATS = ['Tout', 'IA & Dev', 'CM & Contenu', 'Design']

const CAT_ICONS = {
  'IA & Dev':     'Cpu',
  'CM & Contenu': 'Users',
  'Design':       'Palette',
}

/* ─── Carte Design (avec image + lightbox) ───────────────────────── */
function DesignCard({ p, i, onOpen }) {
  return (
    <div
      className={`reveal${i % 3 === 1 ? ' d1' : i % 3 === 2 ? ' d2' : ''}`}
      style={{
        background: '#fff',
        border: '1px solid rgba(37,79,36,.08)',
        borderRadius: '8px',
        overflow: 'hidden',
        display: 'flex', flexDirection: 'column',
        position: 'relative',
        transition: 'all .35s cubic-bezier(.22,1,.36,1)',
        cursor: 'pointer',
      }}
      onClick={() => onOpen(p)}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-5px)'
        e.currentTarget.style.boxShadow = '0 16px 48px rgba(37,79,36,.12)'
        e.currentTarget.style.borderColor = `${colors.lime}60`
        e.currentTarget.querySelector('.img-wrap img').style.transform = 'scale(1.06)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.boxShadow = 'none'
        e.currentTarget.style.borderColor = 'rgba(37,79,36,.08)'
        e.currentTarget.querySelector('.img-wrap img').style.transform = 'scale(1)'
      }}
    >
      {/* Image */}
      <div className="img-wrap" style={{
        height: 'clamp(200px,28vw,280px)',
        overflow: 'hidden',
        position: 'relative',
        background: 'rgba(37,79,36,.04)',
      }}>
        <img
          src={p.image}
          alt={p.title}
          style={{
            width: '100%', height: '100%',
            objectFit: 'contain',
            padding: '16px',
            transition: 'transform .5s cubic-bezier(.22,1,.36,1)',
          }}
        />
        {/* Overlay zoom hint */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'rgba(37,79,36,.0)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'background .3s ease',
        }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(37,79,36,.12)'}
          onMouseLeave={e => e.currentTarget.style.background = 'rgba(37,79,36,.0)'}
        >
          <div style={{
            background: 'rgba(255,255,255,.9)',
            borderRadius: '50%',
            width: '44px', height: '44px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            opacity: 0,
            transition: 'opacity .3s ease',
          }}
            className="zoom-btn"
          >
            <Icon name="ZoomIn" size={18} color={colors.green} strokeWidth={2}/>
          </div>
        </div>

        {/* Featured */}
        {p.featured && (
          <div style={{
            position: 'absolute', top: '10px', right: '10px',
            background: 'rgba(189,206,94,.9)',
            borderRadius: '20px', padding: '3px 10px',
            fontSize: '8px', letterSpacing: '2px', textTransform: 'uppercase',
            fontWeight: 700, color: colors.green,
            fontFamily: "'DM Sans', sans-serif",
          }}>Featured</div>
        )}
      </div>

      {/* Infos */}
      <div style={{ padding: 'clamp(16px,2.5vw,22px)', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 'clamp(17px,2.2vw,21px)',
          fontWeight: 700, color: colors.ink,
          marginBottom: '8px',
        }}>{p.title}</div>

        <p style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: '13px', lineHeight: 1.7,
          color: colors.ink2, marginBottom: '16px', flex: 1,
        }}>{p.desc}</p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {p.techs.map(t => (
            <span key={t} style={{
              background: 'rgba(37,79,36,.06)', color: colors.green,
              padding: '3px 9px', borderRadius: '4px',
              fontSize: '10px', fontWeight: 600,
              fontFamily: "'DM Sans', sans-serif",
            }}>{t}</span>
          ))}
        </div>

        <div style={{ marginTop: '14px', display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            fontSize: '10px', fontWeight: 700, letterSpacing: '1.5px',
            textTransform: 'uppercase', color: colors.green,
            fontFamily: "'DM Sans', sans-serif",
          }}>
            <Icon name="ZoomIn" size={11} color={colors.green} strokeWidth={2}/>
            Voir en grand
          </div>
          {p.link && (
            <a
              href={p.link} target="_blank" rel="noopener noreferrer"
              onClick={e => e.stopPropagation()}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '6px',
                background: colors.green, color: colors.cream,
                padding: '6px 14px', borderRadius: '4px',
                fontSize: '10px', fontWeight: 700, letterSpacing: '1.5px',
                textTransform: 'uppercase', textDecoration: 'none',
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              <Icon name={p.linkIcon} size={11} color={colors.cream} strokeWidth={2}/>
              {p.linkLabel}
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

/* ─── Lightbox ───────────────────────────────────────────────────── */
function Lightbox({ project, onClose }) {
  if (!project) return null
  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 999,
        background: 'rgba(0,0,0,.85)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '24px',
        animation: 'fadeIn .25s ease',
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: '#fff',
          borderRadius: '12px',
          overflow: 'hidden',
          maxWidth: '680px', width: '100%',
          animation: 'scaleIn .3s cubic-bezier(.22,1,.36,1)',
        }}
      >
        {/* Image grande */}
        <div style={{
          background: 'rgba(37,79,36,.04)',
          padding: '32px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          minHeight: '360px',
        }}>
          <img
            src={project.image}
            alt={project.title}
            style={{ maxWidth: '100%', maxHeight: '400px', objectFit: 'contain' }}
          />
        </div>

        {/* Footer */}
        <div style={{
          padding: '20px 28px',
          borderTop: '1px solid rgba(37,79,36,.08)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <div>
            <div style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: '20px', fontWeight: 700, color: colors.ink, marginBottom: '4px',
            }}>{project.title}</div>
            <div style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '12px', color: colors.ink3,
            }}>{project.desc}</div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: colors.green, border: 'none', borderRadius: '6px',
              width: '36px', height: '36px', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0, marginLeft: '16px',
            }}
          >
            <Icon name="X" size={16} color={colors.cream} strokeWidth={2}/>
          </button>
        </div>
      </div>
      <style>{`
        @keyframes fadeIn  { from { opacity:0 } to { opacity:1 } }
        @keyframes scaleIn { from { transform:scale(.92); opacity:0 } to { transform:scale(1); opacity:1 } }
      `}</style>
    </div>
  )
}

/* ─── Carte projet ───────────────────────────────────────────────── */
function ProjectCard({ p, i }) {
  return (
    <div
      className={`reveal${i % 3 === 1 ? ' d1' : i % 3 === 2 ? ' d2' : ''}`}
      style={{
        background: '#fff',
        border: '1px solid rgba(37,79,36,.08)',
        borderRadius: '8px',
        padding: 'clamp(20px,3vw,28px)',
        display: 'flex', flexDirection: 'column',
        position: 'relative', overflow: 'hidden',
        transition: 'all .35s cubic-bezier(.22,1,.36,1)',
        cursor: 'default',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-5px)'
        e.currentTarget.style.boxShadow = '0 16px 48px rgba(37,79,36,.1)'
        e.currentTarget.style.borderColor = `${colors.lime}60`
        e.currentTarget.querySelector('.card-bar').style.width = '100%'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.boxShadow = 'none'
        e.currentTarget.style.borderColor = 'rgba(37,79,36,.08)'
        e.currentTarget.querySelector('.card-bar').style.width = '0%'
      }}
    >
      {/* Barre top */}
      <div className="card-bar" style={{
        position: 'absolute', top: 0, left: 0,
        height: '2px', width: '0%',
        background: `linear-gradient(to right, ${colors.green}, ${colors.lime})`,
        transition: 'width .4s ease',
        borderRadius: '8px 8px 0 0',
      }}/>

      {/* Featured badge */}
      {p.featured && (
        <div style={{
          position: 'absolute', top: '14px', right: '14px',
          background: `rgba(189,206,94,.15)`,
          border: `1px solid ${colors.lime}50`,
          borderRadius: '20px',
          padding: '3px 10px',
          fontSize: '8px', letterSpacing: '2px', textTransform: 'uppercase',
          fontWeight: 700, color: colors.green,
          fontFamily: "'DM Sans', sans-serif",
        }}>Featured</div>
      )}

      {/* Icône + catégorie */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
        <div style={{
          width: '40px', height: '40px', borderRadius: '8px',
          background: 'rgba(37,79,36,.07)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
        }}>
          <Icon name={p.icon} size={19} color={colors.green} strokeWidth={1.7}/>
        </div>
        <span style={{
          fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase',
          fontWeight: 700, color: colors.ink3,
          fontFamily: "'DM Sans', sans-serif",
        }}>{p.cat}</span>
      </div>

      {/* Titre */}
      <div style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: 'clamp(17px,2.2vw,22px)',
        fontWeight: 700, color: colors.ink,
        lineHeight: 1.2, marginBottom: '10px',
      }}>{p.title}</div>

      {/* Description */}
      <p style={{
        fontFamily: "'DM Sans', sans-serif",
        fontSize: '13px', lineHeight: 1.75,
        color: colors.ink2, marginBottom: '20px',
        flex: 1,
      }}>{p.desc}</p>

      {/* Techs */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '18px' }}>
        {p.techs.map(t => (
          <span key={t} style={{
            background: 'rgba(37,79,36,.06)',
            color: colors.green,
            padding: '3px 9px', borderRadius: '4px',
            fontSize: '10px', fontWeight: 600,
            fontFamily: "'DM Sans', sans-serif",
          }}>{t}</span>
        ))}
      </div>

      {/* Lien */}
      {p.link ? (
        <a
          href={p.link}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '7px',
            background: colors.green, color: colors.cream,
            padding: '9px 18px', borderRadius: '4px',
            fontSize: '10px', fontWeight: 700,
            fontFamily: "'DM Sans', sans-serif",
            letterSpacing: '1.5px', textTransform: 'uppercase',
            textDecoration: 'none',
            transition: 'background .2s ease',
            alignSelf: 'flex-start',
          }}
          onMouseEnter={e => e.currentTarget.style.background = colors.lime}
          onMouseLeave={e => e.currentTarget.style.background = colors.green}
        >
          <Icon name={p.linkIcon} size={12} color={colors.cream} strokeWidth={2}/>
          {p.linkLabel}
        </a>
      ) : (
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '7px',
          border: `1px solid rgba(37,79,36,.15)`,
          color: colors.ink3,
          padding: '9px 18px', borderRadius: '4px',
          fontSize: '10px', fontWeight: 700,
          fontFamily: "'DM Sans', sans-serif",
          letterSpacing: '1.5px', textTransform: 'uppercase',
          alignSelf: 'flex-start',
        }}>
          <Icon name={p.linkIcon} size={12} color={colors.ink3} strokeWidth={2}/>
          {p.linkLabel}
        </div>
      )}
    </div>
  )
}

/* ─── PROJECTS ───────────────────────────────────────────────────── */
export default function Projects() {
  useReveal()
  const [activeCat, setActiveCat] = useState('Tout')
  const [lightbox, setLightbox] = useState(null)

  const filtered = activeCat === 'Tout'
    ? projects
    : projects.filter(p => p.cat === activeCat)

  return (
    <section
      id="projects"
      className="torn-top"
      style={{
        background: colors.cream,
        padding: 'clamp(60px,10vw,100px) clamp(20px,5vw,56px)',
      }}
    >
      <div className="section-inner">

        {/* Header */}
        <div className="reveal" style={{ marginBottom: 'clamp(32px,5vw,48px)' }}>
          <span className="eyebrow">Ce que je construis</span>
          <h2 className="section-title">
            Mes <span className="acc">réalisations</span>
          </h2>
        </div>

        {/* Filtres */}
        <div className="reveal" style={{
          display: 'flex', gap: '10px', flexWrap: 'wrap',
          marginBottom: 'clamp(32px,5vw,48px)',
        }}>
          {CATS.map(cat => {
            const isActive = activeCat === cat
            return (
              <button
                key={cat}
                onClick={() => setActiveCat(cat)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '7px',
                  padding: '9px 20px',
                  borderRadius: '4px',
                  border: `1px solid ${isActive ? colors.green : 'rgba(37,79,36,.2)'}`,
                  background: isActive ? colors.green : 'transparent',
                  color: isActive ? colors.cream : colors.ink2,
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '10px', fontWeight: 700,
                  letterSpacing: '2px', textTransform: 'uppercase',
                  cursor: 'pointer',
                  transition: 'all .25s ease',
                }}
              >
                {cat !== 'Tout' && (
                  <Icon
                    name={CAT_ICONS[cat]}
                    size={11}
                    color={isActive ? colors.lime : colors.ink3}
                    strokeWidth={2}
                  />
                )}
                {cat}
                <span style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: '14px',
                  color: isActive ? colors.lime : colors.ink3,
                  marginLeft: '2px',
                }}>
                  {cat === 'Tout' ? projects.length : projects.filter(p => p.cat === cat).length}
                </span>
              </button>
            )
          })}
        </div>

        {/* Grille */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))',
          gap: '20px',
        }}>
          {filtered.map((p, i) => (
            p.image
              ? <DesignCard key={p.title} p={p} i={i} onOpen={setLightbox}/>
              : <ProjectCard key={p.title} p={p} i={i}/>
          ))}
        </div>

        <Lightbox project={lightbox} onClose={() => setLightbox(null)}/>

        {/* CTA GitHub */}
        <div className="reveal" style={{
          marginTop: 'clamp(40px,6vw,64px)',
          display: 'flex', justifyContent: 'center',
        }}>
          <a
            href="https://github.com/AI-Lim"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
            style={{ display: 'flex', alignItems: 'center', gap: '10px' }}
          >
            <Icon name="Github" size={14} color={colors.green} strokeWidth={2}/>
            Voir tout mon GitHub
            <Icon name="ArrowUpRight" size={14} color={colors.green} strokeWidth={2}/>
          </a>
        </div>

      </div>
    </section>
  )
}