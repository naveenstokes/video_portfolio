import { ArrowUp } from 'lucide-react'
import { FigmaIcon, LinkedInIcon, YouTubeIcon } from './BrandIcons'
import { SITE_CONFIG } from '../data/portfolioData'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#060608] py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
        <div>
          <p className="font-display text-sm font-bold tracking-wide text-[#f4f3ef]">
            {SITE_CONFIG.name}
          </p>
          <p className="mt-1 font-mono text-[11px] text-[#7c7c89]">
            © {CURRENT_YEAR} · UI/UX Design · Video Editing · Motion Graphics
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs text-[#9a9aa6]">
          <a href="#videos" className="transition-colors hover:text-[#e5b869]">
            Videos
          </a>
          <a href="#about" className="transition-colors hover:text-[#e5b869]">
            About
          </a>
          <a href="#contact" className="transition-colors hover:text-[#e5b869]">
            Contact
          </a>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href={SITE_CONFIG.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-[#9a9aa6] transition-colors hover:border-[#e5b869]/50 hover:text-[#e5b869]"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <a
            href={SITE_CONFIG.socials.youtube}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-[#9a9aa6] transition-colors hover:border-[#e5b869]/50 hover:text-[#e5b869]"
          >
            <YouTubeIcon className="h-4 w-4" />
          </a>
          <a
            href={SITE_CONFIG.socials.figma}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Figma"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-[#9a9aa6] transition-colors hover:border-[#e5b869]/50 hover:text-[#e5b869]"
          >
            <FigmaIcon className="h-4 w-4" />
          </a>

          <a
            href="#top"
            aria-label="Back to top"
            className="ml-1 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#f4f3ef] transition-colors hover:border-[#e5b869] hover:text-[#e5b869]"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  )
}
