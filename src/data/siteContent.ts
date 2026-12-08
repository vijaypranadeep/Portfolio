export interface ServiceItem {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  previewImage: string;
  previewTag: string;
}

export const servicesData: ServiceItem[] = [
  {
    number: '01',
    title: 'Video Editing',
    subtitle: 'Narrative structure, rhythm, and editorial restraint.',
    description:
      'Every frame earns its place on the timeline. From long-form brand documentaries to tight commercial cuts, editing is treated as invisible architecture—shaping emotion, momentum, and authority.',
    deliverables: [
      'Full narrative assembly & pacing',
      'B-roll curation & visual rhythm',
      'Audio mixing & sound design',
      'Color balance & film-inspired finishing',
    ],
    previewImage: '/assets/hero-cinema.png',
    previewTag: 'EDITORIAL CUTTING',
  },
  {
    number: '02',
    title: 'VSL & Sales Video Editing',
    subtitle: 'High-retention visual persuasion built for clarity.',
    description:
      'Sales and launch videos fail when they look like templates. Each VSL is crafted with deliberate hook mechanics, visual proof moments, and clean motion graphics that hold attention and elevate perceived value.',
    deliverables: [
      'First-10-second hook structuring',
      'Screen & product motion callouts',
      'Retention-focused pacing curves',
      'Multi-ratio ad & launch variations',
    ],
    previewImage: '/assets/work-vsl.png',
    previewTag: 'LAUNCH & CONVERSION',
  },
  {
    number: '03',
    title: 'Motion Graphics',
    subtitle: 'Custom kinetic typography, UI animation, and visual systems.',
    description:
      'Motion design built from scratch in After Effects—never dragged from overused preset packs. Designed to translate complex ideas into crisp, tactile movement that feels unmistakably native to your brand.',
    deliverables: [
      'Kinetic typography & title sequences',
      'Product & interface walkthrough motion',
      'Data & concept visualization',
      'Custom brand motion toolkits',
    ],
    previewImage: '/assets/work-motion.png',
    previewTag: 'AFTER EFFECTS SYSTEMS',
  },
  {
    number: '04',
    title: 'Talking Head Editing',
    subtitle: 'Sharp, human-centered pacing that amplifies presence.',
    description:
      'Transforming raw camera footage into commanding editorial presence. Tightened breath and cadence, visual emphasis at the exact beat of an argument, and cohesive motion overlays that never feel noisy.',
    deliverables: [
      'Intuitive cadence & dead-air refinement',
      'Contextual motion graphics & callouts',
      'Documentary-grade B-roll integration',
      'Clean, legible typographic accents',
    ],
    previewImage: '/assets/work-talkinghead.png',
    previewTag: 'CREATOR & FOUNDER',
  },
  {
    number: '05',
    title: 'Creative Storytelling & Visual Direction',
    subtitle: 'From raw idea to cohesive visual language.',
    description:
      'Before a single cut happens, we define what the piece needs to make someone feel. Collaborative visual direction covering pacing treatment, typographic tone, sonic atmosphere, and final aesthetic cohesion.',
    deliverables: [
      'Visual treatment & reference direction',
      'Script-to-screen pacing maps',
      'Typography & color mood alignment',
      'End-to-end post-production direction',
    ],
    previewImage: '/assets/work-lyrical.png',
    previewTag: 'VISUAL DIRECTION',
  },
];

export type ProcessIconId =
  | 'intake'
  | 'edit'
  | 'audio-clean'
  | 'storyboard'
  | 'motion'
  | 'sound-design'
  | 'draft'
  | 'revisions'
  | 'delivery';

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: ProcessIconId;
}

export const processSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Footage Intake & Review',
    description:
      'Receive the client’s raw footage or assembled rough cut, review the available assets, and assess the project’s requirements.',
    icon: 'intake',
  },
  {
    number: '02',
    title: 'Initial Edit & Colour Grading',
    description:
      'Assemble the footage in Adobe Premiere Pro, refine the initial cut, and apply colour correction and grading wherever required.',
    icon: 'edit',
  },
  {
    number: '03',
    title: 'Audio Enhancement',
    description:
      'Clean the original audio, reduce unwanted noise, and improve voice clarity for a polished listening experience.',
    icon: 'audio-clean',
  },
  {
    number: '04',
    title: 'Transcription & Storyboarding',
    description:
      'Transcribe the footage, identify key moments, explore visual references, and prepare a storyboard for the required animations and visual elements.',
    icon: 'storyboard',
  },
  {
    number: '05',
    title: 'Motion Design & Animation',
    description:
      'Move into Adobe After Effects to design and animate the required motion graphics, typography, and visual elements.',
    icon: 'motion',
  },
  {
    number: '06',
    title: 'Sound Design & Final Assembly',
    description:
      'Bring the rendered animations back into Adobe Premiere Pro, assemble the final edit, and complete the sound design using music and sound effects.',
    icon: 'sound-design',
  },
  {
    number: '07',
    title: 'First Draft',
    description:
      'Export and share the first draft with the client for review and feedback.',
    icon: 'draft',
  },
  {
    number: '08',
    title: 'Revisions',
    description:
      'Implement the client’s feedback, refine the edit, and make the requested adjustments before final approval.',
    icon: 'revisions',
  },
  {
    number: '09',
    title: 'Final Delivery',
    description:
      'Export and deliver the approved final video, ready for publishing or distribution.',
    icon: 'delivery',
  },
];

export interface SoftwareTool {
  id: 'premiere' | 'after-effects' | 'photoshop' | 'fl-studio' | 'blender';
  name: string;
}

export const softwarePipeline: SoftwareTool[] = [
  { id: 'premiere', name: 'Adobe Premiere Pro' },
  { id: 'after-effects', name: 'Adobe After Effects' },
  { id: 'photoshop', name: 'Adobe Photoshop' },
  { id: 'fl-studio', name: 'FL Studio' },
  { id: 'blender', name: 'Blender' },
];

export const projectTypeOptions = [
  'VSL / Launch Video',
  'Talking Head + Motion Graphics',
  'Pure Motion Graphics & Voice Over',
  'Lyrical Edit / Visual Montage',
  'Ongoing Creative Retainer',
  'Creative Direction & Post-Production',
];

export const budgetOptions = [
  'Exploring Scope / Need Guidance',
  '$1,000 – $2,500',
  '$2,500 – $5,000',
  '$5,000 – $10,000',
  '$10,000+',
];
