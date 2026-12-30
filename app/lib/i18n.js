// Gallery language: English and Spanish messages, the saved choice, and the browser default.
// The demos read the same localStorage key, so a choice here carries over to them.

export const LANG_KEY = 'design-library-lang';
export const LANGS = ['en', 'es'];

const pick = (value) => (LANGS.includes(value) ? value : null);

function initialLang() {
  let saved = null;
  try {
    saved = localStorage.getItem(LANG_KEY);
  } catch {}
  return pick(saved) ?? (navigator.language?.toLowerCase().startsWith('es') ? 'es' : 'en');
}

let current = initialLang();
document.documentElement.lang = current;

export const getLang = () => current;

export function setLang(next, persist = true) {
  current = pick(next) ?? 'en';
  document.documentElement.lang = current;
  if (persist) {
    try {
      localStorage.setItem(LANG_KEY, current);
    } catch {}
  }
}

// Messages may contain trusted HTML; {name} placeholders are filled from vars (escape them first).
export function t(key, vars = {}) {
  const message = MESSAGES[current][key] ?? MESSAGES.en[key] ?? key;
  return typeof message === 'function' ? message(vars) : message.replace(/\{(\w+)\}/g, (_, name) => vars[name] ?? '');
}

// Applies data-i18n (text), data-i18n-html (markup) and data-i18n-aria / data-i18n-title (attributes) under root.
export function translateStatic(root = document) {
  root.querySelectorAll('[data-i18n]').forEach((el) => (el.textContent = t(el.dataset.i18n)));
  root.querySelectorAll('[data-i18n-aria]').forEach((el) => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
  root.querySelectorAll('[data-i18n-title]').forEach((el) => el.setAttribute('title', t(el.dataset.i18nTitle)));
}

const MESSAGES = {
  en: {
    'app.name': 'Design Library',
    'nav.primary': 'Primary',
    'nav.designs': 'Designs',
    'nav.guide': 'Guide',
    'nav.theme': 'Toggle dark mode',
    'nav.language': 'Language',

    'toast.copied': 'Copied to clipboard',
    'toast.copiedValue': 'Copied {value}',
    'toast.designCopied': 'DESIGN.md copied',
    'toast.pathCopied': 'Folder path copied',
    'toast.installCopied': 'Install command copied',
    'toast.contextCopied': 'Context copied',
    'toast.contextUrlCopied': 'Context URL copied',
    'toast.promptCopied': 'Prompt copied',
    'toast.zipPreparing': 'Preparing the .zip…',
    'toast.libraryPreparing': 'Preparing the library .zip…',
    'toast.downloaded': '{name} downloaded',
    'toast.failed': 'Could not finish: {message}',

    'mode.light': 'Light',
    'mode.dark': 'Dark',
    'tags.bothModes': 'Light + dark · {mode} first',
    'tags.oneMode': '{mode} only',

    'gallery.eyebrow': ({ count }) => `Local library · ${count} design${count === 1 ? '' : 's'}`,
    'gallery.title': 'Design systems, ready for your next project.',
    'gallery.lede':
      'Each design ships a <code>DESIGN.md</code> your AI agent can follow, drop-in <code>tokens.css</code> and <code>components.css</code>, and a live demo rendered from the same tokens. Install one into a project for your coding agents, or lend it as context to refactor an existing app.',
    'gallery.downloadLibrary': 'Download library (.zip)',
    'gallery.search': 'Search by name, color, tag…',
    'gallery.searchLabel': 'Search designs',
    'gallery.filterLabel': 'Filter designs',
    'gallery.all': 'All',
    'gallery.count': '{shown} of {total}',
    'gallery.empty': 'No designs yet. Create the first one with <code>npm run new -- my-design</code>.',
    'gallery.noMatch': 'No designs match “{query}”.',
    'gallery.unreadable': 'Some folders could not be read.',
    'gallery.noDemo': 'No demo.html yet',

    'detail.notFound': 'Design “{slug}” was not found. <a href="#/">Back to the library</a>',
    'detail.breadcrumb': 'Breadcrumb',
    'detail.edition': '{edition} edition',
    'detail.basedOn': 'based on {name}',
    'detail.system': 'Design system',
    'detail.copyDesign': 'Copy DESIGN.md',
    'detail.downloadZip': 'Download .zip',
    'detail.openDemo': 'Open demo',
    'detail.copyPath': 'Copy folder path',
    'detail.copyValue': 'Copy {value}',
    'detail.liveDemo': 'Live demo',
    'detail.demoFallback': 'Rendered from this system’s tokens',
    'detail.app': 'App',
    'detail.kit': 'UI kit',
    'detail.desktop': 'Desktop',
    'detail.tablet': 'Tablet',
    'detail.mobile': 'Mobile',
    'detail.reload': 'Reload demo',
    'detail.noDemo': 'Add a demo.html to this design to preview it here.',
    'detail.demoTitle': '{name} demo',
    'detail.colorEyebrow': 'Color',
    'detail.colorTitle': 'Roles in <span id="mode-label">{mode}</span> mode',
    'detail.colorLede': 'Contrast is computed from the front matter. Switch modes in the preview toolbar. Click any swatch to copy it.',
    'detail.noRoles': 'No color roles in the front matter.',
    'detail.linesFocus': 'Lines &amp; focus',
    'detail.chartSeries': 'Chart series',
    'detail.extras': 'System extras',
    'detail.typeEyebrow': 'Typography',
    'detail.typeScale': 'Type scale',
    'detail.noType': 'No type scale in the front matter.',
    'detail.pangram': 'Sphinx of black quartz, judge my vow',
    'detail.shapeEyebrow': 'Shape, space &amp; motion',
    'detail.shapeTitle': 'The details',
    'detail.radius': 'Radius',
    'detail.elevation': 'Elevation · {mode}',
    'detail.spacing': 'Spacing',
    'detail.motion': 'Motion',
    'detail.filesEyebrow': 'The files',
    'detail.filesTitle': 'Everything the bundle carries',
    'detail.filesLabel': 'Files',
    'detail.designSource': 'DESIGN.md source',
    'detail.copy': 'Copy',
    'detail.download': 'Download',
    'detail.loading': 'Loading…',
    'detail.noFile': 'This design has no such file.',
    'detail.loadFailed': 'Could not load {url}: {message}',
    'detail.frontMatter': 'Front matter (machine-readable tokens)',
    'detail.more': 'More designs',
    'detail.previous': '← Previous',
    'detail.next': 'Next →',

    'agents.eyebrow': 'Coding agents',
    'agents.title': 'Install it, or lend it as context',
    'agents.lede': 'Install makes this design the rules of a project. Context lets an agent refactor an existing app toward it without adding files.',
    'agents.installTitle': 'Install into a project',
    'agents.installText':
      'Makes {name} the rules of a project: <code>design/</code> gets DESIGN.md, tokens.css and components.css; agents get a skill and a managed block in <code>AGENTS.md</code>; a lockfile keeps update and uninstall safe.',
    'agents.project': 'Project folder',
    'agents.projectPlaceholder': 'C:\\path\\to\\your-app or ../my-app',
    'agents.agents': 'Agents',
    'agents.copyCommand': 'Copy command',
    'agents.noAgent': 'Choose at least one agent.',
    'agents.noteLibrary':
      'Run it from any terminal. To update or remove it later, use <code>update</code> or <code>uninstall</code> in place of <code>install</code> and the design name, with the same <code>--to</code>. Files you edited are kept; add <code>--dry-run</code> to preview.',
    'agents.noteBundle': 'Unzip the bundle and run this inside its folder (Node 18+). Later, use <code>update</code> or <code>uninstall</code> with the same <code>--to</code>.',
    'agents.contextTitle': 'Context only',
    'agents.contextText':
      "For apps that already exist: one self-contained <code>context.md</code> with a refactor brief, the color roles, type, motion, the component index and Do / Don't. Nothing is added to the project.",
    'agents.copyContext': 'Copy context',
    'agents.copyUrl': 'Copy URL',
    'agents.prompt': 'Starter prompt',
    'agents.copyPrompt': 'Copy prompt',
    'agents.contextNote':
      'Paste the context into any chat, or give the URL to an agent that can fetch pages. <a href="llms.txt" target="_blank" rel="noopener">llms.txt</a> lists every design.',
    'agents.promptText': ({ name }) =>
      `Refactor <screen or app> toward the ${name} design. Follow the refactor brief in the attached context: map the current styles to its color roles, translate the tokens into this app's styling stack, restyle components from the recipes, and keep behavior unchanged. Finish with the old value → role mapping.`,

    'guide.title': 'Guide',
    'boot.failed': 'Could not load the design registry ({message}).<br />Start the library with <code>npm start</code> and open the URL it prints.',
  },

  es: {
    'app.name': 'Design Library',
    'nav.primary': 'Principal',
    'nav.designs': 'Diseños',
    'nav.guide': 'Guía',
    'nav.theme': 'Cambiar modo oscuro',
    'nav.language': 'Idioma',

    'toast.copied': 'Copiado al portapapeles',
    'toast.copiedValue': '{value} copiado',
    'toast.designCopied': 'DESIGN.md copiado',
    'toast.pathCopied': 'Ruta de la carpeta copiada',
    'toast.installCopied': 'Comando de instalación copiado',
    'toast.contextCopied': 'Contexto copiado',
    'toast.contextUrlCopied': 'URL del contexto copiada',
    'toast.promptCopied': 'Prompt copiado',
    'toast.zipPreparing': 'Preparando el .zip…',
    'toast.libraryPreparing': 'Preparando el .zip de la librería…',
    'toast.downloaded': '{name} descargado',
    'toast.failed': 'No se pudo completar: {message}',

    'mode.light': 'Claro',
    'mode.dark': 'Oscuro',
    'tags.bothModes': 'Claro + oscuro · primero {mode}',
    'tags.oneMode': 'Solo {mode}',

    'gallery.eyebrow': ({ count }) => `Librería local · ${count} diseño${count === 1 ? '' : 's'}`,
    'gallery.title': 'Sistemas de diseño, listos para tu próximo proyecto.',
    'gallery.lede':
      'Cada diseño trae un <code>DESIGN.md</code> que tu agente de IA puede seguir, <code>tokens.css</code> y <code>components.css</code> listos para usar, y una demo en vivo hecha con esos mismos tokens. Instálalo en un proyecto para tus agentes de código, o préstalo como contexto para refactorizar una app existente.',
    'gallery.downloadLibrary': 'Descargar librería (.zip)',
    'gallery.search': 'Buscar por nombre, color, etiqueta…',
    'gallery.searchLabel': 'Buscar diseños',
    'gallery.filterLabel': 'Filtrar diseños',
    'gallery.all': 'Todos',
    'gallery.count': '{shown} de {total}',
    'gallery.empty': 'Aún no hay diseños. Crea el primero con <code>npm run new -- my-design</code>.',
    'gallery.noMatch': 'Ningún diseño coincide con “{query}”.',
    'gallery.unreadable': 'No se pudieron leer algunas carpetas.',
    'gallery.noDemo': 'Todavía sin demo.html',

    'detail.notFound': 'No se encontró el diseño “{slug}”. <a href="#/">Volver a la librería</a>',
    'detail.breadcrumb': 'Ruta de navegación',
    'detail.edition': 'Edición {edition}',
    'detail.basedOn': 'basado en {name}',
    'detail.system': 'Sistema de diseño',
    'detail.copyDesign': 'Copiar DESIGN.md',
    'detail.downloadZip': 'Descargar .zip',
    'detail.openDemo': 'Abrir demo',
    'detail.copyPath': 'Copiar ruta de la carpeta',
    'detail.copyValue': 'Copiar {value}',
    'detail.liveDemo': 'Demo en vivo',
    'detail.demoFallback': 'Hecha con los tokens de este sistema',
    'detail.app': 'App',
    'detail.kit': 'Kit de UI',
    'detail.desktop': 'Escritorio',
    'detail.tablet': 'Tableta',
    'detail.mobile': 'Móvil',
    'detail.reload': 'Recargar demo',
    'detail.noDemo': 'Agrega un demo.html a este diseño para previsualizarlo aquí.',
    'detail.demoTitle': 'Demo de {name}',
    'detail.colorEyebrow': 'Color',
    'detail.colorTitle': 'Roles en modo <span id="mode-label">{mode}</span>',
    'detail.colorLede': 'El contraste se calcula a partir del front matter. Cambia de modo en la barra de la vista previa. Haz clic en cualquier muestra para copiarla.',
    'detail.noRoles': 'El front matter no tiene roles de color.',
    'detail.linesFocus': 'Líneas y foco',
    'detail.chartSeries': 'Series de gráficos',
    'detail.extras': 'Extras del sistema',
    'detail.typeEyebrow': 'Tipografía',
    'detail.typeScale': 'Escala tipográfica',
    'detail.noType': 'El front matter no tiene escala tipográfica.',
    'detail.pangram': 'El veloz murciélago hindú comía feliz cardillo y kiwi',
    'detail.shapeEyebrow': 'Forma, espacio y movimiento',
    'detail.shapeTitle': 'Los detalles',
    'detail.radius': 'Radios',
    'detail.elevation': 'Elevación · {mode}',
    'detail.spacing': 'Espaciado',
    'detail.motion': 'Movimiento',
    'detail.filesEyebrow': 'Los archivos',
    'detail.filesTitle': 'Todo lo que lleva el paquete',
    'detail.filesLabel': 'Archivos',
    'detail.designSource': 'DESIGN.md (fuente)',
    'detail.copy': 'Copiar',
    'detail.download': 'Descargar',
    'detail.loading': 'Cargando…',
    'detail.noFile': 'Este diseño no tiene ese archivo.',
    'detail.loadFailed': 'No se pudo cargar {url}: {message}',
    'detail.frontMatter': 'Front matter (tokens legibles por máquina)',
    'detail.more': 'Más diseños',
    'detail.previous': '← Anterior',
    'detail.next': 'Siguiente →',

    'agents.eyebrow': 'Agentes de código',
    'agents.title': 'Instálalo o préstalo como contexto',
    'agents.lede': 'Instalarlo convierte este diseño en las reglas de un proyecto. El contexto permite que un agente refactorice una app existente hacia él sin añadir archivos.',
    'agents.installTitle': 'Instalar en un proyecto',
    'agents.installText':
      'Convierte {name} en las reglas de un proyecto: <code>design/</code> recibe DESIGN.md, tokens.css y components.css; los agentes reciben un skill y un bloque gestionado en <code>AGENTS.md</code>; un lockfile permite actualizar y desinstalar sin riesgo.',
    'agents.project': 'Carpeta del proyecto',
    'agents.projectPlaceholder': 'C:\\ruta\\a\\tu-app o ../mi-app',
    'agents.agents': 'Agentes',
    'agents.copyCommand': 'Copiar comando',
    'agents.noAgent': 'Elige al menos un agente.',
    'agents.noteLibrary':
      'Ejecútalo desde cualquier terminal. Para actualizarlo o quitarlo después, usa <code>update</code> o <code>uninstall</code> en lugar de <code>install</code> y el nombre del diseño, con el mismo <code>--to</code>. Los archivos que editaste se conservan; añade <code>--dry-run</code> para previsualizar.',
    'agents.noteBundle': 'Descomprime el paquete y ejecuta esto dentro de su carpeta (Node 18+). Después, usa <code>update</code> o <code>uninstall</code> con el mismo <code>--to</code>.',
    'agents.contextTitle': 'Solo contexto',
    'agents.contextText':
      'Para apps que ya existen: un único <code>context.md</code> autosuficiente con una guía de refactor, los roles de color, tipografía, movimiento, el índice de componentes y el Do / Don’t. No se añade nada al proyecto.',
    'agents.copyContext': 'Copiar contexto',
    'agents.copyUrl': 'Copiar URL',
    'agents.prompt': 'Prompt inicial',
    'agents.copyPrompt': 'Copiar prompt',
    'agents.contextNote':
      'Pega el contexto en cualquier chat, o da la URL a un agente que pueda leer páginas. <a href="llms.txt" target="_blank" rel="noopener">llms.txt</a> lista todos los diseños. El contexto está en inglés.',
    'agents.promptText': ({ name }) =>
      `Refactoriza <pantalla o app> hacia el diseño ${name}. Sigue la guía de refactor del contexto adjunto: mapea los estilos actuales a sus roles de color, traduce los tokens al stack de estilos de esta app, cambia el estilo de los componentes según las recetas y no cambies el comportamiento. Termina con la tabla de valor anterior → rol.`,

    'guide.title': 'Guía',
    'boot.failed': 'No se pudo cargar el registro de diseños ({message}).<br />Inicia la librería con <code>npm start</code> y abre la URL que muestra.',
  },
};

// Facet chips come from front matter values (industry, aesthetic); family names stay as written.
const FACETS_ES = { finance: 'Finanzas', glass: 'Vidrio', editorial: 'Editorial', minimal: 'Minimalista', spatial: 'Espacial', neumorphism: 'Neumorfismo' };
export const facetLabel = (value, fallback) => (current === 'es' ? FACETS_ES[String(value).toLowerCase()] ?? fallback : fallback);

// Optional front matter block: i18n: { es: { description, demo } }.
export const metaText = (meta, key) => (current !== 'en' && meta?.i18n?.[current]?.[key]) || meta?.[key];
