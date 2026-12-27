import {
  siAstro, siClaude, siCloudflare, siCss, siGit, siGithubactions, siGsap, siJavascript, siMarkdown, siMdx, siNestjs, siNodedotjs,
  siNextdotjs, siOpenjdk, siPhp, siPostgresql, siReact, siSanity, siSpringboot, siTailwindcss, siThreedotjs, siTypescript,
  siVercel, siVite, siWhatsapp, siWordpress, siZod,
} from 'simple-icons';

export interface TechIcon {
  path: string;
  /** Brand colour toned down to a printed ink that stays legible on the paper. */
  ink: string;
  /** Own line drawings are stroked; brand silhouettes are filled. */
  line?: boolean;
}

const line = (path: string, ink = 'var(--coral-ink)'): TechIcon => ({ path, ink, line: true });

const api = line('M3 8h15m-4-4 4 4-4 4M21 16H6m4-4-4 4 4 4');
const table = line('M3 4h18v16H3V4Zm0 5h18M3 14.5h18M10 9v11');
const terminal = line('M3 4h18v16H3V4Zm4 5 3 3-3 3m6 0h4');

/** Names are matched exactly; a technology without an icon is shown as plain text. */
export const techIcons: Record<string, TechIcon> = {
  Astro: { path: siAstro.path, ink: '#8b3a86' },
  'Next.js': { path: siNextdotjs.path, ink: '#211f1c' },
  NestJS: { path: siNestjs.path, ink: '#b4233f' },
  TypeScript: { path: siTypescript.path, ink: '#2f6299' },
  JavaScript: { path: siJavascript.path, ink: '#8f6f0b' },
  'Tailwind CSS': { path: siTailwindcss.path, ink: '#1a7487' },
  CSS: { path: siCss.path, ink: '#5f3b8c' },
  Java: { path: siOpenjdk.path, ink: '#a5492b' },
  'Spring Boot': { path: siSpringboot.path, ink: '#47772c' },
  PHP: { path: siPhp.path, ink: '#565a91' },
  PostgreSQL: { path: siPostgresql.path, ink: '#31648c' },
  WordPress: { path: siWordpress.path, ink: '#1f6382' },
  WooCommerce: line('M6 8h12l1 12H5L6 8Zm3 3V6a3 3 0 0 1 6 0v5', '#77476f'),
  MDX: { path: siMdx.path, ink: '#211f1c' },
  Markdown: { path: siMarkdown.path, ink: '#211f1c' },
  'Three.js': { path: siThreedotjs.path, ink: '#211f1c' },
  GSAP: { path: siGsap.path, ink: '#3f7a1f' },
  Vite: { path: siVite.path, ink: '#6a45c2' },
  Sanity: { path: siSanity.path, ink: '#b8341f' },
  React: { path: siReact.path, ink: '#1a7487' },
  Vercel: { path: siVercel.path, ink: '#211f1c' },
  'Node.js': { path: siNodedotjs.path, ink: '#47772c' },
  'Enlace wa.me': { path: siWhatsapp.path, ink: '#1f7a45' },
  Zod: { path: siZod.path, ink: '#2c5aa8' },
  Turnstile: { path: siCloudflare.path, ink: '#b0601a' },
  'Claude Code': { path: siClaude.path, ink: '#b9573a' },
  Git: { path: siGit.path, ink: '#b03a24' },
  'GitHub Actions': { path: siGithubactions.path, ink: '#2b67ab' },
  'OpenAI Codex': terminal,
  SQL: table,
  'APIs REST': api,
  'Consumo de APIs': api,
  'Modelado de datos': line('M3 3h7v6H3V3Zm11 12h7v6h-7v-6ZM6.5 9v9H14'),
  POO: line('m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Zm0 9 8-4.5M12 12v9M12 12 4 7.5'),
  SEO: line('M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM15.5 15.5 21 21'),
  'Generación estática': line('M5 3h10l4 4v14H5V3Zm10 0v4h4M8.5 12h7M8.5 16h7'),
  'Renderizado en servidor': line('M4 4h16v6H4V4Zm0 10h16v6H4v-6ZM8 7h.01M8 17h.01M12 7h5M12 17h5'),
  'Cliente-servidor': line('M3 5h8v7H3V5Zm2 10h4M7 12v3M15 8h6v12h-6V8Zm2.5 3h1M17.5 14h1M11 8.500h4'),
  'Por capas': line('m12 3 9 4.5-9 4.5-9-4.500L12 3ZM3 12l9 4.5 9-4.500M3 16.5 12 21l9-4.5'),
  Modular: line('M4 4h7v7H4V4Zm9 0h7v7h-7V4ZM4 13h7v7H4v-7Zm9 0h7v7h-7v-7Z'),
  MVC: line('M9 3h6v5H9V3ZM3 16h6v5H3v-5Zm12 0h6v5h-6v-5ZM10 8l-4 8M14 8l4 8M9 18.500h6'),
  'Plugins y hooks': line('M9 3v5m6-5v5M6 8h12v4a6 6 0 0 1-12 0V8Zm6 10v3'),
};

/** Finds the icon for the first known technology named in a free text such as "Astro · Tailwind CSS". */
export function iconFor(text: string): TechIcon | undefined {
  if (techIcons[text]) return techIcons[text];
  return text.split(/\s*[·,]\s*/u).map(part => techIcons[part.trim()]).find(Boolean);
}
