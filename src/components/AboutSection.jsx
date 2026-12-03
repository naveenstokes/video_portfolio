import { Award, CheckCircle2, Clapperboard, Palette, Sparkles, Wand2 } from 'lucide-react'
import { SITE_CONFIG, SKILLS } from '../data/portfolioData'
import Reveal from './Reveal'

const DISCIPLINE_PILLARS = [
  {
    icon: Palette,
    title: 'UI/UX Architecture',
    desc: 'Conversion-ready websites, SaaS dashboards, mobile flows, and scalable Figma systems.',
  },
  {
    icon: Clapperboard,
    title: 'Editorial & Color',
    desc: 'Narrative pacing, sound-driven cuts, and cinema-grade color pipelines in Premiere & DaVinci.',
  },
  {
    icon: Wand2,
    title: 'Motion Storytelling',
    desc: 'Kinetic typography, 3D glass interfaces, and bespoke After Effects visual identities.',
  },
]

export default function AboutSection() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          {/* Left Column: Studio Visual & Craft Summary */}
          <Reveal className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-[#0e0e13] p-3">
              <div className="relative aspect-[4/4.3] overflow-hidden rounded-2xl bg-[#070709]">
                <img
                  src="/images/about-studio.jpg"
                  alt="Creative design and color grading studio workspace"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#070709] via-transparent to-black/25"
                />

                {/* Studio Overlay Badge */}
                <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/15 bg-black/70 p-4 backdrop-blur-xl">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#e5b869]">
                      Creative Suite // 04
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] text-emerald-400">
                      <CheckCircle2 className="h-3 w-3" />
                      Remote Worldwide
                    </span>
                  </div>
                  <p className="mt-1.5 font-display text-base font-bold text-[#f4f3ef]">
                    Where Interface Logic Meets Cinematic Rhythm
                  </p>
                </div>
              </div>
            </div>

            {/* 3 Core Pillars */}
            <div className="mt-5 grid gap-3">
              {DISCIPLINE_PILLARS.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="flex items-start gap-3.5 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 transition-colors hover:border-white/20"
                >
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#e5b869]/30 bg-[#e5b869]/10 text-[#e5b869]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="font-display text-sm font-bold text-[#f4f3ef]">
                      {title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#9e9eaa]">
                      {desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Right Column: Narrative & Highlighted Skills */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="mb-3 flex items-center gap-2.5">
                <span className="h-px w-6 bg-[#e5b869]" />
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#e5b869]">
                  02 / About Me
                </span>
              </div>

              <h2 className="font-display text-3xl font-bold leading-tight tracking-tight text-[#f4f3ef] sm:text-5xl">
                Obsessed with{' '}
                <span className="font-serif font-normal italic text-[#e5b869]">
                  Visual Craft,
                </span>{' '}
                Built for Real Impact.
              </h2>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#b2b2be]">
                <p>
                  I&apos;m <strong className="font-semibold text-[#f4f3ef]">{SITE_CONFIG.name}</strong>,
                  a multidisciplinary UI/UX Designer, Video Editor, and Motion
                  Graphics Artist partnering with founders, creative directors,
                  and digital brands worldwide.
                </p>
                <p>
                  My workflow bridges two worlds that rarely speak the same
                  language: the structural clarity of product design and the
                  emotional momentum of film. Whether architecting a high-converting
                  SaaS dashboard in Figma or grading a 4K launch film in DaVinci
                  Resolve, every pixel and every frame serves one purpose—making
                  audiences feel something and take action.
                </p>
              </div>
            </Reveal>

            {/* Skills & Toolset */}
            <Reveal delay={120}>
              <div className="mt-10 border-t border-white/10 pt-8">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-[#e5b869]" />
                    <h3 className="font-display text-lg font-bold text-[#f4f3ef]">
                      Core Skills &amp; Production Stack
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#8d8d99]">
                    <Award className="h-3.5 w-3.5 text-[#e5b869]" />
                    End-to-End Execution
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  {SKILLS.map((skill) => (
                    <div
                      key={skill.name}
                      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d12] p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#e5b869]/50 hover:bg-[#121219]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[#8d8d99]">
                          {skill.category}
                        </span>
                        <span className="h-1.5 w-1.5 rounded-full bg-[#e5b869]/60 transition-transform duration-300 group-hover:scale-150 group-hover:bg-[#e5b869]" />
                      </div>
                      <p className="mt-2 font-display text-sm font-bold text-[#f4f3ef] transition-colors group-hover:text-[#e5b869]">
                        {skill.name}
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-[#787886]">
                        {skill.level}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
