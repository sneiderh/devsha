import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { gsap } from 'gsap'
import ParticleBackground from '../components/animations/ParticleBackground'
import Button from '../components/ui/Button'

export default function HomePage() {
  const navigate      = useNavigate()
  const headingRef    = useRef(null)
  const subheadingRef = useRef(null)
  const introRef      = useRef(null)
  const ctaRef        = useRef(null)
  const badgeRef      = useRef(null)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.fromTo(
        badgeRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 }
      )
      .fromTo(
        headingRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9 },
        '-=0.3'
      )
      .fromTo(
        subheadingRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7 },
        '-=0.5'
      )
      .fromTo(
        introRef.current,
        { y: 25, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7 },
        '-=0.4'
      )
      .fromTo(
        ctaRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 },
        '-=0.3'
      )
    })

    return () => ctx.revert()
  }, [])

  return (
    <main
      className="relative flex-1 flex items-center justify-center overflow-hidden"
      style={{ minHeight: '100dvh' }}
    >
      {/* Particle animation fills the background */}
      <ParticleBackground />

      {/* Subtle radial gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 60% at 60% 50%, rgba(139,0,255,0.06) 0%, transparent 70%), ' +
            'radial-gradient(ellipse 40% 40% at 80% 20%, rgba(255,0,110,0.06) 0%, transparent 60%)',
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div
        className="relative z-10 flex flex-col items-start justify-center px-6 sm:px-10 md:px-16 lg:px-20 w-full max-w-4xl"
        style={{ paddingTop: '4rem', paddingBottom: '4rem' }}
      >
        {/* Badge */}
        <div
          ref={badgeRef}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-6 glass"
          style={{ color: 'var(--accent-cyan)', borderColor: 'var(--accent-cyan)', opacity: 0 }}
        >
          <span
            className="w-2 h-2 rounded-full"
            style={{ background: 'var(--accent-cyan)', boxShadow: '0 0 6px var(--accent-cyan)' }}
          />
          Available for hire
        </div>

        {/* Main heading */}
        <h1
          ref={headingRef}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-tight mb-4"
          style={{ color: 'var(--text-primary)', opacity: 0, letterSpacing: '-0.03em' }}
        >
          Building{' '}
          <span
            style={{
              color: 'var(--accent-red)',
              textShadow: '0 0 20px rgba(255,0,110,0.6)',
            }}
          >
            digital
          </span>
          {' '}experiences
          <br className="hidden sm:block" />
          {' '}that{' '}
          <span
            style={{
              background: 'linear-gradient(135deg, var(--accent-red), var(--accent-purple))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            matter.
          </span>
        </h1>

        {/* Subheading */}
        <p
          ref={subheadingRef}
          className="text-base sm:text-lg md:text-xl font-medium mb-6 tracking-wide"
          style={{ color: 'var(--accent-cyan)', opacity: 0, textShadow: '0 0 8px rgba(0,255,245,0.4)' }}
        >
          Full-Stack Developer &nbsp;|&nbsp; AI Enthusiast
        </p>

        {/* Intro paragraph */}
        <p
          ref={introRef}
          className="text-sm sm:text-base md:text-lg leading-relaxed mb-10 max-w-xl"
          style={{ color: 'var(--text-secondary)', opacity: 0 }}
        >
          I design and build fast, modern web applications — from pixel-perfect
          interfaces to scalable AI-powered backends. Whether you need a stunning
          portfolio, a complex SaaS product, or an intelligent automation, I bring
          craft and engineering together.
        </p>

        {/* CTA buttons */}
        <div
          ref={ctaRef}
          className="flex flex-col sm:flex-row gap-4"
          style={{ opacity: 0 }}
        >
          <Button
            size="lg"
            variant="primary"
            onClick={() => navigate('/portfolio')}
          >
            View Portfolio
          </Button>
          <Button
            size="lg"
            variant="secondary"
            onClick={() => navigate('/contact')}
          >
            Let&apos;s Talk
          </Button>
        </div>

        {/* Stats row */}
        <div className="flex flex-wrap gap-8 mt-14">
          {[
            { value: '3+',  label: 'Years experience'  },
            { value: '20+', label: 'Projects delivered' },
            { value: '10+', label: 'Happy clients'      },
          ].map(({ value, label }) => (
            <div key={label} className="flex flex-col">
              <span
                className="text-2xl sm:text-3xl font-black"
                style={{ color: 'var(--accent-red)', textShadow: '0 0 10px rgba(255,0,110,0.4)' }}
              >
                {value}
              </span>
              <span className="text-xs sm:text-sm" style={{ color: 'var(--text-muted)' }}>
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll hint (hidden on very small screens) */}
      <div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-1 pointer-events-none"
        aria-hidden="true"
      >
        <span className="text-xs tracking-widest uppercase" style={{ color: 'var(--text-muted)' }}>
          scroll
        </span>
        <svg
          width="16" height="24" viewBox="0 0 16 24"
          fill="none" stroke="var(--accent-red)" strokeWidth="1.5"
          className="animate-bounce"
        >
          <rect x="1" y="1" width="14" height="22" rx="7" />
          <circle cx="8" cy="7" r="2" fill="var(--accent-red)" />
        </svg>
      </div>
    </main>
  )
}
