export const COLORS = {
  background: '#050505',
  text: '#ffffff',
  accent: '#1c69d4',
  silver: '#a8a8a8',
  glass: 'rgba(255, 255, 255, 0.08)',
  glassBorder: 'rgba(255, 255, 255, 0.12)',
} as const

export const METRICS = [
  { label: '0–100 km/h', value: 2.9, suffix: 's', decimals: 1 },
  { label: 'Top Speed', value: 320, suffix: ' km/h', decimals: 0 },
  { label: 'Horsepower', value: 750, suffix: ' HP', decimals: 0 },
  { label: 'Range', value: 620, suffix: ' km', decimals: 0 },
] as const

export const TECH_FEATURES = [
  {
    title: 'Neural Drive',
    description: 'Predictive AI adapts handling and comfort to every road surface in real time.',
  },
  {
    title: 'Holo Interface',
    description: 'Augmented windshield projection keeps eyes on the horizon, not the dashboard.',
  },
  {
    title: 'Apex Shield',
    description: 'Self-healing nano-coating preserves the signature finish through every season.',
  },
  {
    title: 'Quantum Link',
    description: 'Vehicle-to-grid intelligence optimizes energy flow across your entire ecosystem.',
  },
] as const

export const ENGINEERING_CALLOUTS = [
  {
    title: 'Carbon Core',
    description: 'Ultra-light monocoque chassis engineered for rigidity without compromise.',
  },
  {
    title: 'Aero Blade',
    description: 'Active rear diffuser channels airflow for maximum downforce at speed.',
  },
  {
    title: 'Solid-State Power',
    description: 'Next-generation battery architecture delivers range without the weight penalty.',
  },
] as const

export const NAV_LINKS = [
  { label: 'Design', href: '#exterior' },
  { label: 'Performance', href: '#performance' },
  { label: 'Interior', href: '#interior' },
  { label: 'Gallery', href: '#gallery' },
] as const

export const FOOTER_LINKS = {
  contact: 'mailto:hello@bmw-apex.dev',
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
} as const

export const GALLERY_PRESETS = ['front', 'side', 'rear', 'top'] as const
export type GalleryPreset = (typeof GALLERY_PRESETS)[number]
