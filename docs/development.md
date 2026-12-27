# Desarrollo, diseño e interacción

El objetivo es presentar el perfil y explicar el desarrollo de cada proyecto mediante una lectura editorial visual. La composición parte de los mockups del periódico y se adapta a pantallas pequeñas manteniendo el orden de las secciones.

## Decisiones de implementación

| Decisión | Motivo y aplicación |
| --- | --- |
| Astro estático | El contenido se prepara al compilar; la navegación no necesita una aplicación cliente completa |
| TypeScript estricto | Contratos compartidos entre datos, tarjetas, casos y diagramas |
| CSS y SVG | Bucles sencillos, estados y transiciones breves |
| GSAP | Escenas con varios pasos, trazado de diagramas y apertura de los proyectos |
| PDFKit | Escribir el CV durante el build, con texto real y sin un navegador |
| Datos separados | Actualizar el perfil o un proyecto sin duplicar la estructura visual |
| Desarrollo como contenido | Mapas, responsabilidades y archivos; una sola imagen de producto en el hero |
| Evidencias identificadas | Diferenciar trabajos reales, fases pendientes y ejemplos de arquitectura |

El portafolio utiliza CSS propio. Tailwind CSS, WordPress y WooCommerce aparecen como habilidades y tecnologías de otros proyectos, no como herramientas de construcción de esta web.

Las fichas no incluyen galerías de pantallas, etiquetas de evidencia disponible ni pies de auditoría. Los mapas no generan tooltips nativos, pero conservan su nombre y descripción accesibles. Los pendientes documentales se mantienen separados de las funcionalidades implementadas: véase [pendientes por proyecto](project-documentation.md).

## Sistema editorial

Las variables de `src/styles/global.css` centralizan papel `#F4EEE1`, tinta `#211F1C`, coral `#C55C45` para dibujos y `#9C3D2A` para texto, tipografía, medidas y movimiento. Playfair Display se utiliza para títulos y Source Serif 4 para lectura. Las columnas se separan con filetes; la portada, el contacto y las hojas de proyecto van en recuadros.

La cabecera conserva fija la navegación mientras el título sale de pantalla. `--page-gutter` permite que su fondo coincida con el ancho del periódico. La altura de las anclas se ajusta a la navegación visible. El punto y coma de la marca tiene separación y escala propias en cabecera y pie.

Las hojas de proyecto comparten estructura y enlaces en inicio y listado. «Más detalles» abre un modal con los diagramas sin salir de la página, y desde él se llega a la ficha completa.

## Movimiento

| Elemento | Comportamiento |
| --- | --- |
| Personaje del hero | Recorrido horizontal de 14 segundos en su franja, que comparte con el cohete de Astro |
| Personaje de experiencia | Mirada y parpadeo en un ciclo de 6 segundos |
| Símbolo de Claude | Giro continuo de 24 segundos |
| Java | Trazado inicial de 1,6 segundos y vapor de 3 segundos |
| Octocat sobre el CV | Mirada frente/laterales de 14 segundos y parpadeo de 7 segundos |
| Cabecera | Letras que se imprimen una a una al cargar |
| Proyectos | La captura alterna con una segunda vista; el modal se despliega en 0,85 segundos |
| Proceso y arquitectura | Trazado de los dibujos y un punto que recorre cada conexión en su sentido real |
| Astro, Next.js, NestJS y PostgreSQL | Una escena por tecnología que explica su papel |

Las ilustraciones decorativas se pausan fuera de pantalla, con la pestaña oculta o por el control global. La preferencia de movimiento reducido prevalece. Octocat reserva su espacio y no captura clics ni foco.

Para añadir un bucle en CSS, aplica `data-motion`; para una escena con GSAP, aplica `data-scene` y regístrala en `src/scripts/motion.ts`. En ambos casos, comprueba la pose completa sin JavaScript. Evita añadir otro controlador de pausa o almacenamiento paralelo.

## Accesibilidad y composición

- HTML en español, un encabezado principal por página y enlace «Saltar al contenido».
- Navegación por enlaces reales, foco visible y estado de sección activa.
- Imágenes con dimensiones y texto alternativo; decoraciones excluidas del árbol accesible.
- Botones pendientes deshabilitados y sin destinos ficticios.
- Leyendas y bordes en los diagramas para no depender únicamente del color.
- Bloques y tarjetas apilados en móvil; navegación distribuida cuando falta espacio.

Estas medidas forman parte de la implementación. No equivalen a una certificación de accesibilidad.

## Flujo de trabajo

1. Ejecutar `npm ci` tras clonar o cambiar el lockfile, y `npm run dev` para trabajar.
2. Editar datos, componentes o estilos en su ubicación compartida.
3. Revisar la página afectada a 360, 768 y 1440 px; comprobar teclado, textos largos, anclas y estados pendientes.
4. Para cambios de movimiento, comprobar pausa, movimiento reducido, clics repetidos al abrir y cerrar el modal y ausencia de JavaScript.
5. Ejecutar `npm run validate` y revisar la salida con `npm run preview`.
6. Revisar `git diff --check`, actualizar documentación cuando cambie el comportamiento y crear un commit con alcance concreto.

El verificador trabaja sobre `dist/`; debe ejecutarse después de compilar. Sus comprobaciones son de estructura y navegación, no mediciones visuales ni pruebas de compra de los proyectos externos. Consulta [VALIDATION.md](../VALIDATION.md) para resultados y límites.
