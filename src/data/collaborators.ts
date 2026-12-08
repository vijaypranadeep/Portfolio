export interface CollaboratorProfile {
  id: string;
  displayName: string;
  handle: string;
  instagramUrl: string;
  image: string;
  isLogo?: boolean;
}

/**
 * Centralized editable list of past collaborations displayed between
 * Section 01 (The Visual Reel) and Section 02 (Selected Work).
 */
export const collaboratorProfiles: CollaboratorProfile[] = [
  {
    id: 'thebatmantelugu',
    displayName: 'The Batman Telugu',
    handle: '@thebatmantelugu',
    instagramUrl: 'https://www.instagram.com/thebatmantelugu/',
    image: '/images/collaborators/thebatmantelugu.webp',
    isLogo: true,
  },
  {
    id: 'raviunukuruexp',
    displayName: 'Ravi Teja',
    handle: '@raviunukuruexp',
    instagramUrl: 'https://www.instagram.com/raviunukuruexp/',
    image: '/images/collaborators/raviunukuruexp.webp',
  },
  {
    id: 'gabechiaa',
    displayName: 'Gabe Chia',
    handle: '@gabechiaa',
    instagramUrl: 'https://www.instagram.com/gabechiaa/',
    image: '/images/collaborators/gabechiaa.webp',
  },
  {
    id: 'lenneyleong',
    displayName: 'Lenney Leong',
    handle: '@lenneyleong',
    instagramUrl: 'https://www.instagram.com/lenneyleong/',
    image: '/images/collaborators/lenneyleong.webp',
  },
  {
    id: 'xenon-tan',
    displayName: 'Xenon Tan',
    handle: '@xenon.tan',
    instagramUrl: 'https://www.instagram.com/xenon.tan/',
    image: '/images/collaborators/xenon-tan.webp',
  },
  {
    id: 'dtclabs-asia',
    displayName: 'DTC Labs',
    handle: '@dtclabs.asia',
    instagramUrl: 'https://www.instagram.com/dtclabs.asia/',
    image: '/images/collaborators/dtclabs-asia.webp',
    isLogo: true,
  },
  {
    id: 'thryve-studioss',
    displayName: 'Thryve Studios',
    handle: '@thryve.studioss',
    instagramUrl: 'https://www.instagram.com/thryve.studioss/',
    image: '/images/collaborators/thryve-studioss.webp',
    isLogo: true,
  },
  {
    id: 'vetcha-roopesh',
    displayName: 'Roopesh',
    handle: '@vetcha.roopesh',
    instagramUrl: 'https://www.instagram.com/vetcha.roopesh/',
    image: '/images/collaborators/vetcha-roopesh.webp',
  },
  {
    id: 'yusan-lin',
    displayName: 'Yusan Lin',
    handle: '@yusan.lin',
    instagramUrl: 'https://www.instagram.com/yusan.lin/',
    image: '/images/collaborators/yusan-lin.webp',
  },
  {
    id: 'mirrormirror-ai',
    displayName: 'Mirror Mirror AI',
    handle: '@mirrormirror.ai',
    instagramUrl: 'https://www.instagram.com/mirrormirror.ai/',
    image: '/images/collaborators/mirrormirror-ai.webp',
    isLogo: true,
  },
  {
    id: 'madebyorstudios',
    displayName: 'MadebyOR Studios',
    handle: '@madebyorstudios',
    instagramUrl: 'https://www.instagram.com/madebyorstudios/',
    image: '/images/collaborators/madebyorstudios.webp',
    isLogo: true,
  },
];
