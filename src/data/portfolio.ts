import { siteConfig } from '../config/siteConfig';

/**
 * Centralized editable portfolio data for JAY.UNCUTS.
 * Video paths point directly to the folders inside `public/videos/`.
 * Update titles, descriptions, or swap MP4 filenames here without touching component code.
 */

export const PORTFOLIO_CATEGORIES = [
  'All Work',
  'VSL’s and launch videos',
  'talking head + motion graphics',
  'pure motion graphics & voice overs',
  'lyrical edits & montages',
] as const;

export type PortfolioCategory = Exclude<(typeof PORTFOLIO_CATEGORIES)[number], 'All Work'>;
export type PortfolioFilter = (typeof PORTFOLIO_CATEGORIES)[number];

export type AspectRatioVariant = '16:9' | '9:16' | '4:3';

export type GalleryLayoutMode = 'landscape-16-9' | 'vertical-9-16' | 'mixed-editorial';

export interface CategoryGalleryMeta {
  category: PortfolioCategory;
  /** Optional display-cased heading (falls back to `category`) */
  displayTitle?: string;
  indexLabel: string;
  formatLabel?: string;
  layoutMode: GalleryLayoutMode;
  summary?: string;
  minimalCards?: boolean;
}

/**
 * Encodes folder and file path segments using `encodeURI` so spaces become `%20`
 * while preserving valid path characters (`'`, `+`, `&`) required by Vite and static hosts.
 */
function buildVideoPath(folder: string, filename: string, r2Key?: string): string {
  if (siteConfig.mediaBaseUrl && r2Key) {
    return `${siteConfig.mediaBaseUrl}/${r2Key}`;
  }
  return encodeURI(`/videos/${folder}/${filename}`);
}

const FOLDERS = {
  vsl: "VSL'S AND LAUNCH VIDEOS",
  talkingHead: 'TALKING HEADS + MOTION GRAPHICS',
  motionVoiceover: 'MOTION GRAPHICS + VOICEOVERS',
  montages: 'MONTAGES & LYRICAL EDITS',
} as const;

export const PORTFOLIO_CATEGORY_META: Record<PortfolioCategory, CategoryGalleryMeta> = {
  'VSL’s and launch videos': {
    category: 'VSL’s and launch videos',
    indexLabel: '01',
    layoutMode: 'landscape-16-9',
    minimalCards: true,
  },
  'talking head + motion graphics': {
    category: 'talking head + motion graphics',
    displayTitle: 'Talking Head + Motion Graphics',
    indexLabel: '02',
    layoutMode: 'vertical-9-16',
    summary:
      'Audio has been disabled due to copyright restrictions and client privacy considerations.',
    minimalCards: true,
  },
  'pure motion graphics & voice overs': {
    category: 'pure motion graphics & voice overs',
    displayTitle: 'Motion Graphics + Voiceovers',
    indexLabel: '03',
    layoutMode: 'vertical-9-16',
    summary:
      'This section showcases motion graphics projects created using client-provided voiceovers.',
    minimalCards: true,
  },
  'lyrical edits & montages': {
    category: 'lyrical edits & montages',
    displayTitle: 'Lyrical Edits & Montages',
    indexLabel: '04',
    layoutMode: 'mixed-editorial',
    summary:
      'A blend of carefully curated B-roll, audio-driven storytelling, and layered sound design that brings every montage and lyrical edit to life.',
    minimalCards: true,
  },
};

export interface PortfolioProject {
  id: string;
  indexNumber: string;
  title: string;
  /** Editable client Instagram handle (e.g. '@gabechiaa') */
  clientHandle?: string;
  /** Optional Instagram profile URL for the client attribution */
  clientUrl?: string;
  /** Hides technical metadata (duration, format, deliverables) in the detail modal */
  hideModalTechnicalMeta?: boolean;
  /** Forces playback to stay muted (no audio) in previews and the modal player */
  audioDisabled?: boolean;
  /** Starts muted with an independent per-video sound toggle that resets to muted on end */
  defaultMutedToggle?: boolean;
  /** Keeps the extracted thumbnail visible at rest and fades in video on hover */
  preferPosterAtRest?: boolean;
  category: PortfolioCategory;
  aspectRatio: AspectRatioVariant;
  duration: string;
  formatNote: string;
  thumbnail: string;
  /** Preview clip shown on hover and frame-sampled lazily in the gallery */
  videoPreviewUrl?: string;
  /** Primary MP4 playback source for the project modal */
  mp4Url?: string;
  /** Optional Vimeo or YouTube embed URL (used if mp4Url is omitted or fallback preferred) */
  embedUrl?: string;
  description: string;
  deliverables: string[];
  isPlaceholder: boolean;
}

export const portfolioProjects: PortfolioProject[] = [
  // =========================================================================
  // CATEGORY 1 — VSL'S AND LAUNCH VIDEOS (4 slots: 01, 02, 03, 04 — all 16:9)
  // Edit `clientHandle` / `clientUrl` below to update client attributions.
  // =========================================================================
  {
    id: 'vsl-01',
    indexNumber: '01',
    title: 'VSL',
    clientHandle: '@gabechiaa',
    clientUrl: 'https://www.instagram.com/gabechiaa/',
    hideModalTechnicalMeta: true,
    category: 'VSL’s and launch videos',
    aspectRatio: '16:9',
    duration: '01:19',
    formatNote: '',
    thumbnail: '/assets/work-vsl.png',
    videoPreviewUrl: buildVideoPath(FOLDERS.vsl, 'VSL 01.mp4', 'videos/vsl-launch/vsl-01.mp4'),
    mp4Url: buildVideoPath(FOLDERS.vsl, 'VSL 01.mp4', 'videos/vsl-launch/vsl-01.mp4'),
    description: '',
    deliverables: [],
    isPlaceholder: false,
  },
  {
    id: 'vsl-02',
    indexNumber: '02',
    title: 'Launch Video',
    clientHandle: '@yusan.lin',
    clientUrl: 'https://www.instagram.com/yusan.lin/',
    hideModalTechnicalMeta: true,
    category: 'VSL’s and launch videos',
    aspectRatio: '16:9',
    duration: '01:31',
    formatNote: '',
    thumbnail: '/assets/showreel-poster.png',
    videoPreviewUrl: buildVideoPath(FOLDERS.vsl, 'VSL 02.mp4', 'videos/vsl-launch/vsl-02.mp4'),
    mp4Url: buildVideoPath(FOLDERS.vsl, 'VSL 02.mp4', 'videos/vsl-launch/vsl-02.mp4'),
    description: '',
    deliverables: [],
    isPlaceholder: false,
  },
  {
    id: 'vsl-03',
    indexNumber: '03',
    title: 'VSL',
    clientHandle: '@dtclabs.asia',
    clientUrl: 'https://www.instagram.com/dtclabs.asia/',
    hideModalTechnicalMeta: true,
    category: 'VSL’s and launch videos',
    aspectRatio: '16:9',
    duration: '07:12',
    formatNote: '',
    thumbnail: '/assets/hero-cinema.png',
    videoPreviewUrl: buildVideoPath(FOLDERS.vsl, 'VSL 03.mp4', 'videos/vsl-launch/vsl-03.mp4'),
    mp4Url: buildVideoPath(FOLDERS.vsl, 'VSL 03.mp4', 'videos/vsl-launch/vsl-03.mp4'),
    description: '',
    deliverables: [],
    isPlaceholder: false,
  },
  {
    id: 'vsl-04',
    indexNumber: '04',
    title: 'Launch Video',
    hideModalTechnicalMeta: true,
    category: 'VSL’s and launch videos',
    aspectRatio: '16:9',
    duration: '01:12',
    formatNote: '',
    thumbnail: '/assets/work-motion.png',
    videoPreviewUrl: buildVideoPath(FOLDERS.vsl, 'VSL 04.mp4', 'videos/vsl-launch/vsl-04.mp4'),
    mp4Url: buildVideoPath(FOLDERS.vsl, 'VSL 04.mp4', 'videos/vsl-launch/vsl-04.mp4'),
    description: '',
    deliverables: [],
    isPlaceholder: false,
  },

  // =========================================================================
  // CATEGORY 2 — TALKING HEADS + MOTION GRAPHICS (7 slots: 01–07 — all 9:16)
  // Source files 1.mp4–7.mp4 in original order. Audio intentionally disabled.
  // =========================================================================
  {
    id: 'talking-head-1',
    indexNumber: '01',
    title: '01',
    category: 'talking head + motion graphics',
    aspectRatio: '9:16',
    duration: '00:24',
    formatNote: '',
    thumbnail: '/assets/work-talkinghead.png',
    videoPreviewUrl: buildVideoPath(FOLDERS.talkingHead, '1.mp4', 'videos/talking-head-motion/01.mp4'),
    mp4Url: buildVideoPath(FOLDERS.talkingHead, '1.mp4', 'videos/talking-head-motion/01.mp4'),
    description: '',
    deliverables: [],
    audioDisabled: true,
    isPlaceholder: false,
  },
  {
    id: 'talking-head-2',
    indexNumber: '02',
    title: '02',
    category: 'talking head + motion graphics',
    aspectRatio: '9:16',
    duration: '00:21',
    formatNote: '',
    thumbnail: '/assets/about-studio.png',
    videoPreviewUrl: buildVideoPath(FOLDERS.talkingHead, '2.mp4', 'videos/talking-head-motion/02.mp4'),
    mp4Url: buildVideoPath(FOLDERS.talkingHead, '2.mp4', 'videos/talking-head-motion/02.mp4'),
    description: '',
    deliverables: [],
    audioDisabled: true,
    isPlaceholder: false,
  },
  {
    id: 'talking-head-3',
    indexNumber: '03',
    title: '03',
    category: 'talking head + motion graphics',
    aspectRatio: '9:16',
    duration: '00:13',
    formatNote: '',
    thumbnail: '/assets/work-talkinghead.png',
    videoPreviewUrl: buildVideoPath(FOLDERS.talkingHead, '3.mp4', 'videos/talking-head-motion/03.mp4'),
    mp4Url: buildVideoPath(FOLDERS.talkingHead, '3.mp4', 'videos/talking-head-motion/03.mp4'),
    description: '',
    deliverables: [],
    audioDisabled: true,
    isPlaceholder: false,
  },
  {
    id: 'talking-head-4',
    indexNumber: '04',
    title: '04',
    category: 'talking head + motion graphics',
    aspectRatio: '9:16',
    duration: '00:17',
    formatNote: '',
    thumbnail: '/assets/about-studio.png',
    videoPreviewUrl: buildVideoPath(FOLDERS.talkingHead, '4.mp4', 'videos/talking-head-motion/04.mp4'),
    mp4Url: buildVideoPath(FOLDERS.talkingHead, '4.mp4', 'videos/talking-head-motion/04.mp4'),
    description: '',
    deliverables: [],
    audioDisabled: true,
    isPlaceholder: false,
  },
  {
    id: 'talking-head-5',
    indexNumber: '05',
    title: '05',
    category: 'talking head + motion graphics',
    aspectRatio: '9:16',
    duration: '00:44',
    formatNote: '',
    thumbnail: '/assets/work-talkinghead.png',
    videoPreviewUrl: buildVideoPath(FOLDERS.talkingHead, '5.mp4', 'videos/talking-head-motion/05.mp4'),
    mp4Url: buildVideoPath(FOLDERS.talkingHead, '5.mp4', 'videos/talking-head-motion/05.mp4'),
    description: '',
    deliverables: [],
    audioDisabled: true,
    isPlaceholder: false,
  },
  {
    id: 'talking-head-6',
    indexNumber: '06',
    title: '06',
    category: 'talking head + motion graphics',
    aspectRatio: '9:16',
    duration: '00:52',
    formatNote: '',
    thumbnail: '/assets/about-studio.png',
    videoPreviewUrl: buildVideoPath(FOLDERS.talkingHead, '6.mp4', 'videos/talking-head-motion/06.mp4'),
    mp4Url: buildVideoPath(FOLDERS.talkingHead, '6.mp4', 'videos/talking-head-motion/06.mp4'),
    description: '',
    deliverables: [],
    audioDisabled: true,
    isPlaceholder: false,
  },
  {
    id: 'talking-head-7',
    indexNumber: '07',
    title: '07',
    category: 'talking head + motion graphics',
    aspectRatio: '9:16',
    duration: '00:37',
    formatNote: '',
    thumbnail: '/assets/work-talkinghead.png',
    videoPreviewUrl: buildVideoPath(FOLDERS.talkingHead, '7.mp4', 'videos/talking-head-motion/07.mp4'),
    mp4Url: buildVideoPath(FOLDERS.talkingHead, '7.mp4', 'videos/talking-head-motion/07.mp4'),
    description: '',
    deliverables: [],
    audioDisabled: true,
    isPlaceholder: false,
  },

  // =========================================================================
  // CATEGORY 3 — MOTION GRAPHICS + VOICEOVERS (5 slots: 01–05 — all 9:16)
  // Placed immediately below Talking Head + Motion Graphics
  // =========================================================================
  {
    id: 'motion-vo-01',
    indexNumber: '01',
    title: '01',
    category: 'pure motion graphics & voice overs',
    aspectRatio: '9:16',
    duration: '00:20',
    formatNote: '',
    thumbnail: '/assets/work-motion.png',
    videoPreviewUrl: buildVideoPath(FOLDERS.motionVoiceover, '01.mp4', 'videos/motion-graphics-voiceovers/01.mp4'),
    mp4Url: buildVideoPath(FOLDERS.motionVoiceover, '01.mp4', 'videos/motion-graphics-voiceovers/01.mp4'),
    description: '',
    deliverables: [],
    defaultMutedToggle: true,
    isPlaceholder: false,
  },
  {
    id: 'motion-vo-02',
    indexNumber: '02',
    title: '02',
    category: 'pure motion graphics & voice overs',
    aspectRatio: '9:16',
    duration: '00:19',
    formatNote: '',
    thumbnail: '/assets/work-vsl.png',
    videoPreviewUrl: buildVideoPath(FOLDERS.motionVoiceover, '02.mp4', 'videos/motion-graphics-voiceovers/02.mp4'),
    mp4Url: buildVideoPath(FOLDERS.motionVoiceover, '02.mp4', 'videos/motion-graphics-voiceovers/02.mp4'),
    description: '',
    deliverables: [],
    defaultMutedToggle: true,
    isPlaceholder: false,
  },
  {
    id: 'motion-vo-03',
    indexNumber: '03',
    title: '03',
    category: 'pure motion graphics & voice overs',
    aspectRatio: '9:16',
    duration: '01:20',
    formatNote: '',
    thumbnail: '/assets/work-motion.png',
    videoPreviewUrl: buildVideoPath(FOLDERS.motionVoiceover, '03.mp4', 'videos/motion-graphics-voiceovers/03.mp4'),
    mp4Url: buildVideoPath(FOLDERS.motionVoiceover, '03.mp4', 'videos/motion-graphics-voiceovers/03.mp4'),
    description: '',
    deliverables: [],
    defaultMutedToggle: true,
    isPlaceholder: false,
  },
  {
    id: 'motion-vo-04',
    indexNumber: '04',
    title: '04',
    category: 'pure motion graphics & voice overs',
    aspectRatio: '9:16',
    duration: '00:29',
    formatNote: '',
    thumbnail: '/assets/showreel-poster.png',
    videoPreviewUrl: buildVideoPath(FOLDERS.motionVoiceover, '04.mp4', 'videos/motion-graphics-voiceovers/04.mp4'),
    mp4Url: buildVideoPath(FOLDERS.motionVoiceover, '04.mp4', 'videos/motion-graphics-voiceovers/04.mp4'),
    description: '',
    deliverables: [],
    defaultMutedToggle: true,
    isPlaceholder: false,
  },
  {
    id: 'motion-vo-05',
    indexNumber: '05',
    title: '05',
    category: 'pure motion graphics & voice overs',
    aspectRatio: '9:16',
    duration: '00:58',
    formatNote: '',
    thumbnail: '/assets/work-motion.png',
    videoPreviewUrl: buildVideoPath(FOLDERS.motionVoiceover, '05.mp4', 'videos/motion-graphics-voiceovers/05.mp4'),
    mp4Url: buildVideoPath(FOLDERS.motionVoiceover, '05.mp4', 'videos/motion-graphics-voiceovers/05.mp4'),
    description: '',
    deliverables: [],
    defaultMutedToggle: true,
    isPlaceholder: false,
  },

  // =========================================================================
  // CATEGORY 4 — MONTAGES & LYRICAL EDITS (4 slots: 01–04)
  // Verified source dimensions:
  //   01.mp4 -> 3840x2160 (16:9)
  //   02.mp4 -> 2880x2160 (4:3)
  //   03.mp4 -> 4096x3072 (4:3)
  //   04.mp4 -> 3840x2160 (16:9)
  // =========================================================================
  {
    id: 'montage-01',
    indexNumber: '01',
    title: 'Video 01 — Lyrical Edit',
    category: 'lyrical edits & montages',
    aspectRatio: '16:9',
    duration: '00:16',
    formatNote: '',
    thumbnail: '/assets/work-lyrical.png',
    videoPreviewUrl: buildVideoPath(FOLDERS.montages, '01.mp4', 'videos/lyrical-edits-montages/01.mp4'),
    mp4Url: buildVideoPath(FOLDERS.montages, '01.mp4', 'videos/lyrical-edits-montages/01.mp4'),
    description: '',
    deliverables: [],
    defaultMutedToggle: true,
    isPlaceholder: false,
  },
  {
    id: 'montage-02',
    indexNumber: '02',
    title: 'Video 02 — Lyrical Edit',
    category: 'lyrical edits & montages',
    aspectRatio: '4:3',
    duration: '00:14',
    formatNote: '',
    thumbnail: '/assets/montage-02-thumb.jpg',
    videoPreviewUrl: buildVideoPath(FOLDERS.montages, '02.mp4', 'videos/lyrical-edits-montages/02.mp4'),
    mp4Url: buildVideoPath(FOLDERS.montages, '02.mp4', 'videos/lyrical-edits-montages/02.mp4'),
    description: '',
    deliverables: [],
    defaultMutedToggle: true,
    preferPosterAtRest: true,
    isPlaceholder: false,
  },
  {
    id: 'montage-03',
    indexNumber: '03',
    title: 'Video 03 — Montage',
    category: 'lyrical edits & montages',
    aspectRatio: '4:3',
    duration: '00:13',
    formatNote: '',
    thumbnail: '/assets/showreel-poster.png',
    videoPreviewUrl: buildVideoPath(FOLDERS.montages, '03.mp4', 'videos/lyrical-edits-montages/03.mp4'),
    mp4Url: buildVideoPath(FOLDERS.montages, '03.mp4', 'videos/lyrical-edits-montages/03.mp4'),
    description: '',
    deliverables: [],
    defaultMutedToggle: true,
    isPlaceholder: false,
  },
  {
    id: 'montage-04',
    indexNumber: '04',
    title: 'Video 04 — Montage',
    category: 'lyrical edits & montages',
    aspectRatio: '16:9',
    duration: '00:29',
    formatNote: '',
    thumbnail: '/assets/work-lyrical.png',
    videoPreviewUrl: buildVideoPath(FOLDERS.montages, '04.mp4', 'videos/lyrical-edits-montages/04.mp4'),
    mp4Url: buildVideoPath(FOLDERS.montages, '04.mp4', 'videos/lyrical-edits-montages/04.mp4'),
    description: '',
    deliverables: [],
    defaultMutedToggle: true,
    isPlaceholder: false,
  },
];
