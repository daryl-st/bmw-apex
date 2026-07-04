export const COLORS = {
  background: '#050505',
  text: '#ffffff',
  accent: '#1c69d4',
  silver: '#a8a8a8',
  glass: 'rgba(255, 255, 255, 0.08)',
  glassBorder: 'rgba(255, 255, 255, 0.12)',
} as const

export const METRICS = [
  { label: '0–100 km/h', value: 4.4, suffix: 's', decimals: 1 },
  { label: 'Top Speed', value: 270, suffix: ' km/h', decimals: 0 },
  { label: 'Horsepower', value: 653, suffix: ' HP', decimals: 0 },
  { label: 'Electric Range', value: 88, suffix: ' km', decimals: 0 },
] as const

export const TECH_FEATURES = [
  {
    title: 'BMW Operating System 8',
    description:
      'Curved display integration puts navigation, media, and vehicle settings within natural reach.',
  },
  {
    title: 'M Hybrid V8',
    description:
      'A 4.4-litre V8 paired with electric drive delivers instant torque and sustained M performance.',
  },
  {
    title: 'M xDrive',
    description:
      'Intelligent all-wheel drive distributes power with precision for confidence in every condition.',
  },
  {
    title: 'BMW Live Cockpit Professional',
    description:
      'Augmented navigation and voice control keep focus on the road ahead, not the screen.',
  },
] as const

export const ENGINEERING_CALLOUTS = [
  {
    title: 'M Hybrid System',
    description:
      'Plug-in hybrid architecture balances 653 HP output with everyday electric usability.',
  },
  {
    title: 'Cape York Green Metallic',
    description:
      'Signature XM paint finish with gold accents and red highlights — sculpted for presence.',
  },
  {
    title: 'Adaptive M Suspension',
    description:
      'Continuously adjusted damping delivers comfort on the boulevard, precision on the apex.',
  },
] as const

export const NAV_LINKS = [
  { label: 'Design', href: '#exterior' },
  { label: 'Performance', href: '#performance' },
  { label: 'Interior', href: '#interior' },
  { label: 'Gallery', href: '#gallery' },
] as const

export const FOOTER_LINKS = {
  contact: 'mailto:hello@bmw-xm.dev',
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
} as const

export const MODEL_CREDIT = {
  title: 'BMW XM - 2023',
  author: 'Unn Tech',
  url: 'https://skfb.ly/oKs9w',
  license: 'http://creativecommons.org/licenses/by/4.0/',
  licenseName: 'CC BY 4.0',
} as const

export const GALLERY_PRESETS = ['front', 'side', 'rear', 'top'] as const
export type GalleryPreset = (typeof GALLERY_PRESETS)[number]
