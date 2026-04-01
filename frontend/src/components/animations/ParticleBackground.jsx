import { useEffect, useRef } from 'react'
import { useTheme } from '../../context/ThemeContext'
import moonSrc from '../../assets/moon.png'
import sunSrc  from '../../assets/sun.png'

// ── Tuning constants ───────────────────────────────────────────────────
const STAR_COUNT_DESKTOP  = 120
const STAR_COUNT_MOBILE   = 60
const CONSTELLATION_DIST  = 130   // max px between stars to draw a static line
const CURSOR_DIST         = 200   // max px from cursor to activate a line
const MAX_CONSTELLATION   = 3     // max static neighbours per star
const MOON_SIZE_DESKTOP   = 320   // rendered diameter px
const MOON_SIZE_MOBILE    = 180
const SUN_SIZE_DESKTOP    = 300   // rendered diameter px
const SUN_SIZE_MOBILE     = 160

export default function ParticleBackground() {
  const canvasRef = useRef(null)
  const { theme }  = useTheme()
  const mouseRef   = useRef({ x: -9999, y: -9999 })
  const rafRef     = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isDark = theme === 'dark'

    // ── Theme-aware colours ───────────────────────────────────────────
    // Dark  → cool blue-white stars + neon accents
    // Light → warm golden particles matching the sun palette
    const starColors = isDark
      ? ['255,255,255', '255,255,255', '200,220,255', '255,0,110', '0,255,245', '139,0,255']
      : ['255,180,40',  '255,210,80',  '255,140,20',  '255,100,0', '255,200,60','240,120,0']

    const constellationColor = isDark ? '180,200,255' : '255,160,30'
    const cursorColor        = isDark ? '255,0,110'   : '255,100,0'
    const flareColor         = isDark ? '255,255,255' : '255,220,100'

    // ── State ─────────────────────────────────────────────────────────
    let W = 0, H = 0
    let stars = []
    let edges = []   // static constellation edges [{a, b}]

    // Moon / Sun
    let celestialImg    = null
    let celestialLoaded = false
    let celestialX = 0, celestialY = 0, celestialSize = 0

    // ── Preload both images, use the right one for this theme ─────────
    const img = new Image()
    img.src = isDark ? moonSrc : sunSrc
    img.onload = () => {
      celestialImg    = img
      celestialLoaded = true
    }

    // ── Resize ────────────────────────────────────────────────────────
    function resize() {
      const dpr = window.devicePixelRatio || 1
      W = canvas.offsetWidth
      H = canvas.offsetHeight
      canvas.width  = W * dpr
      canvas.height = H * dpr
      ctx.setTransform(1, 0, 0, 1, 0, 0)   // reset before rescaling
      ctx.scale(dpr, dpr)

      if (isDark) {
        celestialSize = W < 768 ? MOON_SIZE_MOBILE : MOON_SIZE_DESKTOP
        // Moon: top-right, partially off-screen
        celestialX = W - celestialSize * 0.62
        celestialY = -celestialSize * 0.18
      } else {
        celestialSize = W < 768 ? SUN_SIZE_MOBILE : SUN_SIZE_DESKTOP
        // Sun: top-right, partially off-screen, a bit more visible
        celestialX = W - celestialSize * 0.55
        celestialY = -celestialSize * 0.22
      }

      buildStars()
      buildEdges()
    }

    // ── Star factory ──────────────────────────────────────────────────
    function buildStars() {
      const count = W < 768 ? STAR_COUNT_MOBILE : STAR_COUNT_DESKTOP
      stars = Array.from({ length: count }, () => {
        const isBright = Math.random() < 0.15   // 15 % are bigger/brighter
        return {
          x:          Math.random() * W,
          y:          Math.random() * H,
          vx:         (Math.random() - 0.5) * (reducedMotion ? 0 : 0.12),
          vy:         (Math.random() - 0.5) * (reducedMotion ? 0 : 0.08),
          r:          isBright ? Math.random() * 1.4 + 1.2 : Math.random() * 0.9 + 0.4,
          color:      starColors[Math.floor(Math.random() * starColors.length)],
          // twinkle
          twinkleSpeed:  Math.random() * 0.02 + 0.008,
          twinklePhase:  Math.random() * Math.PI * 2,
          baseAlpha:     isBright ? 0.85 : Math.random() * 0.4 + 0.3,
          // cross flare on bright stars
          flare: isBright,
        }
      })
    }

    // ── Build static constellation edges (Delaunay-lite) ─────────────
    // For each star find up to MAX_CONSTELLATION nearest neighbours
    // within CONSTELLATION_DIST. Keep edge list deduplicated.
    function buildEdges() {
      edges = []
      const used = new Set()
      for (let i = 0; i < stars.length; i++) {
        let neighbours = []
        for (let j = 0; j < stars.length; j++) {
          if (i === j) continue
          const dx = stars[i].x - stars[j].x
          const dy = stars[i].y - stars[j].y
          const d  = Math.sqrt(dx * dx + dy * dy)
          if (d < CONSTELLATION_DIST) neighbours.push({ j, d })
        }
        neighbours.sort((a, b) => a.d - b.d)
        neighbours.slice(0, MAX_CONSTELLATION).forEach(({ j }) => {
          const key = i < j ? `${i}-${j}` : `${j}-${i}`
          if (!used.has(key)) {
            used.add(key)
            edges.push({ a: i, b: j })
          }
        })
      }
    }

    // ── Draw celestial body (moon in dark mode, sun in light mode) ───
    function drawCelestial() {
      if (!celestialLoaded) return
      ctx.save()

      const cx = celestialX + celestialSize / 2
      const cy = celestialY + celestialSize / 2

      if (isDark) {
        // ── Moon: cool blue atmospheric glow ──────────────────────────
        const grd = ctx.createRadialGradient(cx, cy, celestialSize * 0.3, cx, cy, celestialSize * 0.95)
        grd.addColorStop(0,   'rgba(160,200,255,0.16)')
        grd.addColorStop(0.5, 'rgba(100,160,255,0.06)')
        grd.addColorStop(1,   'rgba(0,0,0,0)')
        ctx.fillStyle = grd
        ctx.beginPath()
        ctx.arc(cx, cy, celestialSize * 0.95, 0, Math.PI * 2)
        ctx.fill()

        // Moon image at near-full opacity (has white bg — use source-over, it blends into dark)
        ctx.globalAlpha = 0.92
        ctx.drawImage(celestialImg, celestialX, celestialY, celestialSize, celestialSize)

      } else {
        // ── Sun: layered warm corona glow ─────────────────────────────

        // Outermost wide diffuse corona
        const outerGlow = ctx.createRadialGradient(cx, cy, celestialSize * 0.2, cx, cy, celestialSize * 1.4)
        outerGlow.addColorStop(0,   'rgba(255,180,0,0.18)')
        outerGlow.addColorStop(0.4, 'rgba(255,120,0,0.10)')
        outerGlow.addColorStop(0.7, 'rgba(255,80,0,0.04)')
        outerGlow.addColorStop(1,   'rgba(255,60,0,0)')
        ctx.fillStyle = outerGlow
        ctx.beginPath()
        ctx.arc(cx, cy, celestialSize * 1.4, 0, Math.PI * 2)
        ctx.fill()

        // Inner tight corona bloom
        const innerGlow = ctx.createRadialGradient(cx, cy, celestialSize * 0.1, cx, cy, celestialSize * 0.75)
        innerGlow.addColorStop(0,   'rgba(255,230,100,0.35)')
        innerGlow.addColorStop(0.5, 'rgba(255,160,20,0.18)')
        innerGlow.addColorStop(1,   'rgba(255,80,0,0)')
        ctx.fillStyle = innerGlow
        ctx.beginPath()
        ctx.arc(cx, cy, celestialSize * 0.75, 0, Math.PI * 2)
        ctx.fill()

        // Sun image — use 'screen' blend so the checker/white edges vanish
        // and the fiery corona merges naturally with the light background
        ctx.globalCompositeOperation = 'multiply'
        ctx.globalAlpha = 0.88
        ctx.drawImage(celestialImg, celestialX, celestialY, celestialSize, celestialSize)
      }

      ctx.globalCompositeOperation = 'source-over'
      ctx.globalAlpha = 1
      ctx.restore()
    }

    // ── Draw a star cross-flare (4 spikes) ───────────────────────────
    function drawFlare(x, y, r, alpha) {
      const len = r * 5
      ctx.save()
      ctx.globalAlpha = alpha * 0.35
      ctx.strokeStyle = `rgb(${flareColor})`
      ctx.lineWidth   = 0.6
      // horizontal
      ctx.beginPath(); ctx.moveTo(x - len, y); ctx.lineTo(x + len, y); ctx.stroke()
      // vertical
      ctx.beginPath(); ctx.moveTo(x, y - len); ctx.lineTo(x, y + len); ctx.stroke()
      ctx.restore()
    }

    // ── Main draw loop ────────────────────────────────────────────────
    let tick = 0
    function draw() {
      tick++
      ctx.clearRect(0, 0, W, H)

      // Celestial body behind everything (moon or sun)
      drawCelestial()

      const mx = mouseRef.current.x
      const my = mouseRef.current.y

      // Update star positions (very slow drift)
      stars.forEach(s => {
        s.x += s.vx
        s.y += s.vy
        if (s.x < -2)    s.x = W + 2
        if (s.x > W + 2) s.x = -2
        if (s.y < -2)    s.y = H + 2
        if (s.y > H + 2) s.y = -2
        // advance twinkle phase
        s.twinklePhase += s.twinkleSpeed
      })

      // ── Draw static constellation lines ──────────────────────────
      edges.forEach(({ a, b }) => {
        const sa = stars[a], sb = stars[b]
        const dx = sa.x - sb.x
        const dy = sa.y - sb.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        const alpha = (1 - dist / CONSTELLATION_DIST) * 0.18
        ctx.beginPath()
        ctx.strokeStyle = `rgba(${constellationColor},${alpha})`
        ctx.lineWidth   = 0.8
        ctx.moveTo(sa.x, sa.y)
        ctx.lineTo(sb.x, sb.y)
        ctx.stroke()
      })

      // ── Draw cursor-activated lines ───────────────────────────────
      stars.forEach(s => {
        const cdx  = s.x - mx
        const cdy  = s.y - my
        const dist = Math.sqrt(cdx * cdx + cdy * cdy)
        if (dist < CURSOR_DIST) {
          const alpha = (1 - dist / CURSOR_DIST) * 0.7
          // gradient line from star to cursor
          const grad = ctx.createLinearGradient(s.x, s.y, mx, my)
          grad.addColorStop(0, `rgba(${s.color},${alpha})`)
          grad.addColorStop(1, `rgba(${cursorColor},${alpha * 0.5})`)
          ctx.beginPath()
          ctx.strokeStyle = grad
          ctx.lineWidth   = alpha * 1.4
          ctx.moveTo(s.x, s.y)
          ctx.lineTo(mx, my)
          ctx.stroke()
        }
      })

      // ── Draw stars ────────────────────────────────────────────────
      stars.forEach(s => {
        const twinkle = 0.5 + 0.5 * Math.sin(s.twinklePhase)
        const alpha   = s.baseAlpha * (0.6 + 0.4 * twinkle)
        const radius  = s.r * (0.85 + 0.15 * twinkle)

        // Glow halo for brighter stars
        if (s.flare) {
          const halo = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, radius * 4)
          halo.addColorStop(0,   `rgba(${s.color},${alpha * 0.6})`)
          halo.addColorStop(0.5, `rgba(${s.color},${alpha * 0.15})`)
          halo.addColorStop(1,   `rgba(${s.color},0)`)
          ctx.beginPath()
          ctx.fillStyle = halo
          ctx.arc(s.x, s.y, radius * 4, 0, Math.PI * 2)
          ctx.fill()

          drawFlare(s.x, s.y, radius, alpha)
        }

        // Star dot
        ctx.beginPath()
        ctx.fillStyle = `rgba(${s.color},${alpha})`
        ctx.arc(s.x, s.y, radius, 0, Math.PI * 2)
        ctx.fill()
      })

      rafRef.current = requestAnimationFrame(draw)
    }

    // ── Mouse / touch ─────────────────────────────────────────────────
    function onMouseMove(e) {
      const rect = canvas.getBoundingClientRect()
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top }
    }
    function onMouseLeave() { mouseRef.current = { x: -9999, y: -9999 } }
    function onTouchMove(e) {
      if (!e.touches.length) return
      const rect = canvas.getBoundingClientRect()
      const t = e.touches[0]
      mouseRef.current = { x: t.clientX - rect.left, y: t.clientY - rect.top }
    }

    // ── Init ──────────────────────────────────────────────────────────
    resize()
    draw()

    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    window.addEventListener('mousemove',  onMouseMove)
    window.addEventListener('mouseleave', onMouseLeave)
    window.addEventListener('touchmove',  onTouchMove, { passive: true })

    return () => {
      cancelAnimationFrame(rafRef.current)
      ro.disconnect()
      window.removeEventListener('mousemove',  onMouseMove)
      window.removeEventListener('mouseleave', onMouseLeave)
      window.removeEventListener('touchmove',  onTouchMove)
    }
  }, [theme])

  return (
    <canvas
      ref={canvasRef}
      className="no-transition absolute inset-0 w-full h-full"
      aria-hidden="true"
      style={{ display: 'block' }}
    />
  )
}
