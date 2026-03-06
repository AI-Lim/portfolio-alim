import { useState } from 'react'
import { useReveal } from '../hooks/useReveal'
import { colors } from '../tokens'
import Icon from '../components/Icon'

/* ── IMAGES ── */
import imgRwanda  from '../assets/blog-rwanda.jpg'
import imgMulti   from '../assets/blog-multi.jpg'
import imgElevage from '../assets/blog-elevage.jpg'

/* ─────────────────────────────────────────────────────────────────
   DONNÉES DES ARTICLES
   ➜ Pour ajouter/modifier un article, édite ce tableau.
   Champs :
     title   — titre affiché sur la note
     cat     — catégorie (badge)
     date    — date affichée
     text    — résumé court (3-4 lignes max)
     image   — import de l'image en haut du fichier
     content — texte complet affiché dans le panneau latéral
               (utilise \n\n pour les paragraphes)
────────────────────────────────────────────────────────────────── */
const ARTICLES = [
  {
    title: 'Deep Learning Indaba — Rwanda 2025',
    cat: 'Voyage & IA',
    date: 'Sept 2025',
    text: 'Une semaine entourée des meilleurs cerveaux IA d\'Afrique, à Kigali. Une expérience qui a changé ma vision.',
    image: imgRwanda,
    pinColor: '#254f24',
    noteColor: '#dcfce7',
    content: `✈️ J’ai mis mon téléphone en mode avion, direction le fuseau GMT+2.

Premier vol de ma vie… et c’était pour une bonne raison : assister au Deep Learning Indaba à Kigali, au Rwanda, la plus grande conférence dédiée à l’intelligence artificielle sur le continent africain.

Et j’ai eu la chance d’être sélectionné pour y participer.

Autant dire que le stress était au rendez-vous.
Je me demandais si j’allais vraiment réussir à profiter de l’événement comme il le fallait. Heureusement, je n’étais pas seul : être accompagné de mes amis a rendu l’expérience beaucoup plus rassurante… et beaucoup plus mémorable.

Une semaine immersive dans l’IA africaine

Pendant une semaine entière, j’ai plongé dans un environnement unique : conférences de haut niveau, ateliers pratiques, discussions techniques et rencontres avec des passionnés venus de tout le continent.

Des doctorants de Lagos, des ingénieurs de Nairobi, des chercheurs de Cape Town… tous réunis avec un objectif commun : construire l’IA en Afrique, pour l’Afrique.

L’événement réunissait aussi de grands acteurs de la tech comme Google, Google DeepMind, Apple, IBM et Microsoft, venus soutenir et échanger avec l’écosystème africain.

Mais ce qui m’a le plus marqué, ce n’est pas seulement le niveau des conférences.

C’est l’énergie collective.

Une sensation que quelque chose est en train de se construire. Ensemble.

Kigali, une ville qui marque

Dès mon arrivée, j’ai été frappé par la beauté de Kigali.

Le Rwanda est souvent appelé le pays des mille collines, et on comprend vite pourquoi. L’architecture semble épouser les reliefs, comme si les maisons dansaient avec la nature.

Chaque paysage donne l’impression d’être une carte postale vivante.

Mais ce qui rend ce pays encore plus impressionnant, c’est le sentiment de sécurité, l’organisation et la propreté de la ville. Se promener dans les rues de Kigali est une expérience à part entière.

Les rencontres qui changent tout

Au-delà des conférences, ce sont les rencontres humaines qui donnent tout son sens à l’Indaba.

Des discussions passionnantes avec des personnes venues de tous les horizons, des parcours inspirants… et même des rencontres inattendues.

Comme celle avec Luis Serrano, que je ne pensais absolument pas croiser un jour.

Bon… il y avait juste un petit défi : mon anglais 🤣
Mais malgré ça, les échanges étaient riches et pleins d’énergie.

Parce que dans un événement comme celui-ci, la passion pour l’IA dépasse souvent les barrières linguistiques.

Une soirée culturelle inoubliable

L’un des moments les plus marquants de la semaine reste sans doute la soirée culturelle.

Chants, tambours, danses traditionnelles, tenues venues de nombreux pays africains… toute la richesse culturelle du continent réunie en un seul endroit.

C’était vibrant, coloré, puissant.

À ce moment-là, une chose m’a frappé :

L’Indaba n’est pas seulement une conférence.
C’est une célébration de l’Afrique.

Urunana — main dans la main

Un mot en kinyarwanda résume parfaitement mon expérience :

Urunana.

Cela signifie "main dans la main".

Et c’est exactement l’esprit que j’ai ressenti pendant toute cette semaine : une communauté qui se construit, des talents africains qui collaborent et un continent qui trace son propre chemin dans l’intelligence artificielle.

Retour à Cotonou, la tête pleine d’idées

Je suis rentré à Cotonou avec :

des idées plein la tête

des contacts précieux

et une conviction renforcée

L’Afrique n’est pas en retard sur l’IA.
Elle construit simplement son propre chemin.

Et si cette semaine m’a appris une chose, c’est que ce chemin se construit urunana — main dans la main.`,
  },
  {
    title: 'Être multi-passionné dans un monde qui veut te spécialiser',
    cat: 'Réflexion',
    date: 'Mars 2026',
    text: 'IA, danse, design, entrepreneuriat... Tout le monde veut te mettre dans une case. Mais et si c\'était ta force ?',
    image: imgMulti,
    pinColor: '#1a1a2e',
    noteColor: '#f1f5f9',
    content: `""Tu fais trop de choses à la fois."

C’est probablement la phrase que j’entends le plus souvent.

Au début, ça me faisait douter.

On me disait que pour réussir, il fallait choisir une seule chose.
Une seule compétence.
Un seul domaine.
Un seul chemin.

Alors je regardais tout ce que j’aimais faire et je me demandais :

Est-ce que je suis trop dispersé ?
Est-ce que je prends la mauvaise direction ?

Parce que la vérité, c’est que je n’ai jamais été une personne "d’une seule chose".

J’aime créer.
J’aime comprendre.
J’aime explorer.

Et ces envies prennent des formes différentes.

Parfois c’est de la technologie.
Parfois c’est de la danse.
Parfois c’est du design.
Parfois c’est construire une idée, une marque, un projet.

Pendant longtemps, j’ai cru que ces facettes étaient un problème.

Aujourd’hui, je comprends que c’est exactement l’inverse.

Les mondes se nourrissent entre eux

Être multipassionné, ce n’est pas un manque de focus.

C’est une façon différente de voir le monde.

Parce que chaque domaine que j’explore nourrit les autres.

La danse m’a appris la discipline, la répétition, la maîtrise du corps et de l’expression.
Des choses incroyablement utiles quand je dois présenter un projet ou parler devant un public.

Le design m’a appris à penser visuellement.
À simplifier.
À raconter une idée sans forcément utiliser beaucoup de mots.

Et paradoxalement, ça m’a rendu meilleur développeur.

L’entrepreneuriat, lui, m’oblige à poser la question la plus importante :

À quoi sert vraiment ce que je construis ?

Parce que créer quelque chose, ce n’est pas seulement un exercice technique.

C’est résoudre un problème.
C’est créer de l’impact.

Mais soyons honnêtes : c’est difficile

Être multipassionné peut aussi être épuisant.

Tu avances sur plusieurs chemins à la fois.
Tu as l’impression d’être débutant dans plusieurs domaines en même temps.

Parfois, tu regardes les spécialistes et tu te demandes :

"Est-ce que je devrais faire comme eux ?"
*"Est-ce que je devrais abandonner certaines parties de moi ?"

Et il y a aussi le regard des autres.

Les gens aiment comprendre les cases.

"Il est développeur."

"Elle est designer."

"Il est danseur."

Mais quand tu es plusieurs choses à la fois, les gens ne savent pas toujours où te placer.

Alors ils disent :

"Tu fais trop de choses."

Le monde a aussi besoin de connecteurs

Oui, le monde moderne récompense les spécialistes.

Ce sont eux qui vont très profondément dans un domaine.

Mais le monde a aussi besoin d’un autre type de profil.

Des connecteurs.

Des personnes capables de relier les idées, les disciplines, les cultures et les visions.

Parce que les grandes innovations naissent souvent à l’intersection de plusieurs mondes.

Entre la technologie et l’art.
Entre la science et la créativité.
Entre la logique et l’intuition.

C’est dans ces espaces-là que j’aime me trouver.

Je suis un CreaBuilder

J’ai fini par accepter que je ne suis pas fait pour une seule case.

Je crée.
Je construis.
J’explore.

Parfois avec du code.
Parfois avec du design.
Parfois avec du mouvement.
Parfois avec des idées.

Et au lieu d’essayer de réduire toutes ces facettes…

J’ai décidé de les assumer.

Je suis un CreaBuilder.

Quelqu’un qui crée et qui construit.
Quelqu’un qui relie les mondes.

Et peut-être que c’est ça, ma vraie spécialité.`,
  },
  {
    title: 'Mon lapin, mes premières leçons d\'élevage',
    cat: 'Vie & Aventures',
    date: 'Mars 2026',
    text: 'J\'ai adopté deux lapins. ils sont devenu 4 puis 8 puis 13 Ce que j\'ai appris sur la patience, la responsabilité, et moi-même.',
    image: imgElevage,
    pinColor: '#be185d',
    noteColor: '#fce7f3',
    content: `Ça peut sembler anodin.

Un lapin.

Mais pour moi, c’est devenu une véritable passion.

Au départ, ce n’était même pas un projet réfléchi.
Je l’ai adopté un peu par impulsion, un peu par curiosité. Une petite expérience, pensais-je.

Je ne savais pas encore que cette décision allait m’emmener beaucoup plus loin que prévu.

Aujourd’hui, je n’ai pas un lapin.

J’en ai treize.

Et tout a commencé avec deux.

Une aventure qui grandit toute seule

Quand j’ai commencé, je pensais que ce serait simple.

Un petit animal calme, discret.
Un compagnon tranquille.

Mais très vite, j’ai compris que prendre soin d’un être vivant, même aussi petit qu’un lapin, demande quelque chose que mon quotidien de builder ne m’avait pas vraiment appris :

la présence.

Observer.

Être attentif aux petits signes.

Comprendre sans paroles.

Et surtout… ne pas projeter ses propres besoins sur l’autre.

Les choses qu’on ne voit pas sur les photos

S’occuper de lapins, ce n’est pas seulement les moments mignons.

C’est aussi la propreté à gérer.
L’organisation.
Les inquiétudes.

Et parfois, des moments difficiles.

Je me souviens de la première grossesse d’une de mes lapines.
Elle a accouché prématurément.

Aucun des petits n’a survécu.

C’est un moment qui m’a marqué. Parce que quand on commence à s’attacher à ces petites vies, même les plus petites pertes deviennent réelles.

Ça m’a appris quelque chose d’important : la vie ne se contrôle pas toujours.

Ralentir dans un monde qui accélère

Mon quotidien est souvent rapide.

Construire des projets.
Apprendre de nouvelles choses.
Créer.
Lancer des idées.

Je suis toujours en train d’avancer, de réfléchir au prochain projet, à la prochaine étape.

Mais les lapins ne fonctionnent pas comme ça.

Ils t’obligent à ralentir.

À t’asseoir et observer.

À comprendre leur rythme.

À accepter que certaines choses prennent du temps.

Et paradoxalement, c’est peut-être l’une des leçons les plus précieuses qu’ils m’ont apportées.

Treize petites vies

Aujourd’hui, quand je regarde mes treize lapins, je ne vois pas seulement des animaux.

Je vois une histoire.

Une aventure qui a commencé presque par hasard et qui est devenue une vraie responsabilité.

Ils m’ont appris la patience.
L’attention.
Et l’humilité face à la vie.

Comme quoi, parfois, les plus grandes leçons ne viennent pas des livres… ni des conférences.

Parfois, elles viennent simplement d’un petit lapin.`,
  },
]

/* ─── Styles des notes ───────────────────────────────────────────── */
const NOTE_POSITIONS = [
  { rot: '-3deg',   top: '6%',  left: '1%',  size: 'large'  },
  { rot: '2.5deg',  top: '4%',  left: '35%', size: 'medium' },
  { rot: '-1.5deg', top: '5%',  left: '67%', size: 'medium' },
]
const SIZE_MAP = {
  large:  { width: '268px', fontSize: '13.5px' },
  medium: { width: '224px', fontSize: '12.5px' },
}

/* ─── Épingle ────────────────────────────────────────────────────── */
function Pin({ color }) {
  return (
    <div style={{ position: 'absolute', top: '-11px', left: '50%', transform: 'translateX(-50%)', zIndex: 10 }}>
      <div style={{
        width: '14px', height: '14px', borderRadius: '50%',
        background: color,
        boxShadow: `0 2px 6px ${color}80, inset 0 -2px 4px rgba(0,0,0,.2)`,
        position: 'relative',
      }}>
        <div style={{
          position: 'absolute', bottom: '-8px', left: '50%',
          transform: 'translateX(-50%)',
          width: '2px', height: '10px',
          background: `linear-gradient(to bottom, ${color}, rgba(0,0,0,.15))`,
          borderRadius: '1px',
        }}/>
      </div>
    </div>
  )
}

/* ─── Sticky Note ────────────────────────────────────────────────── */
function StickyNote({ article: a, pos, index, onClick }) {
  const [hovered, setHovered] = useState(false)
  const sz = SIZE_MAP[pos.size]

  return (
    <div
      style={{
        position: 'absolute',
        top: pos.top, left: pos.left,
        width: sz.width,
        zIndex: hovered ? 50 : 10 + index,
        transform: hovered ? 'rotate(0deg) scale(1.04)' : `rotate(${pos.rot})`,
        transition: 'all .4s cubic-bezier(.22,1,.36,1)',
        cursor: 'pointer',
      }}
      onClick={() => onClick(a)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Pin color={a.pinColor}/>

      <div style={{
        background: a.noteColor,
        boxShadow: hovered
          ? '8px 16px 48px rgba(0,0,0,.22), 2px 2px 0 rgba(0,0,0,.06)'
          : '4px 8px 24px rgba(0,0,0,.14), 2px 2px 0 rgba(0,0,0,.06)',
        overflow: 'hidden',
        transition: 'box-shadow .4s ease',
        position: 'relative',
      }}>
        {/* Image */}
        <div style={{
          height: '160px', overflow: 'hidden', position: 'relative',
        }}>
          <img
            src={a.image}
            alt={a.title}
            style={{
              width: '100%', height: '100%',
              objectFit: 'cover', objectPosition: 'center top',
              transform: hovered ? 'scale(1.06)' : 'scale(1)',
              transition: 'transform .5s cubic-bezier(.22,1,.36,1)',
              display: 'block',
            }}
          />
          {/* Badge catégorie sur l'image */}
          <div style={{
            position: 'absolute', top: '8px', left: '8px',
            display: 'inline-flex', alignItems: 'center', gap: '5px',
            background: 'rgba(0,0,0,.55)',
            backdropFilter: 'blur(6px)',
            borderRadius: '3px', padding: '3px 8px',
          }}>
            <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: a.pinColor }}/>
            <span style={{
              fontSize: '8px', letterSpacing: '2px', textTransform: 'uppercase',
              fontWeight: 700, color: '#fff',
              fontFamily: "'DM Sans', sans-serif",
            }}>{a.cat}</span>
          </div>
        </div>

        {/* Corps texte */}
        <div style={{ padding: '14px 16px 16px' }}>
          {/* Pli coin bas-droit */}
          <div style={{
            position: 'absolute', bottom: 0, right: 0,
            width: '22px', height: '22px',
            background: `linear-gradient(225deg, rgba(0,0,0,.1) 50%, transparent 50%)`,
          }}/>

          <h3 style={{
            fontFamily: "'Caveat', cursive",
            fontSize: `calc(${sz.fontSize} + 1px)`,
            fontWeight: 700, color: '#1a1a1a',
            lineHeight: 1.3, marginBottom: '7px',
          }}>{a.title}</h3>

          <p style={{
            fontFamily: "'Caveat', cursive",
            fontSize: sz.fontSize,
            color: '#5a5a5a', lineHeight: 1.6,
            marginBottom: '12px',
          }}>{a.text}</p>

          {/* Footer */}
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            borderTop: '1px solid rgba(0,0,0,.07)', paddingTop: '9px',
          }}>
            <span style={{
              fontFamily: "'Caveat', cursive",
              fontSize: '12px', color: '#9a9a90',
            }}>{a.date}</span>
            <div style={{
              display: 'flex', alignItems: 'center', gap: '4px',
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '9px', fontWeight: 700,
              letterSpacing: '1.5px', textTransform: 'uppercase',
              color: a.pinColor,
              opacity: hovered ? 1 : 0,
              transition: 'opacity .3s ease',
            }}>
              Lire <Icon name="ArrowRight" size={10} color={a.pinColor} strokeWidth={2.5}/>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ─── Panneau latéral (drawer) ───────────────────────────────────── */
function ArticleDrawer({ article, onClose }) {
  if (!article) return null

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed', inset: 0, zIndex: 200,
          background: 'rgba(0,0,0,.45)',
          backdropFilter: 'blur(3px)',
          animation: 'fadeIn .3s ease',
        }}
      />

      {/* Panneau */}
      <div style={{
        position: 'fixed', top: 0, right: 0, bottom: 0,
        width: 'clamp(320px, 90vw, 540px)',
        background: colors.cream,
        zIndex: 201,
        overflowY: 'auto',
        boxShadow: '-24px 0 80px rgba(0,0,0,.25)',
        animation: 'slideInRight .35s cubic-bezier(.22,1,.36,1)',
        display: 'flex', flexDirection: 'column',
      }}>

        {/* Image hero */}
        <div style={{ height: '260px', position: 'relative', flexShrink: 0 }}>
          <img
            src={article.image}
            alt={article.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }}
          />
          {/* Overlay dégradé bas */}
          <div style={{
            position: 'absolute', bottom: 0, left: 0, right: 0, height: '120px',
            background: `linear-gradient(to bottom, transparent, ${colors.cream})`,
          }}/>

          {/* Bouton fermer */}
          <button
            onClick={onClose}
            style={{
              position: 'absolute', top: '16px', right: '16px',
              width: '36px', height: '36px', borderRadius: '50%',
              background: 'rgba(0,0,0,.5)',
              backdropFilter: 'blur(8px)',
              border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            <Icon name="X" size={16} color="#fff" strokeWidth={2}/>
          </button>

          {/* Badge catégorie */}
          <div style={{
            position: 'absolute', bottom: '16px', left: '24px',
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            background: article.pinColor,
            borderRadius: '4px', padding: '5px 12px',
          }}>
            <span style={{
              fontSize: '9px', letterSpacing: '2px', textTransform: 'uppercase',
              fontWeight: 700, color: '#fff',
              fontFamily: "'DM Sans', sans-serif",
            }}>{article.cat}</span>
          </div>
        </div>

        {/* Contenu */}
        <div style={{ padding: '24px 28px 48px', flex: 1 }}>
          {/* Date */}
          <div style={{
            fontFamily: "'Caveat', cursive",
            fontSize: '15px', color: colors.ink3,
            marginBottom: '12px',
          }}>{article.date}</div>

          {/* Titre */}
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(22px,4vw,28px)',
            fontWeight: 900, color: colors.ink,
            lineHeight: 1.2, marginBottom: '20px',
          }}>{article.title}</h2>

          {/* Séparateur */}
          <div style={{
            width: '36px', height: '2px',
            background: `linear-gradient(to right, ${article.pinColor}, transparent)`,
            marginBottom: '24px',
          }}/>

          {/* Corps de l'article — paragraphes */}
          {article.content.split('\n\n').map((para, i) => (
            <p key={i} style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '15px', lineHeight: 1.85,
              color: colors.ink2,
              marginBottom: '18px',
            }}>{para}</p>
          ))}

          {/* Signature */}
          <div style={{
            marginTop: '32px',
            display: 'flex', alignItems: 'center', gap: '10px',
            paddingTop: '20px',
            borderTop: '1px solid rgba(37,79,36,.1)',
          }}>
            <div style={{
              width: '36px', height: '36px', borderRadius: '50%',
              background: colors.green,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: '14px', color: colors.lime }}>A</span>
            </div>
            <div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '12px', fontWeight: 700, color: colors.ink }}>Alim Bachabi</div>
              <div style={{ fontFamily: "'Caveat', cursive", fontSize: '12px', color: colors.ink3 }}>The CreaBuilder ✦</div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn       { from { opacity:0 } to { opacity:1 } }
        @keyframes slideInRight { from { transform:translateX(100%) } to { transform:translateX(0) } }
      `}</style>
    </>
  )
}

/* ─── BLOG ───────────────────────────────────────────────────────── */
export default function Blog() {
  useReveal()
  const [openArticle, setOpenArticle] = useState(null)

  return (
    <>
      <section
        id="blog"
        className="torn-top"
        style={{
          background: colors.cream2,
          padding: 'clamp(36px,5vw,60px) clamp(20px,5vw,56px)',
          position: 'relative', overflow: 'hidden',
          minHeight: '40vh',
        }}
      >
        {/* Grain */}
        <div style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='.022'/%3E%3C/svg%3E")`,
        }}/>

        <div style={{ position: 'relative', zIndex: 10 }}>

          {/* Header */}
          <div className="reveal" style={{ marginBottom: 'clamp(32px,5vw,48px)' }}>
            <span style={{
              fontSize: '10px', letterSpacing: '4px', textTransform: 'uppercase',
              fontFamily: "'DM Sans', sans-serif", fontWeight: 700,
              color: colors.lime, filter: 'brightness(.7)', display: 'block', marginBottom: '10px',
            }}>Vie & Réflexions</span>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(32px,5vw,60px)',
              fontWeight: 900, color: colors.ink, lineHeight: 1,
            }}>
              Mon <span style={{ fontStyle: 'italic', color: colors.green }}>journal</span>
            </h2>
            <p style={{
              fontFamily: "'Caveat', cursive",
              fontSize: '20px', color: colors.ink3, marginTop: '10px',
            }}>mes voyages, réflexions, aventures — clique pour lire</p>
          </div>

          {/* ── Desktop : tableau de notes ── */}
          <div className="reveal d1 blog-desktop" style={{
            position: 'relative',
            width: '100%',
            height: 'clamp(440px, 62vh, 560px)',
            maxWidth: '1100px',
            margin: '0 auto',
          }}>
            {ARTICLES.map((a, i) => (
              <StickyNote
                key={a.title}
                article={a}
                pos={NOTE_POSITIONS[i]}
                index={i}
                onClick={setOpenArticle}
              />
            ))}
          </div>

          {/* ── Mobile : cartes empilées ── */}
          <div className="blog-mobile reveal d1" style={{
            display: 'none',
            flexDirection: 'column', gap: '16px',
          }}>
            {ARTICLES.map(a => (
              <div
                key={a.title}
                onClick={() => setOpenArticle(a)}
                style={{
                  background: a.noteColor,
                  borderRadius: '8px', overflow: 'hidden',
                  boxShadow: '4px 8px 24px rgba(0,0,0,.1)',
                  cursor: 'pointer',
                  transition: 'transform .3s ease, box-shadow .3s ease',
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '4px 12px 32px rgba(0,0,0,.15)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '4px 8px 24px rgba(0,0,0,.1)' }}
              >
                <div style={{ height: '180px', overflow: 'hidden' }}>
                  <img src={a.image} alt={a.title} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }}/>
                </div>
                <div style={{ padding: '16px' }}>
                  <div style={{
                    display: 'inline-flex', alignItems: 'center', gap: '5px',
                    background: `${a.pinColor}18`, border: `1px solid ${a.pinColor}30`,
                    borderRadius: '3px', padding: '3px 8px', marginBottom: '8px',
                  }}>
                    <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: a.pinColor }}/>
                    <span style={{ fontSize: '8px', letterSpacing: '2px', textTransform: 'uppercase', fontWeight: 700, color: a.pinColor, fontFamily: "'DM Sans', sans-serif" }}>{a.cat}</span>
                  </div>
                  <h3 style={{ fontFamily: "'Caveat', cursive", fontSize: '16px', fontWeight: 700, color: '#1a1a1a', lineHeight: 1.3, marginBottom: '6px' }}>{a.title}</h3>
                  <p style={{ fontFamily: "'Caveat', cursive", fontSize: '13px', color: '#5a5a5a', lineHeight: 1.5, marginBottom: '10px' }}>{a.text}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(0,0,0,.07)', paddingTop: '8px' }}>
                    <span style={{ fontFamily: "'Caveat', cursive", fontSize: '12px', color: '#9a9a90' }}>{a.date}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontFamily: "'DM Sans', sans-serif", fontSize: '9px', fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', color: a.pinColor }}>
                      Lire <Icon name="ArrowRight" size={10} color={a.pinColor} strokeWidth={2.5}/>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="reveal d2" style={{ display: 'flex', justifyContent: 'center', marginTop: 'clamp(20px,3vw,32px)' }}>
            <a href="#contact" style={{
              display: 'inline-flex', alignItems: 'center', gap: '10px',
              background: 'transparent', border: `1px solid ${colors.green}`, color: colors.green,
              padding: '13px 28px', borderRadius: '4px',
              fontFamily: "'DM Sans', sans-serif", fontSize: '11px', fontWeight: 700,
              letterSpacing: '2px', textTransform: 'uppercase', textDecoration: 'none',
              transition: 'all .3s ease',
            }}
              onMouseEnter={e => { e.currentTarget.style.background = colors.green; e.currentTarget.style.color = colors.cream }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = colors.green }}
            >
              <Icon name="PenLine" size={13} color="inherit" strokeWidth={2}/>
              Bientôt plus d'articles
            </a>
          </div>
        </div>

        <style>{`
          @media (max-width: 700px) {
            .blog-desktop { display: none !important; }
            .blog-mobile  { display: flex !important; }
          }
        `}</style>
      </section>

      {/* Drawer article */}
      <ArticleDrawer article={openArticle} onClose={() => setOpenArticle(null)}/>
    </>
  )
}