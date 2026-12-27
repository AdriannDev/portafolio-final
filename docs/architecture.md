# Arquitectura del portafolio

## Generación y ejecución

Astro compila las páginas a HTML, CSS, JavaScript e imágenes optimizadas. `astro.config.mjs` define `output: 'static'` y rutas con barra final. El CV es un archivo más del build. No hay API, autenticación, CMS, base de datos ni llamadas a los proyectos externos para generar la página.

```mermaid
flowchart LR
  D[Datos TypeScript] --> A[Componentes y páginas Astro]
  I[Imágenes locales] --> A
  C[CSS y SVG] --> A
  A --> B[Compilación Astro]
  B --> H[dist: HTML y recursos]
  H --> N[Navegador]
  J[portfolio.ts y motion.ts] --> N
```

Las tecnologías PHP, WooCommerce, PostgreSQL o Redis que aparecen en las fichas describen otros proyectos o ejemplos. No son dependencias de ejecución del portafolio.

## Responsabilidades

| Ubicación | Responsabilidad |
| --- | --- |
| `src/layouts/Newspaper.astro` | HTML en español, estilos globales, fuentes locales, metadatos y script compartido |
| `src/pages/index.astro` | Componer presentación, proyectos, experiencia, formación, herramientas y contacto |
| `src/components/SiteHeader.astro` y `SiteFooter.astro` | Marca, navegación, regreso y control de movimiento |
| `src/components/ProjectPaper.astro` | Hoja de proyecto compartida por portada y listado; «Más detalles» abre su modal |
| `src/components/ProjectDialog.astro` | Modal con proceso, arquitectura, implementación y componentes en diagramas |
| `src/lib/resume.ts` y `src/pages/cv-adrian-marchan.pdf.ts` | CV en PDF, generado en cada build con los datos de `portfolio.ts` |
| `src/components/TechPanorama.astro`, `Parade.astro` y `AstroShip.astro` | Escenas animadas de las tecnologías |
| `src/components/TechIcon.astro` y `src/data/tech-icons.ts` | Icono de cada tecnología, insertado como SVG durante el build |
| `src/components/Action.astro` | Enlaces disponibles, protección de enlaces externos y estados pendientes |
| `src/components/ContactPanel.astro` | Accesos de contacto, Octocat y botón de CV |
| `src/data/portfolio.ts` | Perfil, publicación, tarjetas, experiencia, formación y herramientas |
| `src/types/project-details.ts` | Contratos de casos, procesos, módulos, nodos y conexiones |
| `src/data/project-details.ts` | Cuatro variantes y colección de casos reales |
| `src/data/evox-case-study.ts` y `tenso-case-study.ts` | Contenido técnico de cada caso |
| `src/data/project-modules.ts` | Módulos de ANDEC, EVOX y ejemplos de aplicación/API |
| `src/styles/global.css` y `project-details.css` | Sistema visual y adaptaciones de las fichas |

## Generación de rutas

`src/pages/proyectos/[slug].astro` genera páginas para los elementos de `caseStudies` con `projectId` y `mode: 'reference'`. La URL utiliza **`projectId`**, no el campo `slug` del template.

`src/pages/plantillas/[template].astro` genera las cuatro vistas de `templateStudies` usando su `slug`. ANDEC y EVOX también sirven como referencias de sus variantes; Tenso reutiliza la variante `static` sin crear una quinta plantilla.

`publishedProjects` filtra las tarjetas que tienen `siteUrl`, `demoUrl` o `detailsUrl`. El marcador personal no se muestra en inicio ni en el listado hasta que tenga un destino.

## Estructura de una ficha

`ProjectDetails.astro` compone la portada y estos bloques:

1. `ProcessTimeline`: definición, diseño, construcción e integración con una descripción breve y piezas del desarrollo.
2. `ArchitectureMap` con `codeMap`: las carpetas del código y lo que cada una aporta a otra. Los ejemplos, sin `codeMap`, muestran aquí el flujo de ejecución.
3. Implementación: el flujo de ejecución (`architecture`), el árbol de piezas (`ComponentTree`) e `ImplementationModules` con desarrollo propio frente a base tecnológica, archivos y dependencias.
4. Decisiones técnicas opcionales: necesidad, elección y efecto.

`ProjectVisual.astro` presenta únicamente el visual del hero. No hay galerías adicionales. Los mapas mantienen un nombre accesible con `aria-label` y una descripción de sus nodos y conexiones con `aria-describedby` y `<desc>`; no utilizan `<title>` de SVG para evitar el tooltip nativo.

`ProcessStage.evidence` conserva el registro interno de documentación, pero no se renderiza. Solo las fases pendientes muestran «Por documentar». Su detalle está en [pendientes de documentación](project-documentation.md). Los avisos de ejemplo se conservan para las dos variantes ilustrativas; las fichas reales no muestran avisos de auditoría del código.

### Mapas de arquitectura

`ArchitectureMap.astro` genera SVG durante el build. Recibe nodos con posición por `column` y `row`, conexiones por identificador y grupos opcionales que representan entornos de ejecución. Produce composiciones de escritorio y móvil, sin una biblioteca de grafos en el navegador.

La leyenda distingue `custom` (desarrollo propio), `platform` (base tecnológica) y `external` (servicio externo) mediante bordes y color. Las flechas se etiquetan con lo que circula; los grupos no deben confundirse con pasos de una operación.

## JavaScript del navegador

`src/scripts/portfolio.ts` añade dos mejoras sobre el HTML existente:

- **Movimiento:** gestiona `data-motion-state`, observa ilustraciones con `IntersectionObserver`, y responde a `visibilitychange` y `prefers-reduced-motion`. No hay control de pausa ni almacenamiento.
- **Navegación:** mide la cabecera con `ResizeObserver`, conserva visible la franja de navegación, reserva espacio para anclas y actualiza la sección activa. Los eventos de scroll se agrupan mediante `requestAnimationFrame`.

`src/scripts/motion.ts` contiene las animaciones con GSAP y solo lee el estado que gestiona `portfolio.ts`:

- **Escenas:** cada elemento con `data-scene` tiene una línea de tiempo que se crea al entrar en pantalla y se pausa al salir. Los dibujos de proceso y arquitectura se completan antes de pausarse.
- **Modal de proyecto:** el enlace «Más detalles» abre un `<dialog>` nativo que se despliega como una hoja. Se cierra con Escape, con el botón o fuera de la hoja, y devuelve el foco al enlace. Mientras está abierto, CSS reserva el ancho de la barra de desplazamiento con `--scrollbar`; así la página no se mueve al abrir ni al cerrar.
- **Esquina de las hojas:** al pasar el cursor, la esquina se enrolla sobre un cilindro imaginario. En reposo, en pantallas táctiles y con movimiento reducido la hoja queda plana.
- **Mapa de carpetas:** al señalar una carpeta se atenúan las conexiones ajenas.
- **Páginas interiores:** convierte los apartados en pestañas accesibles con teclado.

Sin JavaScript, el contenido, enlaces e ilustraciones permanecen disponibles: «Más detalles» lleva a la ficha, que contiene los mismos diagramas. La cabecera queda en el flujo y las ilustraciones estáticas.

## Imágenes, fuentes y metadatos

Las imágenes de `src/assets/` se importan como `ImageMetadata` y se renderizan con `astro:assets`. El retrato PNG conserva transparencia; las capturas se sirven en variantes WebP con dimensiones reservadas. El contenido bajo la portada utiliza carga diferida.

Playfair Display y Source Serif 4 se empaquetan desde Fontsource y se sirven localmente. Los archivos de `public/` se copian sin transformación; la imagen social se regenera con `scripts/generate-social-image.mjs`.

El layout solo genera canonical y URLs sociales absolutas cuando se configura `Astro.site`. Una ficha es borrador si es un ejemplo o alguna fase está `pending`; los borradores y las vistas de plantilla reciben `noindex, follow`.

ANDEC y EVOX completaron sus fases de definición y diseño con el relato del autor. Sus fichas reales pueden indexarse conforme a esa regla; las referencias de plantilla mantienen `noindex`. Tenso conserva una fase de integración pendiente. Moche y Grido se documentan desde su código y se presentan como propuesta y prototipo.

En el mapa de EVOX, el acceso por correo es un módulo propio dentro del entorno WordPress/PHP. EVOX Core lo carga y sus usuarios y sesiones se apoyan en WordPress y WooCommerce. Este módulo de cuentas no valida de forma obligatoria el checkout ni sustituye el motor comercial.
