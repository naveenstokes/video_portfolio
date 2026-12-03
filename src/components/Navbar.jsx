import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { SITE_CONFIG } from '../data/portfolioData'

const NAV_LINKS = [
  { label: 'Videos', href: '#videos' },
  { label: 'About', href: '#about' },
  { label: 'Connect', href: '#socials' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMenu = () => setMobileOpen(false)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'border-b border-white/10 bg-[#070709]/80 py-3.5 backdrop-blur-xl'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Brand Wordmark */}
        <a
          href="#top"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label={`${SITE_CONFIG.name} Home`}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#e5b869]/35 bg-[#121217] font-display text-xs font-bold tracking-wider text-[#e5b869] transition-transform duration-300 group-hover:scale-105 group-hover:border-[#e5b869]">
            {SITE_CONFIG.monogram}
          </span>
          <div className="flex flex-col">
            <span className="font-display text-sm font-bold tracking-wide text-[#f4f3ef] transition-colors group-hover:text-[#e5b869]">
              {SITE_CONFIG.name}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9a9aa6]">
              Creative Studio
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-2 py-1.5 backdrop-blur-md md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-1.5 text-xs font-medium tracking-wide text-[#a8a8b3] transition-all duration-200 hover:bg-white/[0.07] hover:text-[#f4f3ef]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA & Mobile Trigger */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden items-center gap-1.5 rounded-full bg-[#f4f3ef] px-4 py-2 text-xs font-semibold text-[#070709] transition-all duration-300 hover:bg-[#e5b869] hover:shadow-[0_0_24px_rgba(229,184,105,0.35)] sm:inline-flex"
          >
            Start a Project
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#f4f3ef] transition-colors hover:border-white/25 md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-b border-white/10 bg-[#0b0b0f]/95 px-5 pb-6 pt-4 backdrop-blur-2xl md:hidden">
          <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3 text-sm font-medium text-[#f4f3ef] transition-colors hover:border-[#e5b869]/40 hover:text-[#e5b869]"
              >
                {link.label}
                <ArrowUpRight className="h-4 w-4 text-[#9a9aa6]" />
              </a>
            ))}
            <a
              href="#contact"
              onClick={closeMenu}
              className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[#e5b869] px-4 py-3 text-sm font-semibold text-[#070709]"
            >
              Let&apos;s Collaborate
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
