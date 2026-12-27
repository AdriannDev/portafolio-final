# Validación del portafolio

Este registro describe la versión actual y separa las comprobaciones automáticas de las revisiones visuales anteriores. Última revisión: **27 de diciembre de 2026**.

## Correcciones de contenido y movimiento · 27 de diciembre

- Retirada la nave que cruzaba bajo la portada: al terminar quedaba asomada en el borde derecho. La nave de la herramienta Astro vuelve a su posición y ya no se corta.
- Al cerrar el modal la página saltaba 7,5 px durante un cuadro. Se midió cuadro a cuadro a 1000 y 1440 px con barra de desplazamiento visible: la página no cambia de posición al abrir ni al cerrar con Escape, doble Escape, botón o clic fuera.
- Las hojas de proyecto quedan planas en reposo; con cursor, la esquina se dobla.
- Retirado el control de pausa. Se conservan la pausa fuera de pantalla y el movimiento reducido.
- Actualizados Megatravel Perú, formación (2021 — 2026), idiomas, inteligencia artificial e iconos de Java, WooCommerce, OpenAI Codex y consumo de APIs.
- `npm run validate`: sin errores; doce rutas verificadas.

## Moche, Grido y Megatravel Perú · 27 de diciembre

- Añadidos Restaurante Moche (propuesta) y Grido Santa Catalina (prototipo), con capturas de su compilación local, modal y ficha. Sus mapas de carpetas se contrastaron con los `import` de cada repositorio.
- Moche: compilación correcta y ocho pruebas superadas. Grido: compilación correcta y quince pruebas superadas.
- Añadido el puesto en Megatravel Perú, sin arquitectura ni enlaces al código por ser un proyecto privado. El verificador lo comprueba.
- El CV presenta solo perfil, experiencia, formación y habilidades: ya no detalla cada proyecto. Ocupa una página.
- `npm run validate`: sin errores; build de 13 páginas y el PDF; doce rutas verificadas.
- Inicio, listado y ficha de Grido a 320, 360, 768, 1000 y 1180 px sin desbordamiento horizontal, incluidas las cuatro páginas de su modal.

## Portada original, CV generado y modal de proyectos · 27 de diciembre

- Recuperada la portada en recuadro, con la fotografía a color y sin pie. El CV se genera en cada build y ocupa una página A4 con texto seleccionable.
- «Más detalles» abre un modal con proceso, arquitectura, implementación y componentes. Los mapas de carpetas de ANDEC y Tenso se contrastaron con los `import` de sus repositorios; el de EVOX parte de los archivos ya documentados.
- `npm run validate`: 48 archivos sin errores, advertencias ni sugerencias; build de 11 páginas y el PDF; diez rutas verificadas.
- Inicio, listado, una ficha y un template a 320, 360, 768, 1000 y 1180 px sin desbordamiento horizontal, incluidas las cuatro páginas del modal.
- Comprobados apertura con teclado, flechas en las pestañas, Escape, clic fuera, botón de cierre, regreso del foco, movimiento reducido y enlace a la ficha sin JavaScript.

## Rediseño del periódico y perfil full stack · 27 de diciembre

- Nueva portada ordenada por columnas, proyectos que se despliegan como una hoja doblada, herramientas con icono y escenas animadas de Astro, Next.js, NestJS y PostgreSQL.
- `npm run validate`: 44 archivos sin errores, advertencias ni sugerencias; build de 11 páginas; diez rutas verificadas. El verificador comprueba además el cargo actual y que los tres proyectos se despliegan.
- Siete rutas a 320, 768, 1000 y 1180 px sin desbordamiento horizontal; inicio revisado también a 360, 390 y 1440 px.
- Comprobados el despliegue y el plegado, las pestañas con teclado, la pausa global, el movimiento reducido y la lectura sin JavaScript.
- El JavaScript del sitio pesa 40 kB comprimido, incluido GSAP.
- Tenso conserva su fase de integración pendiente.

## Tenso: servicios y SEO; decisiones sin enlaces al mapa

- Actualizados el objetivo, rol, alcance y proceso de Tenso con la confirmación del autor: web de servicios, prioridad de SEO y desarrollo similar al de ANDEC, con propuesta y prototipado previos.
- Las tres decisiones de Tenso explican generación y metadatos con Astro, contenido Markdown tipado y mejora progresiva del formulario PHP. No se atribuye una mejora medida de posicionamiento ni un proveedor de alojamiento no confirmado.
- Retirados los enlaces de localización en el mapa del componente compartido de decisiones y sus estilos. Las decisiones conservan necesidad, elección, efecto y la referencia textual al componente.
- `npm run validate`: 39 archivos sin errores, advertencias ni sugerencias; build de 11 páginas y 25 variantes de imagen; diez rutas verificadas, incluida la ausencia del texto retirado.
- Revisadas siete fichas a 360, 768 y 1440 px: 21 vistas sin desbordamientos ni imágenes rotas, sin enlaces o botones dentro de las decisiones y sin el texto retirado. La navegación principal entre secciones sigue disponible.
- Tenso conserva una sola fase pendiente: confirmar la configuración entregada de PHP, Turnstile y SMTP. La confirmación del proceso de diseño no sustituye ese dato de integración.
- Registro local: `artifacts/decisions-without-map-controls-checks.json`. Captura: `artifacts/tenso-decisions-without-map-links.jpg`.

## ANDEC y EVOX documentados con el autor

- Completadas definición y diseño de ANDEC y EVOX con el relato del autor. Sus cuatro fases están documentadas y desaparecen los indicadores pendientes tanto de las fichas como de sus referencias de plantilla.
- ANDEC incorpora el contexto de primera web, prioridades del catálogo, prototipado y tres decisiones sobre Astro/Tailwind, MDX y PHP en Hostinger. Los objetivos de SEO y captación no se presentan como resultados medidos.
- EVOX incorpora la modernización de una tienda existente, requisitos de catálogo y compra, dos iteraciones de diseño y la necesidad de Shop the Look. Se añade el módulo de acceso por correo y sus archivos, separándolo del checkout; el mapa tiene seis nodos principales.
- Los casos reales de ANDEC y EVOX ya no llevan `noindex` por fases pendientes. Las cuatro variantes y el catálogo de plantillas mantienen `noindex`; Tenso conserva una fase de integración pendiente y sus metadatos de borrador.
- `npm run validate`: 39 archivos sin errores, advertencias ni sugerencias; 11 páginas y 25 variantes de imagen generadas; diez rutas verificadas correctamente, incluidos los distintos estados de indexación.
- Revisadas las dos fichas y sus referencias a 360, 768 y 1440 px: doce vistas sin desbordamientos, imágenes rotas, textos de nodos recortados ni etiquetas de conexiones sobre los nodos. Cada ficha mantiene una sola imagen de producto y tres decisiones técnicas.
- Registro local: `artifacts/confirmed-projects-responsive-checks.json`. Captura: `artifacts/evox-documented-architecture.jpg`. No se enviaron códigos, formularios ni pedidos a los proyectos externos.

## Fichas centradas en desarrollo · 23 de octubre

- Retiradas las galerías de los tres casos y sus variantes de plantilla. Cada ficha real muestra una sola imagen en el hero; implementación conserva módulos, responsabilidades, tecnologías, archivos y conexiones.
- Eliminadas las etiquetas de evidencia disponible, los pies de auditoría y los avisos de revisión en los casos reales. Las fases pendientes conservan «Por documentar»; su información necesaria se explica en [pendientes por proyecto](docs/project-documentation.md).
- Los mapas ya no incluyen títulos SVG que disparen tooltips ni pies con explicaciones de comprobación de fuentes. Conservan nombre y descripción accesibles mediante ARIA y `<desc>`.
- `npm run validate`: diagnóstico de 39 archivos sin errores, advertencias ni sugerencias; build de 11 páginas y 25 variantes de imagen; diez rutas verificadas correctamente.
- Revisión en navegador de siete fichas a 360, 768 y 1440 px: 21 vistas sin desbordamiento horizontal ni imágenes rotas, sin galerías ni textos de evidencia disponible. Los mapas mantienen sus descripciones accesibles y no contienen títulos nativos de hover.
- Comprobada la navegación a las anclas de proceso y arquitectura. La pestaña de revisión no registró errores de consola.
- Registros y capturas locales: `artifacts/project-details-development-review.json`, `project-process-clean.png` y `project-architecture-clean.png`. Los cambios aún no se han publicado en GitHub.

## Comprobación reproducible

```sh
npm ci
npm run validate
```

`validate` ejecuta `astro check`, `astro build` y `scripts/verify-details.mjs`, en ese orden. El verificador lee la salida recién generada en `dist/`.

| Comprobación | Alcance |
| --- | --- |
| Astro / TypeScript | Diagnóstico de componentes y contratos de contenido |
| Build | Generación de 11 páginas HTML, incluida `404.html` |
| Verificación de detalles | Diez rutas navegables: inicio, listado, catálogo, cuatro templates y tres fichas |
| Estructura | Un `h1` por página, IDs únicos, secciones de desarrollo y marca con punto y coma |
| Navegación | Destinos internos y anclas existentes; enlaces externos con `noopener noreferrer` |
| Casos y templates | Tres casos reales, cuatro variantes, ejemplos identificados y `noindex` en vistas/borradores |
| Interfaz generada | Sin controles de ampliación, secciones retiradas ni numeración de las tarjetas |

### Preparación inicial de GitHub · 22 de octubre

Se ejecutó la cadena sobre una exportación limpia de las fuentes preparadas para Git, fuera del directorio de trabajo y sin depender de sus archivos locales excluidos. Entorno: Windows, Node.js 24.19.0 y npm 11.17.0. Los siguientes resultados corresponden a esa versión, anterior a la retirada de galerías:

- `npm ci`: instalación correcta; la auditoría de npm informó cero vulnerabilidades en esa ejecución.
- `npm run check`: 38 archivos, cero errores, advertencias y sugerencias.
- `npm run build`: 11 páginas y 43 imágenes optimizadas, sin errores.
- `npm run verify:details`: diez rutas correctas y comprobaciones de estructura superadas.
- Documentación: 16 enlaces locales comprobados en ocho documentos; workflow YAML analizado y acciones fijadas por SHA.
- Preparación de Git: revisión de exclusiones y patrones de credenciales, sin coincidencias detectadas en los archivos preparados.

Los resultados de las siguientes ejecuciones se consultan en la terminal y, después de subir el repositorio, en GitHub Actions. La CI remota todavía no se ha ejecutado; esta prueba local no sustituye su primera ejecución en Linux.

## Revisiones visuales y de interacción realizadas

Durante el desarrollo se revisaron inicio, listado y cuatro variantes a **360, 768 y 1440 px** mediante emulación. La incorporación de Tenso volvió a revisar inicio y su ficha a esos tres anchos. Se comprobaron ausencia de desbordamiento lateral e imágenes rotas, legibilidad de «Más detalles», composición vertical de diagramas y separación del punto y coma.

También se revisaron acceso por teclado desde las tarjetas a las fichas, anclas internas, foco visible, estados pendientes, pliegue y controles de movimiento. Los registros y capturas de esas sesiones se conservan localmente en `artifacts/`; no son dependencias del proyecto ni enlaces públicos del repositorio.

Los cambios de documentación y CI no modifican la composición visual. No se atribuye a esta entrega una nueva auditoría visual completa.

## Límites y pendientes

- Falta comprobar la interacción en un teléfono físico: tacto, áreas seguras y barra del navegador.
- La pausa al ocultar la pestaña está implementada; el navegador integrado no ocultó el documento durante la prueba previa y queda por confirmar ese evento en un navegador convencional.
- No se ejecutaron envíos de formularios, mensajes de WhatsApp, compras, pagos ni entregas SMTP en los sitios de clientes.
- No se documentan puntuaciones de Lighthouse ni una certificación de accesibilidad. Cualquier métrica futura debe indicar fecha, URL y condiciones de prueba.
- La integración de Tenso mantiene su estado pendiente y los metadatos de borrador. La validación del portafolio no confirma la infraestructura productiva de los proyectos externos.

## Revisión antes de publicar

Revisar dominio y metadatos sociales, contenidos pendientes, destinos externos y comportamiento en un dispositivo físico. Para reproducir el procedimiento de trabajo y las comprobaciones manuales, consulta [desarrollo](docs/development.md); para configurar el alojamiento, consulta [GitHub y publicación](docs/github-and-deployment.md).
