import { ArrowUpRight } from 'lucide-react'
import { FigmaIcon, LinkedInIcon, YouTubeIcon } from './BrandIcons'
import { SOCIAL_CARDS } from '../data/portfolioData'
import Reveal from './Reveal'

const ICON_MAP = {
  linkedin: LinkedInIcon,
  youtube: YouTubeIcon,
  figma: FigmaIcon,
}

export default function SocialLinksSection() {
  return (
    <section
      id="socials"
      className="relative border-t border-white/[0.06] bg-[#09090d] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="mb-3 flex items-center gap-2.5">
                <span className="h-px w-6 bg-[#e5b869]" />
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#e5b869]">
                  03 / Channels &amp; Profiles
                </span>
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#f4f3ef] sm:text-5xl">
                Connect &amp;{' '}
                <span className="font-serif font-normal italic text-[#e5b869]">
                  Explore
                </span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-[#9e9eaa]">
              Follow ongoing experiments, watch full-length edits, or inspect
              live component libraries across my creative channels.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {SOCIAL_CARDS.map((card, idx) => {
            const Icon = ICON_MAP[card.id] || ArrowUpRight
            return (
              <Reveal key={card.id} delay={idx * 90}>
                <a
                  href={card.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#0e0e14] p-7 transition-all duration-500 hover:-translate-y-1.5 ${card.borderHover} hover:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)]`}
                >
                  {/* Ambient Gradient Sweep */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${card.accent} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
                  />

                  <div className="relative z-10">
                    <div className="flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/12 bg-white/[0.04] text-[#f4f3ef] transition-all duration-300 group-hover:scale-105 group-hover:border-[#e5b869]/50 group-hover:text-[#e5b869]">
                        <Icon className="h-5 w-5" />
                      </span>

                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-[#a8a8b5] transition-all duration-300 group-hover:rotate-12 group-hover:border-[#e5b869] group-hover:bg-[#e5b869] group-hover:text-[#070709]">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    <p className="mt-7 font-mono text-xs uppercase tracking-[0.18em] text-[#8d8d99]">
                      {card.handle}
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-bold text-[#f4f3ef]">
                      {card.platform}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#9e9eaa]">
                      {card.description}
                    </p>
                  </div>

                  <div className="relative z-10 mt-8 flex items-center gap-2 border-t border-white/[0.08] pt-4 text-xs font-semibold text-[#e5b869]">
                    <span>{card.actionLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </a>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
