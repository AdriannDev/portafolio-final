import {
  siAstro, siClaude, siCloudflare, siCss, siGit, siGithubactions, siGsap, siJavascript, siMarkdown, siMdx, siNestjs, siNodedotjs,
  siNextdotjs, siPhp, siPostgresql, siReact, siSanity, siSpringboot, siTailwindcss, siThreedotjs, siTypescript,
  siVercel, siVite, siWhatsapp, siWordpress, siZod,
} from 'simple-icons';

export interface TechIcon {
  path: string;
  /** Brand colour toned down to a printed ink that stays legible on the paper. */
  ink: string;
  /** Own line drawings are stroked; brand silhouettes are filled. */
  line?: boolean;
  /** Drawing area, when it is not the usual 24 × 24. */
  viewBox?: string;
  /** Second colour of a two-tone mark. */
  accent?: { path: string; ink: string };
}

const line = (path: string, ink = 'var(--coral-ink)'): TechIcon => ({ path, ink, line: true });

const api = line('M3 8h15m-4-4 4 4-4 4M21 16H6m4-4-4 4 4 4');
const table = line('M3 4h18v16H3V4Zm0 5h18M3 14.5h18M10 9v11');
/** Coffee cup by Devicon (also the WooCommerce mark below) and OpenAI mark by Bootstrap Icons, both under the MIT licence. */
const javaCup: TechIcon = {
  viewBox: '0 0 128 128',
  path: 'M47.617 98.12c-19.192 5.362 11.677 16.439 36.115 5.969c-4.003-1.556-6.874-3.351-6.874-3.351c-10.897 2.06-15.952 2.222-25.844 1.092c-8.164-.935-3.397-3.71-3.397-3.71M80.81 87.66c-14.444 2.779-22.787 2.69-33.354 1.6c-8.171-.845-2.822-4.805-2.822-4.805c-21.137 7.016 11.767 14.977 41.309 6.336c-3.14-1.106-5.133-3.131-5.133-3.131M102.12 108.23s3.529 2.91-3.888 5.159c-14.102 4.272-58.706 5.56-71.095.171c-4.45-1.938 3.899-4.625 6.526-5.192c2.739-.593 4.303-.485 4.303-.485c-4.952-3.487-32.013 6.85-13.742 9.815c49.821 8.076 90.817-3.637 77.896-9.468M85 77.896c2.395-1.634 5.703-3.053 5.703-3.053s-9.424 1.685-18.813 2.474c-11.494.964-23.823 1.154-30.012.326c-14.652-1.959 8.033-7.348 8.033-7.348s-8.812-.596-19.644 4.644C17.455 81.134 61.958 83.958 85 77.896M90.61 93.04c-.108.29-.468.616-.468.616c31.273-8.221 19.775-28.979 4.822-23.725c-1.312.464-2 1.543-2 1.543s.829-.334 2.678-.72c7.559-1.575 18.389 10.119-5.032 22.286M91.45 121.82c-19.187 3.612-42.854 3.191-56.887.874c0 0 2.874 2.38 17.646 3.331c22.476 1.437 57-.8 57.816-11.436c.001 0-1.57 4.032-18.575 7.231',
  ink: '#3f6d87',
  accent: { path: 'M92.12 27.09c.001 0-42.731 10.669-22.323 34.187c6.024 6.935-1.58 13.17-1.58 13.17s15.289-7.891 8.269-17.777c-6.559-9.215-11.587-13.793 15.634-29.58M64.181 70.069c-4.614-10.429-20.26-19.553.007-35.559C89.459 14.563 76.492 1.587 76.492 1.587c5.23 20.608-18.451 26.833-26.999 39.667c-5.821 8.745 2.857 18.142 14.688 28.815', ink: '#c2541b' },
};
const openAi: TechIcon = {
  viewBox: '0 0 16 16',
  path: 'M14.949 6.547a3.94 3.94 0 0 0-.348-3.273 4.11 4.11 0 0 0-4.4-1.934A4.1 4.1 0 0 0 8.423.2 4.15 4.15 0 0 0 6.305.086a4.1 4.1 0 0 0-1.891.948 4.04 4.04 0 0 0-1.158 1.753 4.1 4.1 0 0 0-1.563.679A4 4 0 0 0 .554 4.72a3.99 3.99 0 0 0 .502 4.731 3.94 3.94 0 0 0 .346 3.274 4.11 4.11 0 0 0 4.402 1.933c.382.425.852.764 1.377.995.526.231 1.095.35 1.67.346 1.78.002 3.358-1.132 3.901-2.804a4.1 4.1 0 0 0 1.563-.68 4 4 0 0 0 1.14-1.253 3.99 3.99 0 0 0-.506-4.716m-6.097 8.406a3.05 3.05 0 0 1-1.945-.694l.096-.054 3.23-1.838a.53.53 0 0 0 .265-.455v-4.49l1.366.778q.02.011.025.035v3.722c-.003 1.653-1.361 2.992-3.037 2.996m-6.53-2.75a2.95 2.95 0 0 1-.36-2.01l.095.057L5.29 12.09a.53.53 0 0 0 .527 0l3.949-2.246v1.555a.05.05 0 0 1-.022.041L6.473 13.3c-1.454.826-3.311.335-4.15-1.098m-.85-6.94A3.02 3.02 0 0 1 3.07 3.949v3.785a.51.51 0 0 0 .262.451l3.93 2.237-1.366.779a.05.05 0 0 1-.048 0L2.585 9.342a2.98 2.98 0 0 1-1.113-4.094zm11.216 2.571L8.747 5.576l1.362-.776a.05.05 0 0 1 .048 0l3.265 1.86a3 3 0 0 1 1.173 1.207 2.96 2.96 0 0 1-.27 3.2 3.05 3.05 0 0 1-1.36.997V8.279a.52.52 0 0 0-.276-.445m1.36-2.015-.097-.057-3.226-1.855a.53.53 0 0 0-.53 0L6.249 6.153V4.598a.04.04 0 0 1 .019-.04L9.533 2.7a3.07 3.07 0 0 1 3.257.139c.474.325.843.778 1.066 1.303.223.526.289 1.103.191 1.664zM5.503 8.575 4.139 7.8a.05.05 0 0 1-.026-.037V4.049c0-.57.166-1.127.476-1.607s.752-.864 1.275-1.105a3.08 3.08 0 0 1 3.234.41l-.096.054-3.23 1.838a.53.53 0 0 0-.265.455zm.742-1.577 1.758-1 1.762 1v2l-1.755 1-1.762-1z',
  ink: '#211f1c',
};

/** Names are matched exactly; a technology without an icon is shown as plain text. */
export const techIcons: Record<string, TechIcon> = {
  Astro: { path: siAstro.path, ink: '#8b3a86' },
  'Next.js': { path: siNextdotjs.path, ink: '#211f1c' },
  NestJS: { path: siNestjs.path, ink: '#b4233f' },
  TypeScript: { path: siTypescript.path, ink: '#2f6299' },
  JavaScript: { path: siJavascript.path, ink: '#8f6f0b' },
  'Tailwind CSS': { path: siTailwindcss.path, ink: '#1a7487' },
  CSS: { path: siCss.path, ink: '#5f3b8c' },
  Java: javaCup,
  'Spring Boot': { path: siSpringboot.path, ink: '#47772c' },
  PHP: { path: siPhp.path, ink: '#565a91' },
  PostgreSQL: { path: siPostgresql.path, ink: '#31648c' },
  WordPress: { path: siWordpress.path, ink: '#1f6382' },
  WooCommerce: { viewBox: '0 0 128 128', path: 'M108.6 46.9c-2.3-.2-6.7 1-8.7 10.8c0 5.9 1.4 9.5 3.6 10.8c4.1 1.2 8.9-4.3 8.9-10.2c.2-4.1.4-9.2-3.8-11.4M116.3 25.8H11.7C5.2 25.8 0 31 0 37.4v40c0 6.4 5.2 11.7 11.7 11.7h104.7c6.4 0 11.7-5.2 11.7-11.7v-40c-.1-6.4-5.3-11.6-11.8-11.6M44 80s-6.9-9.1-8.5-16c-1.6-6.8-2-3.7-2-3.7S28 72.7 22.3 80.6s-8.5-3.9-8.5-3.9c-2-2.4-7.7-37.3-7.7-37.3c3.2-8.9 8.7-1.6 8.7-1.6l5.5 28.4s8.5-17.4 11.4-21.9c2.8-4.5 7.7-3.2 8.1 1.4c.4 4.7 5.1 17.4 5.1 17.4c.4-13.4 5.9-26.2 6.7-28.2s9.7-4.5 8.1 4.1C55.8 48.5 52 68.6 53 79.6c-2.7 8.3-9 .4-9 .4m35.9-4.5c-2.6 1.2-12.3 7.9-19.2-7.1C56.4 53.3 66 42.2 66 42.2s12.5-10.7 21 3.5c6.9 15.6-4.5 28.6-7.1 29.8m31.8 0c-2.6 1.2-12.3 7.9-19.2-7.1c-4.3-15.1 5.3-26.2 5.3-26.2s12.6-10.8 21.1 3.4c6.9 15.7-4.6 28.7-7.2 29.9M76.7 46.9c-2.3-.2-6.7 1-8.7 10.8c0 5.9 1.4 9.5 3.6 10.8c4.1 1.2 8.9-4.3 8.9-10.2c.3-4.1.5-9.2-3.8-11.4M61.3 89.1l22.3 13.1l-4.7-13.1l-12.8-3.6z', ink: '#77476f' },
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
  'OpenAI Codex': openAi,
  'Orquestación de agentes': line('M9.5 3h5v5h-5V3ZM3 16h5v5H3v-5Zm6.5 0h5v5h-5v-5Zm6.5 0h5v5h-5v-5ZM12 8v8M5.5 16v-4h13v4'),
  'Manejo de agentes': line('M5 8h14v11H5V8Zm7 0V4m0 0h.01M9.5 12.500v1.500m5-1.500v1.500M2.5 12v3m19-3v3M10 19v2m4-2v2'),
  'Inglés intermedio': line('M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM3 12h18M12 3c-5 5-5 13 0 18M12 3c5 5 5 13 0 18'),
  SQL: table,
  'APIs REST': api,
  'Consumo de APIs': line('M7 16a4.5 4.5 0 0 1 .5-9A5.5 5.5 0 0 1 18 8.500a4 4 0 0 1-.5 7.500M12 11v9m-3.5-3.500L12 20l3.5-3.5'),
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
