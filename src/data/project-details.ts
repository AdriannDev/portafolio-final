import { andecModules, webAppModules, backendModules } from './project-modules';
import { evoxCaseStudy } from './evox-case-study';
import { tensoCaseStudy } from './tenso-case-study';
import { mocheCaseStudy } from './moche-case-study';
import { gridoCaseStudy } from './grido-case-study';
import andecPreview from '../assets/projects/andec.webp';
import type { ProjectCaseStudy, ProjectTemplate } from '../types/project-details';

export const templateLabels: Record<ProjectTemplate, string> = {
  static: 'Sitio web',
  ecommerce: 'Ecommerce',
  'web-app': 'Aplicación con backend',
  backend: 'API / Backend',
};

/**
 * ANDEC, EVOX and Tenso Lonas Perú are source-backed references. Application and API entries
 * remain illustrative examples, not additional portfolio projects.
 */
export const templateStudies: ProjectCaseStudy[] = [
  {
    slug: 'estatica',
    projectId: 'andec-coberturas',
    template: 'static',
    mode: 'reference',
    title: 'ANDEC Coberturas',
    subtitle: 'andeccoberturas.com',
    objective: 'Crear la primera presencia web del negocio, presentar su oferta y facilitar la captación de clientes potenciales.',
    role: 'Freelance · Propuesta UI, prototipado y desarrollo web',
    scope: 'Web corporativa, catálogo de servicios y productos, proyectos y formulario de cotización.',
    technologies: ['Astro', 'TypeScript', 'Tailwind CSS', 'MDX', 'PHP'],
    notice: 'Contexto y decisiones confirmados por el autor; componentes y conexiones documentados desde el código del proyecto.',
    image: {
      src: andecPreview,
      alt: 'Portada de ANDEC Coberturas con sus servicios de coberturas industriales',
    },
    siteUrl: 'https://andeccoberturas.com/',
    process: [
      {
        title: 'Definición',
        caption: 'La primera web priorizó los servicios de mayor demanda y productos con precios orientativos para facilitar las consultas comerciales.',
        evidence: 'Relato del autor: primera web del negocio, prioridades del cliente y ampliación del alcance con productos.',
        status: 'verified',
        artifact: ['Servicios prioritarios', 'Precios orientativos', 'Captación de consultas'],
      },
      {
        title: 'Diseño',
        caption: 'Una propuesta propia, apoyada en referencias del cliente, se revisó mediante prototipos UI y mockups antes de desarrollar.',
        evidence: 'Relato del autor: libertad de propuesta, referencias aportadas por el cliente y revisión de prototipos y mockups.',
        status: 'verified',
        artifact: ['Referencias del cliente', 'Prototipos UI', 'Mockups'],
      },
      {
        title: 'Construcción',
        caption: 'Astro y Tailwind comparten plantillas y estilos; el contenido MDX organiza las fichas de servicios, productos y proyectos.',
        evidence: 'Configuración y componentes revisados',
        status: 'verified',
        artifact: ['Contenido MDX', 'Build estático', 'Formulario POST'],
      },
      {
        title: 'Integración',
        caption: 'El formulario conecta las páginas generadas con el endpoint PHP y contempla una respuesta alternativa sin JavaScript.',
        evidence: 'Componente y endpoint revisados',
        status: 'verified',
        artifact: ['Formulario Astro', 'Endpoint PHP', 'JSON o redirección'],
      },
    ],
    architecture: {
      title: 'Arquitectura de ANDEC Coberturas',
      groups: [{ id: 'hostinger', label: 'Alojamiento · Hostinger' }],
      nodes: [
        { id: 'content', label: 'Contenido', role: 'Servicios, productos y proyectos', technology: 'MDX · TypeScript', kind: 'custom', column: 0, row: 0 },
        { id: 'build', label: 'Generación', role: 'Compilar páginas y estilos', technology: 'Astro · Tailwind CSS', kind: 'platform', column: 1, row: 0 },
        { id: 'pages', label: 'Sitio publicado', role: 'Servir archivos estáticos', technology: 'HTML · CSS · JavaScript', kind: 'custom', column: 2, row: 0, group: 'hostinger' },
        { id: 'form', label: 'Cotización', role: 'Validar y tramitar el envío', technology: 'PHP · /api/enviar.php', kind: 'custom', column: 2, row: 1, group: 'hostinger' },
        { id: 'browser', label: 'Visitante', role: 'Consultar y enviar una solicitud', technology: 'Navegador web', kind: 'external', column: 1, row: 1 },
        { id: 'whatsapp', label: 'WhatsApp', role: 'Abrir una conversación', technology: 'Enlace wa.me', kind: 'external', column: 0, row: 1 },
        { id: 'email', label: 'Correo', role: 'Recibir la solicitud', technology: 'Envío PHP mail()', kind: 'external', column: 2, row: 2 },
      ],
      edges: [
        { from: 'content', to: 'build', label: 'Contenido y datos' },
        { from: 'build', to: 'pages', label: 'HTML · CSS · JS' },
        { from: 'browser', to: 'pages', label: 'HTTPS · páginas', bidirectional: true },
        { from: 'browser', to: 'form', label: 'POST · resultado', bidirectional: true },
        { from: 'form', to: 'email', label: 'Solicitud por correo' },
        { from: 'browser', to: 'whatsapp', label: 'Abrir conversación' },
      ],
    },
    codeMap: {
      title: 'Carpetas del código de ANDEC Coberturas',
      groups: [{ id: 'server', label: 'Servidor · Hostinger' }],
      nodes: [
        { id: 'content', label: 'content/', role: 'Contenido escrito', technology: 'servicios · productos · proyectos · blog', kind: 'custom', column: 0, row: 0 },
        { id: 'lib', label: 'lib/', role: 'Lógica', technology: 'productos.ts · schema.ts · blog.ts', kind: 'custom', column: 1, row: 0 },
        { id: 'layouts', label: 'layouts/', role: 'Estructura común', technology: 'Base.astro', kind: 'custom', column: 2, row: 0 },
        { id: 'data', label: 'data/', role: 'Datos de la empresa', technology: 'empresa.ts · tarjetas.ts', kind: 'custom', column: 0, row: 1 },
        { id: 'components', label: 'components/', role: 'Interfaz', technology: 'Header · TarjetaProducto · Faq', kind: 'custom', column: 1, row: 1 },
        { id: 'pages', label: 'pages/', role: 'Frontend: rutas del sitio', technology: 'productos/[slug] · contacto', kind: 'custom', column: 2, row: 1 },
        { id: 'scripts', label: 'scripts/', role: 'Interacción', technology: 'catalogo.ts', kind: 'custom', column: 0, row: 2 },
        { id: 'form', label: 'Formulario', role: 'Cotización', technology: 'components/Formulario.astro', kind: 'custom', column: 1, row: 2 },
        { id: 'api', label: 'api/', role: 'Validar y enviar el correo', technology: 'enviar.php', kind: 'custom', column: 2, row: 2, group: 'server' },
      ],
      edges: [
        { from: 'content', to: 'lib', label: 'Fichas MDX' },
        { from: 'lib', to: 'layouts', label: 'SEO y esquemas' },
        { from: 'lib', to: 'components', label: 'Consultas' },
        { from: 'data', to: 'components', label: 'Teléfono, marca' },
        { from: 'layouts', to: 'pages', label: 'Envuelve la página' },
        { from: 'components', to: 'pages', label: 'Bloques' },
        { from: 'scripts', to: 'components', label: 'Filtra tarjetas' },
        { from: 'form', to: 'components', label: 'Es un bloque más' },
        { from: 'form', to: 'api', label: 'POST · respuesta', bidirectional: true },
      ],
    },
    componentTree: {
      caption: 'Las piezas que arman la página de un producto.',
      root: { name: 'Página de producto', file: 'pages/productos/[slug]', shape: 'page', children: [
        { name: 'Base', file: 'layouts/Base', shape: 'layout', children: [
          { name: 'Cabecera', file: 'Header', shape: 'header' },
          { name: 'Pie', file: 'Footer', shape: 'footer' },
          { name: 'WhatsApp', file: 'BotonWhatsApp', shape: 'button' },
        ] },
        { name: 'Ficha técnica', file: 'productos/FichaTecnica', shape: 'table' },
        { name: 'Tarjeta de producto', file: 'productos/TarjetaProducto', shape: 'card', children: [
          { name: 'Foto', file: 'Foto', shape: 'photo' },
        ] },
        { name: 'Formulario', file: 'Formulario', shape: 'form', children: [
          { name: 'Envío', file: 'api/enviar.php', shape: 'server' },
        ] },
      ] },
    },
    modules: andecModules,
    decisions: [
      {
        need: 'Presentar la oferta del negocio con un enfoque orientado al SEO.',
        choice: 'Generar las páginas con Astro y organizar los estilos con Tailwind CSS.',
        effect: 'Las páginas entregan HTML generado y comparten una presentación consistente.',
        target: 'Generación',
      },
      {
        need: 'Incorporar y actualizar proyectos sin implementar un CMS.',
        choice: 'Separar el contenido en archivos MDX con esquemas tipados.',
        effect: 'Las fichas se añaden y editan en archivos de contenido que reutilizan las plantillas.',
        target: 'Contenido',
      },
      {
        need: 'Procesar las solicitudes de cotización con el alojamiento disponible.',
        choice: 'Implementar un endpoint PHP compatible con el entorno de Hostinger.',
        effect: 'El formulario utiliza un backend que puede ejecutarse en el alojamiento elegido.',
        target: 'Cotización',
      },
    ],
  },
  evoxCaseStudy,
  {
    slug: 'aplicacion-web',
    template: 'web-app',
    mode: 'example',
    title: 'Aplicación web · Interfaz y backend',
    subtitle: 'Plantilla ilustrativa · No es un proyecto del portafolio',
    objective: 'Mostrar cómo se organiza la interfaz y cómo se conecta con las capas del backend.',
    role: 'Ejemplo de rol · Desarrollo de interfaz y API',
    scope: 'Ejemplo de alcance · Crear y consultar tareas desde una aplicación web.',
    technologies: ['TypeScript', 'Java', 'Spring Boot', 'PostgreSQL'],
    notice: 'Ejemplo didáctico de una aplicación de tareas. No representa una aplicación publicada, un cliente ni una arquitectura implementada por el autor.',
    process: [
      { title: 'Definición', caption: 'Delimitar la interfaz, el contrato de la API y la responsabilidad de cada capa.', evidence: 'Ejemplo de alcance · Interfaz y API', status: 'example', artifact: ['Componentes', 'Contrato HTTP', 'Reglas de dominio'] },
      { title: 'Diseño', caption: 'Separar la composición visual, el estado del cliente y el acceso al servidor.', evidence: 'Ejemplo de organización · Interfaz', status: 'example', artifact: ['Formulario', 'Listado', 'Cliente HTTP'] },
      { title: 'Construcción', caption: 'Relacionar cada paso visible con la API, el servicio y la persistencia.', evidence: 'Ejemplo de evidencia · Pantalla y capas', status: 'example', artifact: ['Interfaz', 'Servicio', 'Datos'] },
      { title: 'Integración', caption: 'Relacionar los componentes de la interfaz con el contrato HTTP y las capas del servidor.', evidence: 'Ejemplo de integración · Cliente y API', status: 'example', artifact: ['Cliente HTTP', 'Contrato REST', 'Acceso a datos'] },
    ],
    architecture: {
      title: 'La interfaz inicia; el backend resuelve',
      groups: [{ id: 'app-server', label: 'Servidor de aplicación · Ejemplo' }],
      nodes: [
        { id: 'ui', label: 'Interfaz web', role: 'Capturar acciones y mostrar estados', technology: 'HTML · CSS · TypeScript', kind: 'custom', column: 0, row: 0 },
        { id: 'api', label: 'TareaController', role: 'Exponer el contrato HTTP', technology: 'Spring Boot · REST', kind: 'custom', column: 1, row: 0, group: 'app-server' },
        { id: 'service', label: 'TareaService', role: 'Aplicar las reglas de tareas', technology: 'Java · Service', kind: 'custom', column: 1, row: 1, group: 'app-server' },
        { id: 'repository', label: 'TareaRepository', role: 'Consultar y guardar tareas', technology: 'Spring Data JPA', kind: 'custom', column: 1, row: 2, group: 'app-server' },
        { id: 'database', label: 'Base de datos', role: 'Conservar el estado de las tareas', technology: 'PostgreSQL', kind: 'platform', column: 2, row: 2 },
      ],
      edges: [
        { from: 'ui', to: 'api', label: 'HTTP · JSON', bidirectional: true },
        { from: 'api', to: 'service', label: 'Operación de negocio', bidirectional: true },
        { from: 'service', to: 'repository', label: 'Guardar o consultar', bidirectional: true },
        { from: 'repository', to: 'database', label: 'SQL · registros', bidirectional: true },
      ],
    },
    modules: webAppModules,
    decisions: [
      { need: 'Ejemplo · Evitar que la validación dependa solo del navegador.', choice: 'Validar también en el backend.', effect: 'La regla se conserva ante distintos consumidores de la API.', target: 'API HTTP' },
      { need: 'Ejemplo · Mantener las reglas separadas de la presentación.', choice: 'Ubicar la operación en un servicio.', effect: 'La interfaz representa el estado; el servicio decide la operación.', target: 'Servicio' },
    ],
  },
  {
    slug: 'backend',
    template: 'backend',
    mode: 'example',
    title: 'API · Arquitectura por capas',
    subtitle: 'Plantilla ilustrativa · No es un proyecto del portafolio',
    objective: 'Explicar cómo se organiza un backend y cómo conecta sus capas con la persistencia y la caché.',
    role: 'Ejemplo de rol · Desarrollo backend',
    scope: 'Ejemplo de alcance · API de tareas, servicio, repositorio, base de datos y caché.',
    technologies: ['Java', 'Spring Boot', 'Spring Data JPA', 'PostgreSQL', 'Redis', 'REST'],
    notice: 'Arquitectura ilustrativa por capas con persistencia y caché. Las clases, los archivos y las conexiones son un ejemplo para futuros proyectos.',
    process: [
      { title: 'Definición', caption: 'Resumir qué operación necesita el consumidor y qué condiciones debe cumplir.', evidence: 'Ejemplo de evidencia · Caso de uso', status: 'example', artifact: ['Entrada', 'Regla', 'Resultado'] },
      { title: 'Diseño', caption: 'Definir el contrato HTTP y separar las responsabilidades de las clases.', evidence: 'Ejemplo de diseño · Capas', status: 'example', artifact: ['Controlador', 'Servicio', 'Repositorio'] },
      { title: 'Construcción', caption: 'Seguir la operación por controlador, servicio, repositorio y base de datos.', evidence: 'Ejemplo de evidencia · Recorrido por capas', status: 'example', artifact: ['Controller', 'Service', 'Repository'] },
      { title: 'Integración', caption: 'Conectar las capas de aplicación con la base de datos y la caché del ejemplo.', evidence: 'Ejemplo de integración · Infraestructura', status: 'example', artifact: ['Repositorio', 'PostgreSQL', 'Redis'] },
    ],
    architecture: {
      title: 'Capas de aplicación, persistencia y caché',
      groups: [{ id: 'api-server', label: 'Servidor de la API · Ejemplo' }],
      nodes: [
        { id: 'consumer', label: 'Consumidor', role: 'Enviar una operación HTTP', technology: 'Cliente HTTP', kind: 'external', column: 0, row: 0 },
        { id: 'controller', label: 'TareaController', role: 'Exponer el contrato HTTP', technology: 'Spring Boot · REST', kind: 'custom', column: 1, row: 0, group: 'api-server' },
        { id: 'service', label: 'TareaService', role: 'Coordinar reglas, datos y caché', technology: 'Java · Service', kind: 'custom', column: 1, row: 1, group: 'api-server' },
        { id: 'repository', label: 'TareaRepository', role: 'Encapsular el acceso a datos', technology: 'Spring Data JPA', kind: 'custom', column: 1, row: 2, group: 'api-server' },
        { id: 'database', label: 'Base de datos', role: 'Guardar las tareas', technology: 'PostgreSQL', kind: 'platform', column: 2, row: 2 },
        { id: 'cache', label: 'Caché de consultas', role: 'Conservar lecturas reutilizables', technology: 'Redis · Spring Cache', kind: 'platform', column: 2, row: 1 },
      ],
      edges: [
        { from: 'consumer', to: 'controller', label: 'HTTP · JSON', bidirectional: true },
        { from: 'controller', to: 'service', label: 'Crear tarea · resultado', bidirectional: true },
        { from: 'service', to: 'repository', label: 'Guardar entidad', bidirectional: true },
        { from: 'repository', to: 'database', label: 'SQL · registro', bidirectional: true },
        { from: 'service', to: 'cache', label: 'Leer · actualizar caché', bidirectional: true },
      ],
    },
    modules: backendModules,
    decisions: [
      { need: 'Ejemplo · Mantener el transporte separado de las reglas.', choice: 'Distinguir controlador, servicio y repositorio.', effect: 'Cada clase tiene una responsabilidad y una dependencia identificables.', target: 'TareaService' },
      { need: 'Ejemplo · Reutilizar las lecturas que admitan caché.', choice: 'Conectar Redis al servicio sin sustituir la persistencia relacional.', effect: 'El mapa distingue la base de datos de la caché y muestra quién accede a cada una.', target: 'Caché de consultas' },
    ],
  },
];

/** Real cases may share a template without becoming another template variant. */
export const caseStudies: ProjectCaseStudy[] = [...templateStudies, tensoCaseStudy, mocheCaseStudy, gridoCaseStudy];
