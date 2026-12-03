import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react'
import { LinkedInIcon } from './BrandIcons'
import { SITE_CONFIG } from '../data/portfolioData'
import Reveal from './Reveal'

export default function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2400)
    } catch {
      window.location.href = `mailto:${SITE_CONFIG.email}`
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32">
      {/* Subtle Studio Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#e5b869]/[0.09] blur-[140px]"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/12 bg-gradient-to-b from-[#111117] to-[#0a0a0e] p-8 sm:p-12 lg:p-16">
            <div className="mx-auto flex max-w-3xl flex-col items-start text-left sm:items-center sm:text-center">
              <div className="mb-4 flex items-center gap-2.5">
                <span className="h-px w-6 bg-[#e5b869]" />
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#e5b869]">
                  04 / Start a Conversation
                </span>
                <span className="hidden h-px w-6 bg-[#e5b869] sm:inline-block" />
              </div>

              <h2 className="font-display text-3xl font-bold tracking-tight text-[#f4f3ef] sm:text-5xl">
                Have a Project in{' '}
                <span className="font-serif font-normal italic text-[#e5b869]">
                  Mind?
                </span>
              </h2>

              <p className="mt-4 max-w-lg text-base leading-relaxed text-[#a8a8b5] sm:text-lg">
                Let&apos;s collaborate and bring your ideas to life.
              </p>

              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#8d8d99]">
                Whether you need a high-retention video edit, motion graphics,
                or creative direction for your brand, I respond within 24 hours.
              </p>

              {/* Direct Contact Actions */}
              <div className="mt-9 flex flex-wrap items-center gap-3.5 sm:justify-center">
                <a
                  href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
                    'Project Inquiry'
                  )}`}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#f4f3ef] px-7 py-3.5 text-sm font-semibold text-[#070709] transition-all duration-300 hover:bg-[#e5b869] hover:shadow-[0_0_28px_rgba(229,184,105,0.35)]"
                >
                  <Mail className="h-4 w-4" />
                  Email Me Directly
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3.5 font-mono text-xs text-[#d0d0da] transition-all duration-300 hover:border-[#e5b869]/50 hover:text-[#e5b869]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied {SITE_CONFIG.email}
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      {SITE_CONFIG.email}
                    </>
                  )}
                </button>

                <a
                  href={SITE_CONFIG.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.03] px-5 py-3.5 text-sm font-medium text-[#d0d0da] transition-all duration-300 hover:border-[#0a66c2]/50 hover:bg-[#0a66c2]/10 hover:text-[#f4f3ef]"
                >
                  <LinkedInIcon className="h-4 w-4 text-[#7da2ff]" />
                  Connect on LinkedIn
                  <ArrowUpRight className="h-4 w-4 text-[#8d8d99] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#f4f3ef]" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
