export interface ProfileLink {
  icon: 'github' | 'youtube' | 'email';
  label: string;
  url: string;
}

/** Where to find me, shown under my picture on the About page. */
export const links: ProfileLink[] = [
  { icon: 'github', label: 'GitHub', url: 'https://github.com/deckyfx' },
  { icon: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/@deckyfx2188' },
  { icon: 'email', label: 'deckyfx@gmail.com', url: 'mailto:deckyfx@gmail.com' },
];
