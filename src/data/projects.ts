import type { ImageMetadata } from 'astro';
import anpanDashboard from '../assets/projects/anpan-os/dashboard.webp';
import anpanFiles from '../assets/projects/anpan-os/files.webp';
import anpanMusic from '../assets/projects/anpan-os/music.webp';
import atuinHistory from '../assets/projects/atuin-webui/history.webp';
import atuinPurge from '../assets/projects/atuin-webui/custom-purge.webp';
import atuinOverview from '../assets/projects/atuin-webui/overview.webp';
import edgeCompare from '../assets/projects/edge-search/compare.webp';
import edgeImages from '../assets/projects/edge-search/images.webp';
import hoardDownloads from '../assets/projects/hoard/downloads.webp';
import hoardVideo from '../assets/projects/hoard/add-video.webp';
import hoardPeers from '../assets/projects/hoard/peers.webp';
import mangaOptions from '../assets/projects/manga-reader/options.webp';
import mangaRegion from '../assets/projects/manga-reader/region.webp';
import mangaStudio from '../assets/projects/manga-reader/studio.webp';
import mangaTranslated from '../assets/projects/manga-reader/translated.webp';

export interface Shot {
  src: ImageMetadata;
  alt: string;
}

export interface FeaturedProject {
  slug: string;
  name: string;
  /** One line, used on cards. */
  pitch: string;
  description: string;
  highlights: string[];
  /** Repository URL; left out while the repository is private. */
  repo?: string;
  /** What a visitor should know before trying it. */
  note?: string;
  /** Somewhere to get it other than the repository. */
  link?: { label: string; url: string };
  stack: string;
  /** OKLCH hue behind the project's screenshots. */
  hue: number;
  /** Two to four; the first lies on top of the stack. */
  shots: Shot[];
}

export interface Repository {
  name: string;
  description: string;
  language: string;
}

export const featured: FeaturedProject[] = [
  {
    slug: 'anpan-os',
    name: 'Anpan OS',
    pitch: 'A home server dashboard: apps, files and backups in one place.',
    description:
      'A lighter take on CasaOS. It installs and updates Docker Compose apps, manages the files on the machine and backs everything up, from a single program with a web page.',
    highlights: [
      'Installs apps from any CasaOS-compatible store, or from your own compose file',
      'A file manager with batch rename, bookmarks and Samba shares',
      'Backs up the settings and each app’s data, and restores them one by one',
    ],
    repo: 'https://github.com/deckyfx/anpan-os',
    stack: 'Bun, Elysia, React',
    hue: 75,
    shots: [
      { src: anpanDashboard, alt: 'The Anpan OS dashboard with its app tiles' },
      { src: anpanFiles, alt: 'The Anpan OS file manager, grouped by date' },
      { src: anpanMusic, alt: 'The Anpan OS music player, open over the dashboard' },
    ],
  },
  {
    slug: 'manga-reader',
    name: 'Manga Reader',
    pitch: 'Read Japanese manga in English, in your browser or on your own server.',
    description:
      'A Chrome extension that reads and translates speech bubbles on any page. Add the self-hosted server and it translates whole pages: it finds the text, cleans it off the art and letters the English in.',
    highlights: [
      'Drag over a bubble to read it, translate it and look up its words',
      'A Studio for fixing lines by hand, and a reader for the finished chapters',
      'Translates with a built-in model, DeepL, Sugoi or a local language model',
    ],
    repo: 'https://github.com/deckyfx/manga-reader',
    link: {
      label: 'Chrome Web Store',
      url: 'https://chromewebstore.google.com/detail/manga-reader/blilehjonlkjbcohmnhngnbmplbpcbif',
    },
    stack: 'Bun, Elysia, React, ONNX',
    hue: 350,
    shots: [
      { src: mangaTranslated, alt: 'A manga page with its speech bubbles relettered in English' },
      { src: mangaStudio, alt: 'The Studio, with a page’s text regions beside their translations' },
      { src: mangaRegion, alt: 'One speech bubble with its Japanese text and a translation' },
      { src: mangaOptions, alt: 'The extension’s options page' },
    ],
  },
  {
    slug: 'atuin-webui',
    name: 'Atuin Web UI',
    pitch: 'A web dashboard for your Atuin shell history and its sync server.',
    description:
      'Shows what your shell history is made of, and lets you search it and clean it up from the browser. Every delete goes through Atuin itself, is previewed first and is written to an audit log.',
    highlights: [
      'Every number on the overview opens the commands behind it',
      'Purges duplicates, failed commands and what AI agents left behind',
      'Finds passwords and tokens that ended up in your history',
    ],
    repo: 'https://github.com/deckyfx/atuin-webui',
    stack: 'Bun, Elysia, React, SQLite',
    hue: 160,
    shots: [
      { src: atuinOverview, alt: 'The Atuin Web UI overview: totals and daily activity' },
      { src: atuinHistory, alt: 'Shell history filtered to commands that start with git' },
      { src: atuinPurge, alt: 'A purge of failed commands, previewed before it runs' },
    ],
  },
  {
    slug: 'hoard',
    name: 'Hoard',
    pitch: 'A download manager that lives on your server, not your laptop.',
    description:
      'Send it a link from the dashboard or straight from Chrome, close the laptop, and the server finishes the job. It handles plain files, videos, streams and torrents in one list.',
    highlights: [
      'Up to 16 connections for one file, with pause, resume and a queue',
      'Pick the quality and subtitles of a video before it downloads',
      'A Chrome extension that can take over the browser’s own downloads',
    ],
    repo: 'https://github.com/hoard-server/hoard',
    note: 'The source is public; the first release is still to come.',
    stack: 'Bun, Elysia, Effect, aria2, yt-dlp',
    hue: 135,
    shots: [
      { src: hoardDownloads, alt: 'Hoard’s list of running, queued and finished downloads' },
      { src: hoardVideo, alt: 'Choosing the quality of a video before downloading it' },
      { src: hoardPeers, alt: 'The peers a torrent is coming from, drawn as a ring' },
    ],
  },
  {
    slug: 'edge-search',
    name: 'Edge Search',
    pitch: 'One private search box over six search engines.',
    description:
      'A small search page on Cloudflare Workers that asks official search APIs with the country and language set, so results don’t change with where I am. When one engine’s free allowance runs out, it moves to the next.',
    highlights: [
      'Google, Brave, Exa, Tavily, Firecrawl and TinyFish behind one box',
      'Compare mode asks several engines the same thing, one tab each',
      'A usage page shows what each engine has left',
    ],
    stack: 'TypeScript, Cloudflare Workers',
    hue: 255,
    shots: [
      { src: edgeCompare, alt: 'The same query answered by four search engines, one per tab' },
      { src: edgeImages, alt: 'A page of image results' },
    ],
  },
];

export const repositories: Repository[] = [
  {
    name: 'raven-tsx',
    description: 'Native desktop interfaces in TSX, for Bun',
    language: 'TypeScript',
  },
  {
    name: 'dioxus-react-integration',
    description: 'Write a Dioxus app’s interface in React',
    language: 'Rust',
  },
  {
    name: 'dioxus-ipc-bridge',
    description: 'An HTTP-like bridge between the two sides of a Dioxus app',
    language: 'Rust',
  },
  {
    name: 'ragnarok-online',
    description: 'A private Ragnarok Online server in Docker',
    language: 'Shell',
  },
  {
    name: 'agenthub',
    description: 'A dashboard for a fleet of AI agents',
    language: 'TypeScript',
  },
  {
    name: 'rmmv-animation-workspace',
    description: 'A player and studio for RPG Maker MV animations',
    language: 'TypeScript',
  },
  {
    name: 'insomnia-client',
    description: 'Runs Insomnia request files from the command line',
    language: 'TypeScript',
  },
  {
    name: 'postgres-supercharged',
    description: 'Trying out the claim that Postgres can replace your stack',
    language: 'TypeScript',
  },
];
