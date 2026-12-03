import { useCallback, useEffect, useRef, useState } from 'react'
import { Eye, Film, Maximize2, Pause, Play, VolumeX } from 'lucide-react'
import { YouTubeIcon } from './BrandIcons'
import { VIDEO_CATEGORIES, VIDEO_PROJECTS } from '../data/portfolioData'
import Reveal from './Reveal'
import VideoModal from './VideoModal'

function VideoCard({ project, index, onOpenModal }) {
  const cardRef = useRef(null)
  const videoRef = useRef(null)
  const [inView, setInView] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [hasVideoError, setHasVideoError] = useState(false)

  // Lazy-load video source readiness only when the card nears the viewport
  useEffect(() => {
    const node = cardRef.current
    if (!node || typeof IntersectionObserver === 'undefined') {
      setInView(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { rootMargin: '200px 0px' }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const startSilentPreview = useCallback(() => {
    setIsPlaying(true)
    const videoEl = videoRef.current
    if (!videoEl || hasVideoError) return

    try {
      videoEl.muted = true
      videoEl.defaultMuted = true
      const playPromise = videoEl.play()
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Autoplay blocked by browser policy; keep thumbnail visible gracefully
          setIsPlaying(false)
        })
      }
    } catch {
      setIsPlaying(false)
    }
  }, [hasVideoError])

  const stopAndResetPreview = useCallback(() => {
    setIsPlaying(false)
    const videoEl = videoRef.current
    if (!videoEl) return

    try {
      videoEl.pause()
      videoEl.currentTime = 0
    } catch {
      // Ignore media reset errors if element isn't ready
    }
  }, [])

  const handleMouseEnter = () => {
    // Only auto-trigger on fine-pointer hover devices
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(hover: hover)').matches
    ) {
      startSilentPreview()
    }
  }

  const handleMouseLeave = () => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(hover: hover)').matches
    ) {
      stopAndResetPreview()
    }
  }

  const handleMobilePreviewToggle = (e) => {
    e.stopPropagation()
    if (isPlaying) {
      stopAndResetPreview()
    } else {
      startSilentPreview()
    }
  }

  const activePreviewSrc =
    project.type === 'mp4' ? project.videoUrl : project.previewVideoUrl
  const usesYoutubeIframeHover =
    project.type === 'youtube' && !project.previewVideoUrl && project.youtubeId

  return (
    <Reveal delay={Math.min(index * 75, 300)}>
      <article
        ref={cardRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={() => onOpenModal(project)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onOpenModal(project)
          }
        }}
        role="button"
        tabIndex={0}
        aria-label={`Open ${project.title} video player`}
        className="group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d11] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#e5b869]/45 hover:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85),0_0_40px_-18px_rgba(229,184,105,0.22)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e5b869]"
      >
        {/* 16:9 Media Stage */}
        <div className="relative aspect-video w-full overflow-hidden bg-[#08080a]">
          {/* Ambient Blurred Backdrop for Portrait (9:16) Videos */}
          {project.orientation === 'portrait' && (
            <img
              src={project.thumbnail}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-35 blur-2xl"
            />
          )}

          {/* Poster Thumbnail */}
          <img
            src={project.thumbnail}
            alt={project.title}
            loading="lazy"
            className={`relative z-[1] h-full w-full transition-all duration-700 ease-out ${
              project.orientation === 'portrait' ? 'object-contain' : 'object-cover'
            } ${
              isPlaying && !hasVideoError
                ? 'scale-105 opacity-0'
                : 'scale-100 opacity-100 group-hover:scale-105'
            }`}
          />

          {/* Lazy HTML5 Video Layer (MP4 or instant preview clip for YouTube items) */}
          {inView && activePreviewSrc && !hasVideoError && (
            <video
              ref={videoRef}
              src={activePreviewSrc}
              poster={project.thumbnail}
              muted
              playsInline
              loop
              preload="none"
              onError={() => setHasVideoError(true)}
              className={`pointer-events-none absolute inset-0 z-[2] h-full w-full transition-opacity duration-500 ${
                project.orientation === 'portrait' ? 'object-contain' : 'object-cover'
              } ${isPlaying ? 'opacity-100' : 'opacity-0'}`}
            />
          )}

          {/* Fallback Muted YouTube Hover Embed when no local preview clip is provided */}
          {inView && usesYoutubeIframeHover && isPlaying && (
            <iframe
              title={`${project.title} muted preview`}
              src={`https://www.youtube.com/embed/${project.youtubeId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${project.youtubeId}&modestbranding=1&rel=0`}
              allow="autoplay; encrypted-media"
              className="pointer-events-none absolute inset-0 h-full w-full border-0"
            />
          )}

          {/* Cinematic Vignette Gradient */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[3] bg-gradient-to-t from-[#0d0d11] via-black/15 to-black/35 opacity-85 transition-opacity duration-300 group-hover:opacity-65"
          />

          {/* Top Metadata Bar */}
          <div className="absolute inset-x-3.5 top-3.5 z-[4] flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/60 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#f4f3ef] backdrop-blur-md">
              {project.type === 'youtube' ? (
                <YouTubeIcon className="h-3 w-3 text-[#ff5a5a]" />
              ) : (
                <Film className="h-3 w-3 text-[#e5b869]" />
              )}
              {project.category}
            </span>

            <span className="rounded-full border border-white/10 bg-black/65 px-2.5 py-1 font-mono text-[10px] text-[#d0d0da] backdrop-blur-md">
              {project.duration} · {project.fps.split(' · ')[0]}
            </span>
          </div>

          {/* Center Subtle Play Ring (fades out while silent preview is playing) */}
          <div
            className={`pointer-events-none absolute inset-0 z-[4] flex items-center justify-center transition-all duration-300 ${
              isPlaying ? 'scale-90 opacity-0' : 'scale-100 opacity-100'
            }`}
          >
            <div className="flex h-13 w-13 items-center justify-center rounded-full border border-white/25 bg-black/50 text-[#f4f3ef] backdrop-blur-md transition-transform duration-300 group-hover:scale-110 group-hover:border-[#e5b869] group-hover:bg-[#e5b869] group-hover:text-[#070709]">
              <Play className="ml-0.5 h-5 w-5 fill-current" />
            </div>
          </div>

          {/* Bottom Stage Controls: Silent Live Indicator + Mobile Tap Preview Button */}
          <div className="absolute inset-x-3.5 bottom-3 z-[4] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              {isPlaying ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e5b869]/50 bg-black/75 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#e5b869] backdrop-blur-md">
                  <VolumeX className="h-3 w-3" />
                  Preview Playing
                </span>
              ) : (
                <span className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-black/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#b6b6c2] opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100 md:inline-flex">
                  <Eye className="h-3 w-3 text-[#e5b869]" />
                  Click for Sound &amp; Controls
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              {/* Mobile / Touch Tap-to-Preview Button */}
              <button
                type="button"
                onClick={handleMobilePreviewToggle}
                aria-label={isPlaying ? 'Pause video preview' : 'Tap to preview video silently'}
                className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/75 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#f4f3ef] backdrop-blur-md transition-colors hover:border-[#e5b869] hover:text-[#e5b869] md:hidden"
              >
                {isPlaying ? (
                  <>
                    <Pause className="h-3 w-3 text-[#e5b869]" />
                    Stop
                  </>
                ) : (
                  <>
                    <Play className="h-3 w-3 text-[#e5b869]" />
                    Preview
                  </>
                )}
              </button>

              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 bg-black/65 text-[#d0d0da] backdrop-blur-md transition-colors group-hover:border-[#e5b869]/60 group-hover:text-[#e5b869]">
                <Maximize2 className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>
        </div>

        {/* Card Copy */}
        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
          <div>
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8d8d99]">
                {project.client}
              </span>
              <span className="font-mono text-[11px] text-[#8d8d99]">
                {project.year}
              </span>
            </div>

            <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-[#f4f3ef] transition-colors group-hover:text-[#e5b869] sm:text-xl">
              {project.title}
            </h3>

            <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-[#9e9eaa]">
              {project.description}
            </p>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/[0.07] pt-4">
            {project.tools.map((tool) => (
              <span
                key={tool}
                className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-[#b4b4c0]"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </article>
    </Reveal>
  )
}

export default function VideoPortfolio() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)

  const filteredProjects =
    activeCategory === 'All'
      ? VIDEO_PROJECTS
      : VIDEO_PROJECTS.filter((item) => item.category === activeCategory)

  const handleNavigateModal = (direction) => {
    if (!selectedProject) return
    const currentIndex = filteredProjects.findIndex(
      (item) => item.id === selectedProject.id
    )
    if (currentIndex === -1) return
    const nextIndex =
      (currentIndex + direction + filteredProjects.length) %
      filteredProjects.length
    setSelectedProject(filteredProjects[nextIndex])
  }

  return (
    <section id="videos" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Header */}
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
            <div>
              <div className="mb-3 flex items-center gap-2.5">
                <span className="h-px w-6 bg-[#e5b869]" />
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#e5b869]">
                  01 / Featured Showreel &amp; Edits
                </span>
              </div>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#f4f3ef] sm:text-5xl">
                Video Editing &amp;{' '}
                <span className="font-serif font-normal italic text-[#e5b869]">
                  Motion
                </span>
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#9e9eaa] sm:text-base">
                Hover any cut to preview silently (or tap Preview on mobile). Click
                any project to launch the full-screen player with sound and
                playback controls.
              </p>
            </div>

            {/* Filter Pills */}
            <div
              role="tablist"
              aria-label="Filter video projects by category"
              className="flex flex-wrap gap-2"
            >
              {VIDEO_CATEGORIES.map((category) => {
                const isActive = activeCategory === category
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-full px-4 py-2 text-xs font-medium transition-all duration-300 ${
                      isActive
                        ? 'bg-[#e5b869] text-[#070709] shadow-[0_0_24px_rgba(229,184,105,0.28)]'
                        : 'border border-white/10 bg-white/[0.03] text-[#a8a8b5] hover:border-white/25 hover:text-[#f4f3ef]'
                    }`}
                  >
                    {category}
                  </button>
                )
              })}
            </div>
          </div>
        </Reveal>

        {/* Responsive Video Gallery Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => (
            <VideoCard
              key={project.id}
              project={project}
              index={idx}
              onOpenModal={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Larger Cinema Modal Player */}
      {selectedProject && (
        <VideoModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onPrev={() => handleNavigateModal(-1)}
          onNext={() => handleNavigateModal(1)}
        />
      )}
    </section>
  )
}
