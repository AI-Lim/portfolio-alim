import { useState } from 'react'
import { useReveal } from '../hooks/useReveal'
import { colors, universeNodes } from '../tokens'
import Icon from '../components/Icon'

/* ─── Config géométrie ───────────────────────────────────────────── */
const CX = 650
const CY = 650
const TOTAL = 1300
const INNER_R  = 150   // rayon cercle central
const PETAL_R1 = 195  // début pétale
const PETAL_R2 = 430  // fin pétale repos
const PETAL_R2_ACTIVE = 495 // fin pétale hover

/* Angle de chaque nœud (commence en haut, sens horaire) */
const angleOf = i => (i * 60 - 90) * (Math.PI / 180)

/* Point sur un cercle */
const pt = (cx, cy, r, angle) => ({
  x: cx + r * Math.cos(angle),
  y: cy + r * Math.sin(angle),
})

/* ─── Pétale SVG ─────────────────────────────────────────────────── */
function Petal({ index, total, active, onEnter, onLeave }) {
  const node     = universeNodes[index]
  const isActive = active === index
  const isOther  = active !== null && !isActive

  const angle  = angleOf(index)
  const angleL = angleOf(index - 0.42)
  const angleR = angleOf(index + 0.42)

  const r2 = isActive ? PETAL_R2_ACTIVE : PETAL_R2

  // Points du pétale (arc interne + arc externe)
  const p1 = pt(CX, CY, PETAL_R1, angleL)
  const p2 = pt(CX, CY, PETAL_R1, angleR)
  const p3 = pt(CX, CY, r2, angleR)
  const p4 = pt(CX, CY, r2, angleL)

  // Centre du pétale pour icône + texte
  const mid   = pt(CX, CY, (PETAL_R1 + r2) / 2 + (isActive ? 14 : 0), angle)
  const iconP = pt(CX, CY, (PETAL_R1 + r2) / 2 - 10 + (isActive ? 14 : 0), angle)
  const textP = pt(CX, CY, (PETAL_R1 + r2) / 2 + 22 + (isActive ? 14 : 0), angle)
  const descP = pt(CX, CY, r2 - 32, angle)

  const fillColor  = isActive ? colors.lime : 'rgba(255,255,255,0.07)'
  const strokeColor= isActive ? colors.lime : 'rgba(189,206,94,0.25)'

  return (
    <g
      style={{ cursor: 'pointer', transition: 'all 0.45s cubic-bezier(.22,1,.36,1)' }}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      {/* Pétale shape */}
      <path
        d={`
          M ${p1.x} ${p1.y}
          A ${PETAL_R1} ${PETAL_R1} 0 0 1 ${p2.x} ${p2.y}
          L ${p3.x} ${p3.y}
          A ${r2} ${r2} 0 0 0 ${p4.x} ${p4.y}
          Z
        `}
        fill={fillColor}
        stroke={strokeColor}
        strokeWidth={isActive ? 1.5 : 1}
        opacity={isOther ? 0.35 : 1}
        style={{ transition: 'all 0.45s cubic-bezier(.22,1,.36,1)' }}
      />

      {/* Lueur active */}
      {isActive && (
        <path
          d={`
            M ${p1.x} ${p1.y}
            A ${PETAL_R1} ${PETAL_R1} 0 0 1 ${p2.x} ${p2.y}
            L ${p3.x} ${p3.y}
            A ${r2} ${r2} 0 0 0 ${p4.x} ${p4.y}
            Z
          `}
          fill="rgba(189,206,94,0.12)"
          style={{ filter: 'blur(8px)' }}
        />
      )}

      {/* Icône (via foreignObject) */}
      <foreignObject
        x={iconP.x - 22}
        y={iconP.y - 22}
        width={44}
        height={44}
        style={{
          opacity: isOther ? 0.4 : 1,
          transition: 'opacity 0.4s ease',
          pointerEvents: 'none',
        }}
      >
        <div xmlns="http://www.w3.org/1999/xhtml"
          style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          <Icon
            name={node.icon}
            size={isActive ? 36 : 28}
            color={isActive ? colors.green : colors.cream}
            strokeWidth={1.6}
          />
        </div>
      </foreignObject>

      {/* Label */}
      <text
        x={textP.x} y={textP.y}
        textAnchor="middle"
        dominantBaseline="middle"
        fill={isActive ? colors.green : colors.cream}
        fontSize={isActive ? 16 : 13}
        fontFamily="'DM Sans', sans-serif"
        fontWeight={700}
        letterSpacing={1.5}
        style={{
          textTransform: 'uppercase',
          opacity: isOther ? 0.35 : isActive ? 1 : 0.75,
          transition: 'all 0.4s ease',
          pointerEvents: 'none',
          userSelect: 'none',
        }}
      >
        {node.label}
      </text>
    </g>
  )
}

/* ─── UNIVERSE ───────────────────────────────────────────────────── */
export default function Universe() {
  useReveal()
  const [active, setActive] = useState(null)
  const activeNode = active !== null ? universeNodes[active] : null

  return (
    <section
      id="universe"
      className="torn-top"
      style={{
        background: colors.green,
        padding: 'clamp(60px,10vw,100px) clamp(20px,5vw,56px)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Watermark */}
      <div style={{
        position: 'absolute', bottom: '-40px', left: '-10px',
        fontFamily: "'Bebas Neue', sans-serif",
        fontSize: 'clamp(100px,22vw,260px)',
        color: 'rgba(255,255,255,.025)',
        pointerEvents: 'none', letterSpacing: '-8px', userSelect: 'none',
        lineHeight: 1,
      }}>BRAIN</div>

      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: 'clamp(40px,6vw,64px)' }}>
        <h2 className="reveal" style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 'clamp(32px,5vw,60px)',
          fontWeight: 900, color: colors.cream,
        }}>Mon cerveau en carte</h2>
        <p className="reveal d1" style={{
          fontFamily: "'Caveat', cursive",
          fontSize: '20px', color: 'rgba(245,242,235,.5)', marginTop: '8px',
        }}>
          6 univers · 1 seul Alim
        </p>
      </div>

      {/* Roue + panel */}
      <div className="reveal d2" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 'clamp(24px,5vw,72px)',
        flexWrap: 'wrap',
      }}>

        {/* SVG Roue */}
        <div style={{
          width: 'min(100vw, 100vh, 980px)',
          height: 'min(100vw, 100vh, 980px)',
          flexShrink: 0,
          position: 'relative',
        }}>
          <svg
            viewBox={`0 0 ${TOTAL} ${TOTAL}`}
            style={{ width: '100%', height: '100%', overflow: 'visible' }}
          >
            {/* Lignes de connexion entre pétales */}
            {universeNodes.map((_, i) => {
              const a = angleOf(i)
              const p = pt(CX, CY, PETAL_R2 + 16, a)
              return (
                <line key={i}
                  x1={CX} y1={CY} x2={p.x} y2={p.y}
                  stroke={colors.lime} strokeWidth={0.4} strokeOpacity={0.08}
                  strokeDasharray="4 6"
                />
              )
            })}

            {/* Cercles de guide */}
            <circle cx={CX} cy={CY} r={PETAL_R2 + 24} stroke={colors.lime} strokeWidth={0.5} strokeOpacity={0.08} fill="none" strokeDasharray="3 8"/>
            <circle cx={CX} cy={CY} r={PETAL_R2 + 48} stroke={colors.lime} strokeWidth={0.4} strokeOpacity={0.05} fill="none" strokeDasharray="2 12"/>

            {/* Pétales */}
            {universeNodes.map((_, i) => (
              <Petal
                key={i}
                index={i}
                total={universeNodes.length}
                active={active}
                onEnter={() => setActive(i)}
                onLeave={() => setActive(null)}
              />
            ))}

            {/* Cercle central */}
            <circle cx={CX} cy={CY} r={INNER_R + 2}
              fill={activeNode ? colors.lime : 'rgba(255,255,255,0.04)'}
              stroke={activeNode ? colors.lime : 'rgba(189,206,94,0.35)'}
              strokeWidth={1.5}
              style={{ transition: 'all 0.45s cubic-bezier(.22,1,.36,1)' }}
            />
            <circle cx={CX} cy={CY} r={INNER_R - 12}
              fill="none"
              stroke={activeNode ? colors.green : 'rgba(189,206,94,0.15)'}
              strokeWidth={1}
              strokeDasharray="4 6"
              style={{ transition: 'all 0.45s ease' }}
            />

            {/* Texte central */}
            <text
              x={CX} y={CY - 10}
              textAnchor="middle"
              fill={activeNode ? colors.green : colors.cream}
              fontSize={activeNode ? 18 : 14}
              fontFamily="'DM Sans', sans-serif"
              fontWeight={700}
              letterSpacing={1}
              style={{ transition: 'all 0.3s ease', userSelect: 'none', textTransform: 'uppercase' }}
            >
              {activeNode ? activeNode.label : 'ALIM'}
            </text>
            <text
              x={CX} y={CY + 18}
              textAnchor="middle"
              fill={activeNode ? colors.green : 'rgba(245,242,235,0.4)'}
              fontSize={13}
              fontFamily="'Caveat', cursive"
              style={{ transition: 'all 0.3s ease', userSelect: 'none' }}
            >
              {activeNode ? '→' : 'CreaBuilder'}
            </text>
          </svg>
        </div>

        {/* Panel description latéral */}
        <div style={{
          width: 'clamp(220px,28vw,320px)',
          minHeight: '240px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}>
          {activeNode ? (
            <div key={active} style={{
              animation: 'fadeUp .35s ease both',
            }}>
              {/* Numéro */}
              <div style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: '72px', lineHeight: 1,
                color: 'rgba(189,206,94,.15)',
                marginBottom: '-12px',
                userSelect: 'none',
              }}>
                {String(active + 1).padStart(2, '0')}
              </div>

              {/* Titre */}
              <div style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: 'clamp(32px,4vw,48px)',
                color: colors.lime,
                letterSpacing: '2px',
                lineHeight: 1,
                marginBottom: '16px',
              }}>
                {activeNode.label}
              </div>

              {/* Séparateur */}
              <div style={{
                width: '40px', height: '2px',
                background: `linear-gradient(to right, ${colors.lime}, transparent)`,
                marginBottom: '16px',
              }}/>

              {/* Description */}
              <div style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 'clamp(13px,1.5vw,15px)',
                color: 'rgba(245,242,235,.65)',
                lineHeight: 1.8,
              }}>
                {activeNode.desc.split(' · ').map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                    <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: colors.lime, flexShrink: 0, opacity: 0.7 }}/>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div style={{ animation: 'fadeUp .4s ease both' }}>
              {/* État repos */}
              <div style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: 'clamp(18px,2.2vw,24px)',
                color: 'rgba(245,242,235,.3)',
                fontStyle: 'italic',
                lineHeight: 1.6,
                marginBottom: '24px',
              }}>
                "Survole un pétale pour explorer mon univers."
              </div>

              {/* Petits dots indicateurs */}
              <div style={{ display: 'flex', gap: '8px' }}>
                {universeNodes.map((n, i) => (
                  <div key={i} style={{
                    width: '6px', height: '6px',
                    borderRadius: '50%',
                    background: colors.lime,
                    opacity: 0.2,
                  }}/>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Légende */}
      <div className="reveal d3" style={{
        display: 'flex',
        justifyContent: 'center',
        gap: 'clamp(16px,3vw,32px)',
        marginTop: 'clamp(40px,6vw,64px)',
        flexWrap: 'wrap',
      }}>
        {universeNodes.map((n, i) => (
          <button
            key={i}
            onClick={() => setActive(active === i ? null : i)}
            style={{
              display: 'flex', alignItems: 'center', gap: '6px',
              background: active === i ? `rgba(189,206,94,.15)` : 'transparent',
              border: `1px solid ${active === i ? colors.lime : 'rgba(189,206,94,.2)'}`,
              borderRadius: '20px',
              padding: '6px 14px',
              cursor: 'pointer',
              transition: 'all .3s ease',
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '10px', letterSpacing: '1.5px',
              textTransform: 'uppercase', fontWeight: 700,
              color: active === i ? colors.lime : 'rgba(245,242,235,.4)',
            }}
          >
            <Icon name={n.icon} size={11} color={active === i ? colors.lime : 'rgba(245,242,235,.35)'} strokeWidth={2}/>
            {n.label}
          </button>
        ))}
      </div>
    </section>
  )
}