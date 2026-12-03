import { useEffect } from 'react'
import { ChevronLeft, ChevronRight, ExternalLink, Film, X } from 'lucide-react'
import { YouTubeIcon } from './BrandIcons'

export default function VideoModal({ project, onClose, onPrev, onNext }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose, onPrev, onNext])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xl sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full overflow-hidden rounded-3xl border border-white/15 bg-[#0c0c10] shadow-[0_32px_100px_rgba(0,0,0,0.9)] ${
          project.orientation === 'portrait' ? 'max-w-xl' : 'max-w-5xl'
        }`}
      >
        {/* Top Modal Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e5b869]/35 bg-[#e5b869]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#e5b869]">
              {project.type === 'youtube' ? (
                <YouTubeIcon className="h-3.5 w-3.5" />
              ) : (
                <Film className="h-3.5 w-3.5" />
              )}
              {project.category}
            </span>
            <span className="hidden font-mono text-xs text-[#8d8d99] sm:inline">
              {project.duration} · {project.fps}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous video project"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#d0d0da] transition-colors hover:border-[#e5b869]/60 hover:text-[#e5b869]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="Next video project"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#d0d0da] transition-colors hover:border-[#e5b869]/60 hover:text-[#e5b869]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close video player"
              className="ml-1 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[#f4f3ef] transition-colors hover:border-white/40 hover:bg-white/15"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Video Stage (MP4 with controls & sound OR YouTube Embed) */}
        <div
          className={`relative w-full bg-black ${
            project.orientation === 'portrait'
              ? 'mx-auto aspect-[9/16] max-h-[68vh]'
              : 'aspect-video'
          }`}
        >
          {project.type === 'youtube' && project.youtubeId ? (
            <iframe
              key={project.id}
              title={project.title}
              src={`https://www.youtube.com/embed/${project.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="h-full w-full border-0"
            />
          ) : (
            <video
              key={project.id}
              src={project.videoUrl}
              poster={project.thumbnail}
              controls
              autoPlay
              playsInline
              className="h-full w-full object-contain"
            />
          )}
        </div>

        {/* Bottom Details Footer */}
        <div className="flex flex-col justify-between gap-4 border-t border-white/10 p-5 sm:flex-row sm:items-center sm:px-6 sm:py-5">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-wider text-[#8d8d99]">
              <span>Client: {project.client}</span>
              <span>•</span>
              <span>{project.year}</span>
            </div>
            <h3 className="mt-1 font-display text-xl font-bold text-[#f4f3ef]">
              {project.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#a8a8b5]">
              {project.description}
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 sm:items-end">
            <div className="flex flex-wrap gap-1.5">
              {project.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-[#d0d0da]"
                >
                  {tool}
                </span>
              ))}
            </div>

            {project.type === 'youtube' && project.youtubeId && (
              <a
                href={`https://www.youtube.com/watch?v=${project.youtubeId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#e5b869] hover:underline"
              >
                Watch on YouTube
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
