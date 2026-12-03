import { ArrowDownRight, ArrowUpRight, Film, Sparkles } from 'lucide-react'
import { FigmaIcon, LinkedInIcon, YouTubeIcon } from './BrandIcons'
import { SITE_CONFIG } from '../data/portfolioData'

const MARQUEE_ITEMS = [
  'UI/UX DESIGN',
  'VIDEO EDITING',
  'MOTION GRAPHICS',
  'FIGMA SYSTEMS',
  'AFTER EFFECTS',
  'DAVINCI RESOLVE',
  'PREMIERE PRO',
  'BRAND FILMS',
  'CAPCUT',
  'ADOBE PHOTOSHOP',
]

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden pt-28 pb-10 sm:pt-32"
    >
      {/* Animated Ambient Background Layers */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-studio-grid absolute inset-0 opacity-75" />
        <div className="film-grain absolute inset-0 opacity-30" />

        {/* Warm Amber & Cool Ice Ambient Orbs */}
        <div
          className="animate-float-slow absolute -left-24 top-16 h-[420px] w-[420px] rounded-full blur-[120px]"
          style={{ background: 'rgba(229, 184, 105, 0.16)' }}
        />
        <div
          className="animate-float-slow absolute -right-28 top-1/3 h-[460px] w-[460px] rounded-full blur-[135px]"
          style={{
            background: 'rgba(125, 162, 255, 0.12)',
            animationDelay: '-5s',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-48"
          style={{
            background: 'linear-gradient(to top, #070709 10%, transparent 100%)',
          }}
        />
      </div>

      {/* Main Hero Content */}
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 sm:px-8">
        {/* Top Status & Name Badge */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#d0d0da]">
              {SITE_CONFIG.availability}
            </span>
          </div>

          <div className="hidden items-center gap-2 font-mono text-xs text-[#9a9aa6] sm:flex">
            <Film className="h-3.5 w-3.5 text-[#e5b869]" />
            <span>SHOWREEL 2026 // 4K · 60FPS</span>
          </div>
        </div>

        {/* Prominent Nameplate */}
        <div className="mb-4 flex items-center gap-3">
          <span className="h-px w-8 bg-[#e5b869]" />
          <p className="font-display text-lg font-bold tracking-[0.14em] text-[#e5b869] uppercase sm:text-xl">
            {SITE_CONFIG.name}
          </p>
        </div>

        {/* Main Headline */}
        <h1 className="max-w-5xl font-display text-4xl font-extrabold leading-[1.03] tracking-[-0.03em] text-[#f4f3ef] sm:text-6xl lg:text-7xl">
          Designing{' '}
          <span className="font-serif font-normal italic text-[#e5b869]">
            Experiences.
          </span>
          <br />
          Creating{' '}
          <span className="font-serif font-normal italic text-[#d8e2ff]">
            Stories.
          </span>
          <br />
          Building Visual Impact.
        </h1>

        {/* Subtitle & Intro Grid */}
        <div className="mt-8 grid gap-8 border-t border-white/10 pt-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#e5b869] sm:text-sm">
              <Sparkles className="h-3.5 w-3.5 shrink-0" />
              {SITE_CONFIG.subtitle}
            </p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#a8a8b5] sm:text-lg">
              {SITE_CONFIG.heroIntro}
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#videos"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#f4f3ef] px-7 py-3.5 text-sm font-semibold text-[#070709] transition-all duration-300 hover:bg-[#e5b869] hover:shadow-[0_0_32px_rgba(229,184,105,0.38)]"
              >
                Explore My Work
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-[#f4f3ef] backdrop-blur-md transition-all duration-300 hover:border-[#e5b869]/60 hover:bg-white/[0.08]"
              >
                Contact Me
                <ArrowUpRight className="h-4 w-4 text-[#e5b869] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Social Icons & Quick Studio Stats */}
          <div className="flex flex-col items-start gap-6 lg:col-span-5 lg:items-end">
            <div className="flex items-center gap-3">
              <span className="mr-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#8d8d99]">
                Follow
              </span>

              <a
                href={SITE_CONFIG.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-[#d0d0da] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#e5b869]/60 hover:bg-[#e5b869]/10 hover:text-[#e5b869]"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>

              <a
                href={SITE_CONFIG.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube Channel"
                className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-[#d0d0da] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#e5b869]/60 hover:bg-[#e5b869]/10 hover:text-[#e5b869]"
              >
                <YouTubeIcon className="h-4 w-4" />
              </a>

              <a
                href={SITE_CONFIG.socials.figma}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Figma Profile"
                className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-[#d0d0da] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#e5b869]/60 hover:bg-[#e5b869]/10 hover:text-[#e5b869]"
              >
                <FigmaIcon className="h-4 w-4" />
              </a>
            </div>

            <div className="grid w-full max-w-sm grid-cols-3 gap-3 rounded-2xl border border-white/10 bg-white/[0.02] p-4 backdrop-blur-md">
              <div>
                <p className="font-display text-xl font-bold text-[#f4f3ef]">40+</p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-[#8d8d99]">
                  Films Cut
                </p>
              </div>
              <div className="border-x border-white/10 px-3">
                <p className="font-display text-xl font-bold text-[#e5b869]">25+</p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-[#8d8d99]">
                  UI Systems
                </p>
              </div>
              <div className="pl-2">
                <p className="font-display text-xl font-bold text-[#f4f3ef]">4K</p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-[#8d8d99]">
                  Post Suite
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Kinetic Discipline Marquee */}
      <div className="mt-14 border-y border-white/[0.07] bg-white/[0.015] py-3.5">
        <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-8">
              <span className="font-mono text-xs tracking-[0.22em] text-[#9a9aa6]">
                {item}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#e5b869]/60" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
