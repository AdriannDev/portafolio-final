import type { ImageMetadata } from 'astro';
import profilePhoto from '../assets/foto-perfil-sin-fondo.png';
import andecPreview from '../assets/projects/andec.webp';
import evoxPreview from '../assets/projects/evox.webp';
import tensoPreview from '../assets/projects/tenso.webp';
import andecQuote from '../assets/projects/andec-cotizacion.webp';
import evoxProduct from '../assets/projects/evox-producto.webp';
import tensoGallery from '../assets/projects/tenso-galeria.webp';
import type { ProjectTemplate } from '../types/project-details';

export interface PortfolioImage {
  /** Import an image from src/assets; Astro will optimize it at build time. */
  src: ImageMetadata;
  alt: string;
}

export interface Project {
  id: string;
  title: string;
  kind: 'freelance' | 'personal';
  template?: ProjectTemplate;
  category: string;
  date?: string;
  summary: string;
  technologies: string[];
  /** What was done, starting with the action. Printed in the CV. */
  highlights?: string[];
  image?: PortfolioImage;
  /** Second capture: the printed photo dissolves into it, as decoration. */
  imageAfter?: ImageMetadata;
  siteUrl?: string;
  demoUrl?: string;
  /** Set only after the corresponding /proyectos/<slug>/ page exists. */
  detailsUrl?: string;
}

export interface ToolGroup {
  title: string;
  items: string[];
}

export interface ExperienceEntry {
  title: string;
  /** Company or client; omit it for independent work. */
  organization?: string;
  period: string;
  entries: string[];
}

// Replace the undefined values with your real information. No sample URL is live.
export const profile: {
  /** Full name, printed only in the CV. */
  fullName: string;
  role: string;
  /** Line above the front-page article. */
  profession: string;
  location: string;
  introduction: string;
  supportingText: string;
  email?: string;
  linkedinUrl?: string;
  githubUrl?: string;
  xUrl?: string;
  whatsappUrl?: string;
  cvUrl?: string;
  portrait?: PortfolioImage;
} = {
  fullName: 'Adrian Rodrigo Marchan Collazos',
  role: 'Desarrollador full stack',
  profession: 'Ingeniero de software',
  location: 'Lima, Perú',
  introduction:
    'Desarrollador full stack con sólidas bases en Astro, Next.js, NestJS y TypeScript. Experiencia práctica construyendo APIs REST y modelando bases de datos en PostgreSQL.',
  supportingText:
    'Trabajo cada capa del proyecto: la arquitectura, el modelado de datos y el diseño y consumo de APIs. Integro herramientas avanzadas de IA como Claude Code y OpenAI Codex en mi flujo de trabajo para acelerar el desarrollo, optimizar testing y garantizar código limpio y mantenible.',
  email: 'adrian.march23@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/adriansoftdev/',
  githubUrl: 'https://github.com/AdriannDev',
  xUrl: 'https://x.com/AdriDevSoft',
  whatsappUrl: 'https://wa.me/51937422519',
  // Generated from this file on every build: src/pages/cv-adrian-marchan.pdf.ts
  cvUrl: '/cv-adrian-marchan.pdf',
  portrait: { src: profilePhoto, alt: 'Retrato del autor del portafolio' },
};

export const publication = {
  title: 'Adrian Dev',
  edition: 'Edición digital · Portafolio personal',
  date: '27 diciembre del 2026',
  dateISO: '2026-12-27',
  volume: 'Vol. 2.0',
  projectsUrl: '/proyectos/',
};

// Stacks checked against the local project sources and their public websites.
export const projects: Project[] = [
  {
    id: 'andec-coberturas',
    template: 'static',
    detailsUrl: '/proyectos/andec-coberturas/',
    title: 'ANDEC Coberturas',
    kind: 'freelance',
    category: 'Freelance · Web corporativa',
    summary:
      'Web corporativa para una empresa de coberturas industriales. Presenta sus servicios, catálogo de productos y obras realizadas, con formulario de cotización y contacto por WhatsApp.',
    technologies: ['Astro', 'TypeScript', 'Tailwind CSS', 'MDX'],
    highlights: [
      'Diseñé y desarrollé la primera web del negocio, con servicios, catálogo de productos y obras realizadas.',
      'Organicé el contenido en colecciones MDX con esquemas tipados, que generan cada página al compilar.',
      'Programé el formulario de cotización con un endpoint propio en PHP que valida los datos y envía el correo.',
    ],
    image: { src: andecPreview, alt: 'Portada de ANDEC Coberturas, con sus servicios de coberturas industriales' },
    imageAfter: andecQuote,
    siteUrl: 'https://andeccoberturas.com/',
  },
  {
    id: 'evox',
    template: 'ecommerce',
    detailsUrl: '/proyectos/evox/',
    title: 'EVOX',
    kind: 'freelance',
    category: 'Freelance · Ecommerce',
    summary:
      'Ecommerce de mobiliario de oficina, sillas ergonómicas y equipos de proyección. Incluye catálogo por categorías, carrito y proceso de compra con funcionalidades personalizadas.',
    technologies: ['WordPress', 'WooCommerce', 'Bricks', 'PHP', 'JavaScript', 'CSS'],
    highlights: [
      'Rediseñé la tienda sobre WooCommerce para ordenar el catálogo y permitir la compra sin registro.',
      'Programé un plugin propio en PHP: carrito lateral, entrega por UBIGEO, pago QR y acceso con código.',
      'Creé Shop the Look, un plugin que enlaza puntos de una escena con los productos de la tienda.',
    ],
    image: { src: evoxPreview, alt: 'Portada del ecommerce EVOX, especializado en mobiliario de oficina' },
    imageAfter: evoxProduct,
    siteUrl: 'https://evox.com.pe/',
  },
  {
    id: 'tenso-lonas-peru',
    template: 'static',
    detailsUrl: '/proyectos/tenso-lonas-peru/',
    title: 'Tenso Lonas Perú',
    kind: 'freelance',
    category: 'Freelance · Web corporativa',
    summary:
      'Sitio corporativo para una empresa de toldos, carpas y coberturas de lona a medida. Reúne sus servicios y proyectos realizados, con solicitudes de cotización y contacto directo.',
    technologies: ['Astro', 'TypeScript', 'Tailwind CSS', 'PHP'],
    highlights: [
      'Desarrollé la web de servicios y proyectos del negocio, con una estructura orientada al SEO.',
      'Separé el contenido en Markdown tipado y centralicé metadatos y datos estructurados.',
      'Programé un formulario de cotización en PHP con verificación Turnstile y envío por SMTP.',
    ],
    image: { src: tensoPreview, alt: 'Portada de Tenso Lonas Perú con una cobertura instalada sobre un patio deportivo' },
    imageAfter: tensoGallery,
    siteUrl: 'https://tensolonasperu.com/',
  },
  {
    id: 'proyecto-04',
    title: 'Proyecto personal',
    kind: 'personal',
    category: 'Proyecto personal',
    summary:
      'Descripción pendiente. Aquí se presentarán el objetivo del proyecto, su desarrollo y el aporte técnico.',
    technologies: [],
  },
];

/** Completed projects with a public destination; omit the unfinished personal placeholder. */
export const publishedProjects = projects.filter(project => project.siteUrl || project.demoUrl || project.detailsUrl);

/** Most recent first. Add a new position as another entry. */
export const experience: ExperienceEntry[] = [
  {
    title: 'Desarrollador independiente',
    period: '2025 — Actualidad',
    entries: [
      'Desarrollé webs corporativas a medida para un cliente del rubro industrial.',
      'Desarrollé un ecommerce para una tienda que vende mobiliario de oficina y proyección.',
      'Desarrollo proyectos personales centrados en la programación backend y frontend.',
    ],
  },
];

export const education = {
  program: 'Ingeniería de Software',
  institution: 'Universidad Tecnológica del Perú',
  period: '2021 — Actualidad',
  status: 'En curso',
};

/** The four technologies illustrated in the panorama, in the order a request crosses them. */
export const mainTechnologies: { id: 'astro' | 'next' | 'nest' | 'postgres'; name: string; use: string }[] = [
  { id: 'astro', name: 'Astro', use: 'Sitios rápidos que llegan ya generados al navegador.' },
  { id: 'next', name: 'Next.js', use: 'Aplicaciones web con interfaz y servidor en un mismo proyecto.' },
  { id: 'nest', name: 'NestJS', use: 'APIs ordenadas en módulos, controladores y servicios.' },
  { id: 'postgres', name: 'PostgreSQL', use: 'Datos modelados en tablas, con sus relaciones.' },
];

// Technologies and skills supplied by the portfolio author. Icons live in tech-icons.ts.
export const toolGroups: ToolGroup[] = [
  { title: 'Interfaz', items: ['Astro', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS'] },
  { title: 'Servidor y APIs', items: ['NestJS', 'APIs REST', 'Java', 'Spring Boot', 'PHP'] },
  { title: 'Datos', items: ['PostgreSQL', 'SQL', 'Modelado de datos'] },
  { title: 'Arquitecturas', items: ['Generación estática', 'Renderizado en servidor', 'Cliente-servidor', 'Por capas', 'Modular', 'MVC', 'Consumo de APIs', 'Plugins y hooks', 'POO'] },
  { title: 'Tiendas y contenido', items: ['WordPress', 'WooCommerce', 'SEO'] },
  { title: 'Inteligencia artificial', items: ['Claude Code', 'OpenAI Codex'] },
  { title: 'CI/CD', items: ['Git', 'GitHub Actions'] },
];

export const softSkills: string[] = [
  'Trabajo en equipo',
  'Aprendizaje continuo',
  'Comunicación efectiva',
  'Adaptabilidad',
  'Resolución de problemas',
];
