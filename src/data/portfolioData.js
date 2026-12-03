/**
 * Central Portfolio Configuration — Naveen Venkatachalam
 */

const FIGMA_COLLAB_URL =
  'https://www.figma.com/design/rocuVrKDhxKCtK56m5p8iL/Collab?node-id=0-1&t=8WIbSjd4sVN9rcIb-1'

export const SITE_CONFIG = {
  name: 'Naveen Venkatachalam',
  monogram: 'NV',
  headline: 'Designing Experiences. Creating Stories. Building Visual Impact.',
  subtitle: 'UI/UX Designer | Video Editor | Motion Graphics Artist | Freelancer',
  heroIntro:
    'I craft conversion-focused digital interfaces, rhythmic brand reels, and kinetic motion graphics for ambitious startups, creators, and modern brands.',
  availability: 'Available for Select Freelance Projects',
  location: 'Remote · Worldwide',
  email: 'naveenfreelance006@gmail.com',
  socials: {
    linkedin: 'https://www.linkedin.com/in/naveenv-developer/',
    youtube: 'https://www.youtube.com/@NP_Contents/shorts',
    figma: FIGMA_COLLAB_URL,
  },
}

export const VIDEO_CATEGORIES = [
  'All',
  'Motion Graphics',
  'Commercial Reel',
]

/**
 * Uploaded Video Editing Portfolio
 */
export const VIDEO_PROJECTS = [
  {
    id: 'ecommerce-ui-motion',
    title: 'E-Commerce Add-to-Cart — UI Motion Animation',
    category: 'Motion Graphics',
    duration: '00:30',
    fps: '848×478 · MP4',
    year: '2026',
    client: 'Product UI Motion',
    orientation: 'landscape',
    tools: ['After Effects', 'Figma', 'Premiere Pro'],
    description:
      'Clean product interaction motion reel animating floating shopping cards, cursor micro-interactions, and cart badge transitions.',
    thumbnail: '/images/uploaded-thumb-2.jpg',
    type: 'mp4',
    videoUrl: '/videos/WhatsApp%20Video%202026-12-02%20at%2012.02.13%20PM.mp4',
    youtubeId: null,
  },
  {
    id: 'nahdi-mandi-promo',
    title: 'Nahdi Mandi Restaurant — Launch Promo Reel',
    category: 'Commercial Reel',
    duration: '00:27',
    fps: '9:16 · 720×1280',
    year: '2026',
    client: 'Nahdi Mandi Restaurant',
    orientation: 'portrait',
    tools: ['CapCut', 'Premiere Pro', 'DaVinci Resolve'],
    description:
      'High-energy hospitality promotional cut capturing exterior scale, crowd atmosphere, and fast-paced social retention pacing.',
    thumbnail: '/images/uploaded-thumb-3.jpg',
    type: 'mp4',
    videoUrl: '/videos/WhatsApp%20Video%202026-12-02%20at%2012.02.23%20PM.mp4',
    youtubeId: null,
  },
  {
    id: 'civilization-explainer',
    title: 'Civilization & Science — Kinetic Explainer Edit',
    category: 'Motion Graphics',
    duration: '01:16',
    fps: '9:16 · Vertical',
    year: '2026',
    client: 'Educational Shorts',
    orientation: 'portrait',
    tools: ['After Effects', 'Photoshop', 'Premiere Pro'],
    description:
      'Longer-form vertical visual essay pairing kinetic typography banners, archival imagery, and synchronized icon motion.',
    thumbnail: '/images/uploaded-thumb-4.jpg',
    type: 'mp4',
    videoUrl: '/videos/WhatsApp%20Video%202026-12-02%20at%2012.02.47%20PM.mp4',
    youtubeId: null,
  },
  {
    id: 'park-elanza-showcase',
    title: 'Park Elanza — Architectural & Pool Showcase',
    category: 'Commercial Reel',
    duration: '00:28',
    fps: '9:16 · 720×1280',
    year: '2026',
    client: 'Park Elanza',
    orientation: 'portrait',
    tools: ['DaVinci Resolve', 'CapCut', 'Premiere Pro'],
    description:
      'Crisp architectural walkthrough edit highlighting travertine stone textures, sunlit poolside reflections, and smooth speed ramps.',
    thumbnail: '/images/uploaded-thumb-5.jpg',
    type: 'mp4',
    videoUrl: '/videos/download.mp4',
    youtubeId: null,
  },
]

export const SKILLS = [
  { name: 'Figma', category: 'Design & Systems', level: 'Primary Tool' },
  { name: 'UI/UX Design', category: 'Product Craft', level: 'Core Discipline' },
  { name: 'Adobe After Effects', category: 'Motion & VFX', level: 'Primary Tool' },
  { name: 'Motion Graphics', category: 'Visual Storytelling', level: 'Core Discipline' },
  { name: 'Adobe Premiere Pro', category: 'Editorial & Cut', level: 'Primary Tool' },
  { name: 'Video Editing', category: 'Pacing & Narrative', level: 'Core Discipline' },
  { name: 'DaVinci Resolve', category: 'Color & Finishing', level: 'Color Suite' },
  { name: 'Adobe Photoshop', category: 'Visual & Key Art', level: 'Imaging' },
  { name: 'CapCut', category: 'Short-Form & Social', level: 'Rapid Turnaround' },
]

export const SOCIAL_CARDS = [
  {
    id: 'linkedin',
    platform: 'LinkedIn',
    actionLabel: 'View My Professional Profile',
    handle: '/in/naveenv-developer',
    description:
      'Experience, client collaborations, design leadership, and freelance availability.',
    url: SITE_CONFIG.socials.linkedin,
    accent: 'from-[#0a66c2]/20 via-transparent to-transparent',
    borderHover: 'hover:border-[#0a66c2]/50',
  },
  {
    id: 'youtube',
    platform: 'YouTube',
    actionLabel: 'Watch My Videos',
    handle: '@NP_Contents',
    description:
      'Full-resolution Shorts, motion graphics edits, reels, and storytelling cuts.',
    url: SITE_CONFIG.socials.youtube,
    accent: 'from-[#ff3b3b]/20 via-transparent to-transparent',
    borderHover: 'hover:border-[#ff3b3b]/50',
  },
  {
    id: 'figma',
    platform: 'Figma',
    actionLabel: 'Explore My Designs',
    handle: 'Collab Workspace',
    description:
      'Interactive prototypes, UI explorations, wireframes, and live Figma design files.',
    url: SITE_CONFIG.socials.figma,
    accent: 'from-[#e5b869]/20 via-transparent to-transparent',
    borderHover: 'hover:border-[#e5b869]/50',
  },
]
