// Todo el contenido del portafolio, en los dos idiomas.
export type Idioma = 'es' | 'en';

export const enlaces = {
  correo: 'loaisigager@gmail.com',
  github: 'https://github.com/loaisigager',
  linkedin: 'https://www.linkedin.com/in/german-lo%C3%A1isiga-medina-068500456',
  cv: {
    es: 'https://loaisigager.github.io/cv/CV_German_Loaisiga_Medina_ES.pdf',
    en: 'https://loaisigager.github.io/cv/CV_German_Loaisiga_Medina_EN.pdf',
  },
};

export const textos = {
  es: {
    titulo: 'German Loáisiga Medina · Desarrollador de software',
    descripcion: 'Desarrollo web, bases de datos, IA y automatización. Managua, Nicaragua, 100 % remoto.',
    saltar: 'Saltar al contenido',
    nav: { proyectos: 'Proyectos', rag: 'RAG por dentro', habilidades: 'Habilidades', certificados: 'Certificados', trayectoria: 'Trayectoria', contacto: 'Contacto' },
    otroIdioma: 'English',
    hero: {
      nombre: 'German Loáisiga Medina',
      l1: 'Desarrollador',
      l2: 'de software',
      areas: 'Desarrollo web · Bases de datos · IA · Automatización',
      texto: 'Construyo sistemas que se usan a diario: un ERP con punto de venta para una distribuidora de carnes y una automatización de auditorías con modelos de visión. Vengo de la electrónica y las redes, y pruebo lo que hago con casos reales.',
      cv: 'Descargar CV',
      ver: 'Ver proyectos',
      lugar: 'Managua, Nicaragua (UTC−6) · 100 % remoto · Disponibilidad inmediata',
      foto: 'Retrato de German Loáisiga Medina',
    },
    proyectos: {
      titulo: 'Proyectos',
      video: 'Ver video', caso: 'Caso de estudio', codigo: 'Código', privado: 'Código privado', publico: 'Código público',
      otros: 'También he construido',
    },
    rag: {
      titulo: 'Así trabaja el RAG por dentro',
      intro: 'El log de mi asistente SQL mientras responde. Elige una pregunta: las de seguimiento se entienden porque otro paso las reescribe con el contexto de la conversación.',
      pestanas: ['Total de res en 2024', '¿y en 2025?', 'Los 5 más vendidos'],
      repetir: 'Repetir',
      enWeb: 'En la web',
      nota: 'Log real, abreviado. Los datos son sintéticos.',
    },
    habilidades: { titulo: 'Habilidades' },
    actividad: {
      titulo: 'Commits en el ERP durante 2026',
      nota: 'Repositorio privado. Cada cuadro es un día.',
      menos: 'Menos', mas: 'Más', commits: 'commits', commit: 'commit',
    },
    cifras: [
      ['≈43.000', 'líneas de código en el ERP'],
      ['≈1.500', 'pruebas automatizadas'],
      ['6+', 'modelos de visión comparados'],
      ['529+ h', 'en 14 certificaciones'],
    ],
    certificados: { titulo: 'Certificados', ver: 'Ver certificado', verificar: 'Verificar', anterior: 'Certificado anterior', siguiente: 'Certificado siguiente', nota: 'nota' },
    trayectoria: { titulo: 'Trayectoria', trabajo: 'Trabajo', formacion: 'Formación' },
    contacto: {
      titulo: '¿Trabajamos juntos?',
      texto: 'Busco trabajo remoto por contrato en desarrollo web, bases de datos, automatización o evaluación de modelos de IA.',
      correo: 'Escribirme',
      idiomas: 'Español nativo. Inglés: lectura técnica avanzada, conversación principiante-intermedia.',
    },
    redes: { titulo: 'Enlaces de contacto', correo: 'Correo' },
    cerrar: 'Cerrar',
  },
  en: {
    titulo: 'German Loáisiga Medina · Software developer',
    descripcion: 'Web development, databases, AI and automation. Managua, Nicaragua, 100% remote.',
    saltar: 'Skip to content',
    nav: { proyectos: 'Projects', rag: 'Inside the RAG', habilidades: 'Skills', certificados: 'Certificates', trayectoria: 'Background', contacto: 'Contact' },
    otroIdioma: 'Español',
    hero: {
      nombre: 'German Loáisiga Medina',
      l1: 'Software',
      l2: 'developer',
      areas: 'Web development · Databases · AI · Automation',
      texto: 'I build systems that people use every day: an ERP with point of sale for a meat distributor, and a store audit automation with vision models. I come from electronics and networking, and I test my work against real cases.',
      cv: 'Download CV',
      ver: 'See projects',
      lugar: 'Managua, Nicaragua (UTC−6) · 100% remote · Available immediately',
      foto: 'Portrait of German Loáisiga Medina',
    },
    proyectos: {
      titulo: 'Projects',
      video: 'Watch video', caso: 'Case study', codigo: 'Code', privado: 'Private code', publico: 'Public code',
      otros: 'I have also built',
    },
    rag: {
      titulo: 'Inside the RAG at work',
      intro: 'The log of my SQL assistant while it answers. Pick a question: follow-ups work because a separate step rewrites them with the context of the conversation.',
      pestanas: ['Beef total in 2024', 'And in 2025?', 'Top 5 products'],
      repetir: 'Replay',
      enWeb: 'On the web page',
      nota: 'Real log, shortened. The app works in Spanish and the data is synthetic.',
    },
    habilidades: { titulo: 'Skills' },
    actividad: {
      titulo: 'ERP commits during 2026',
      nota: 'Private repository. Each square is one day.',
      menos: 'Less', mas: 'More', commits: 'commits', commit: 'commit',
    },
    cifras: [
      ['≈43,000', 'lines of code in the ERP'],
      ['≈1,500', 'automated tests'],
      ['6+', 'vision models compared'],
      ['529+ h', 'across 14 certifications'],
    ],
    certificados: { titulo: 'Certificates', ver: 'View certificate', verificar: 'Verify', anterior: 'Previous certificate', siguiente: 'Next certificate', nota: 'grade' },
    trayectoria: { titulo: 'Background', trabajo: 'Work', formacion: 'Education' },
    contacto: {
      titulo: 'Shall we work together?',
      texto: 'I am looking for remote contract work in web development, databases, automation or AI model evaluation.',
      correo: 'Email me',
      idiomas: 'Native Spanish. English: advanced technical reading, beginner-intermediate conversation.',
    },
    redes: { titulo: 'Contact links', correo: 'Email' },
    cerrar: 'Close',
  },
} as const;

type Texto = { es: string; en: string };
export interface Proyecto {
  id: string;
  nombre: Texto;
  texto: Texto;
  stack: string[];
  privado: boolean;
  portada?: Texto;
  // soloIngles: el video no tiene versión en español
  videos: { archivo: string; etiqueta: Texto; soloIngles?: boolean }[];
  enlace: string;
}

export const proyectos: Proyecto[] = [
  {
    id: 'erp',
    nombre: { es: 'ERP y punto de venta con chat de datos', en: 'ERP and point of sale with a data chat' },
    texto: {
      es: 'En uso diario en una distribuidora de carnes: facturación, inventario por lotes FIFO, kardex y analítica. Un chat convierte preguntas en SQL, con validador de solo SELECT y un rol de base de datos de solo lectura.',
      en: 'In daily use at a meat distributor: invoicing, FIFO lot inventory, stock ledger and analytics. A chat turns questions into SQL, with a SELECT-only validator and a read-only database role.',
    },
    stack: ['Laravel 13', 'Livewire', 'PostgreSQL', 'Pest'],
    privado: true,
    portada: { es: '/img/erp.webp', en: '/img/erp.webp' },
    videos: [
      { archivo: 'erp_recorrido', etiqueta: { es: 'Recorrido', en: 'Tour' } },
      { archivo: 'erp_ia', etiqueta: { es: 'IA en el ERP', en: 'AI in the ERP' } },
    ],
    enlace: 'https://github.com/loaisigager/erp-pos-caso-de-estudio',
  },
  {
    id: 'rag',
    nombre: { es: 'Asistente SQL con RAG', en: 'SQL assistant with RAG' },
    texto: {
      es: 'Preguntas en español que se convierten en SQL de solo lectura. FAISS busca ejemplos parecidos, un modelo reescribe las preguntas de seguimiento y otro paso genera la consulta. 51 pruebas en GitHub Actions.',
      en: 'Questions in Spanish become read-only SQL. FAISS finds similar examples, one model call rewrites follow-up questions and another generates the query. 51 tests on GitHub Actions.',
    },
    stack: ['Python', 'FAISS', 'Streamlit', 'Groq', 'SQLite'],
    privado: false,
    portada: { es: '/img/rag_es.webp', en: '/img/rag_en.webp' },
    videos: [{ archivo: 'rag', etiqueta: { es: 'Ver video', en: 'Watch video' } }],
    enlace: 'https://github.com/loaisigager/asistente-sql-rag',
  },
  {
    id: 'auditorias',
    nombre: { es: 'Auditorías de tiendas con IA de visión', en: 'Store audits with vision AI' },
    texto: {
      es: 'De las fotos a la encuesta llena: modelos de visión arman el borrador, reglas en Python lo validan, una persona revisa lo dudoso y un script llena la app del celular con adb + uiautomator, supervisado con scrcpy.',
      en: 'From photos to a finished survey: vision models write the draft, Python rules validate it, a person reviews what is doubtful and a script fills in the phone app with adb + uiautomator, supervised with scrcpy.',
    },
    stack: ['Python', 'OpenCV', 'Azure Blob', 'adb + uiautomator', 'scrcpy'],
    privado: true,
    portada: { es: '/img/auditorias_es.webp', en: '/img/auditorias_en.webp' },
    videos: [{ archivo: 'auditorias', etiqueta: { es: 'Ver video', en: 'Watch video' } }],
    enlace: 'https://github.com/loaisigager/auditorias-ia-caso-de-estudio',
  },
  {
    id: 'excel',
    nombre: { es: 'Copiloto de Excel con modelos abiertos', en: 'Excel copilot with open models' },
    texto: {
      es: 'Un chat junto a Excel: el modelo escribe código pandas, la app lo ensaya en memoria y nada cambia en la hoja hasta que una persona lo aprueba. 19 controles sin IA deciden si los datos se certifican, y queda registrado el valor original de cada celda que cambia.',
      en: 'A chat next to Excel: the model writes pandas code, the app dry-runs it in memory and nothing changes in the sheet until a person approves it. 19 checks with no AI decide whether the data is certified, and the original value of every changed cell is logged.',
    },
    stack: ['Python', 'pandas', 'xlwings', 'Flask', 'DeepSeek'],
    privado: true,
    portada: { es: '/img/excel_es.webp', en: '/img/excel_en.webp' },
    videos: [
      { archivo: 'excel_demo', etiqueta: { es: 'Demo', en: 'Demo' } },
      { archivo: 'excel_certificado', etiqueta: { es: 'Certificado', en: 'Certificate' } },
      { archivo: 'excel_tablas', etiqueta: { es: 'Cualquier tabla (en inglés)', en: 'Any table' }, soloIngles: true },
    ],
    enlace: 'https://github.com/loaisigager/copiloto-excel-caso-de-estudio',
  },
  {
    id: 'cloudflare',
    nombre: { es: 'Texto a SQL en Cloudflare', en: 'Text to SQL on Cloudflare' },
    texto: {
      es: 'La misma idea en el borde: Workers AI genera la consulta, KV guarda el esquema en caché y un filtro de solo lectura decide qué llega a D1. Cada respuesta muestra sus tokens y su costo.',
      en: 'The same idea at the edge: Workers AI writes the query, KV caches the schema and a read-only filter decides what reaches D1. Each answer shows its tokens and cost.',
    },
    stack: ['TypeScript', 'Next.js 16', 'Workers AI', 'D1', 'KV'],
    privado: false,
    videos: [],
    enlace: 'https://github.com/loaisigager/texto-a-sql-cloudflare',
  },
];

export const otros: { icono: string; color: string; nombre: Texto; texto: Texto; stack: string[] }[] = [
  {
    icono: 'siNextdotjs', color: '#5aa9ff', stack: ['Next.js', 'NextAuth', 'PostgreSQL', 'Vitest'],
    nombre: { es: 'Panel con autenticación segura', en: 'Dashboard with secure authentication' },
    texto: { es: 'Acceso con usuario o cuenta externa, validación con zod y protección CSRF.', en: 'Sign-in with a user or an external account, validation with zod and CSRF protection.' },
  },
  {
    icono: 'siOllama', color: '#f2b544', stack: ['llama.cpp', 'GGUF', 'Ollama'],
    nombre: { es: 'Modelos locales y OCR con visión', en: 'Local models and vision OCR' },
    texto: { es: 'Texto a SQL sin conexión ni costo de API, y PDF escaneados a Markdown con fórmulas.', en: 'Text to SQL with no connection or API cost, and scanned PDFs to Markdown with formulas.' },
  },
];

// [nombre, icono de simple-icons o sigla]
export const habilidades: { titulo: Texto; color: string; items: [string, string][] }[] = [
  {
    titulo: { es: 'WEB', en: 'WEB' }, color: '#5aa9ff',
    items: [['PHP', 'siPhp'], ['Laravel', 'siLaravel'], ['Livewire', 'siLivewire'], ['JavaScript', 'siJavascript'], ['TypeScript', 'siTypescript'], ['React', 'siReact'], ['Next.js', 'siNextdotjs'], ['Tailwind', 'siTailwindcss'], ['Alpine.js', 'siAlpinedotjs']],
  },
  {
    titulo: { es: 'DATOS', en: 'DATA' }, color: '#4cc38a',
    items: [['PostgreSQL', 'siPostgresql'], ['MySQL', 'siMysql'], ['SQLite', 'siSqlite'], ['D1 y KV', 'siCloudflare'], ['FAISS', 'Fa'], ['Excel', 'X']],
  },
  {
    titulo: { es: 'IA', en: 'AI' }, color: '#f2b544',
    items: [['Python', 'siPython'], ['Claude API', 'siClaude'], ['Groq', 'Gq'], ['Ollama', 'siOllama'], ['llama.cpp', 'Ll'], ['Workers AI', 'siCloudflareworkers'], ['OpenCV', 'siOpencv'], ['FastAPI', 'siFastapi'], ['Streamlit', 'siStreamlit']],
  },
  {
    titulo: { es: 'AUTOMATIZACIÓN', en: 'AUTOMATION' }, color: '#ef6b6b',
    items: [['adb', 'siAndroid'], ['scrcpy', 'Sc'], ['Linux', 'siLinux'], ['Git', 'siGit'], ['Actions', 'siGithubactions'], ['Nix', 'siNixos'], ['Pest', 'Pe'], ['pytest', 'siPytest'], ['Vitest', 'siVitest']],
  },
];

export const certificados: { id: string; nombre: Texto; emisor: string; anio: string; horas?: number; nota?: Texto; verificar?: string }[] = [
  { id: 'claude', nombre: { es: 'Building with the Claude API', en: 'Building with the Claude API' }, emisor: 'Anthropic Academy', anio: '2026', verificar: 'https://academy.claude.com/verify/30ae10d56b85a9d57b93257257d41346' },
  { id: 'react', nombre: { es: 'React Foundations', en: 'React Foundations' }, emisor: 'Vercel', anio: '2026' },
  { id: 'nextjs', nombre: { es: 'Next.js App Router Fundamentals', en: 'Next.js App Router Fundamentals' }, emisor: 'Vercel', anio: '2026' },
  { id: 'python', nombre: { es: 'Python', en: 'Python' }, emisor: 'Kaggle', anio: '2026' },
  { id: 'sql', nombre: { es: 'Advanced SQL', en: 'Advanced SQL' }, emisor: 'Kaggle', anio: '2026' },
  { id: 'infra', nombre: { es: 'Infraestructura de Red', en: 'Network Infrastructure' }, emisor: 'INATEC', anio: '2026', horas: 72 },
  { id: 'lan', nombre: { es: 'Servicio de Red de Área Local', en: 'Local Area Network Service' }, emisor: 'INATEC', anio: '2026', horas: 30 },
  { id: 'htmljs', nombre: { es: 'Desarrollo Web con HTML y JavaScript', en: 'Web Development with HTML and JavaScript' }, emisor: 'INATEC', anio: '2025', horas: 80 },
  { id: 'bd', nombre: { es: 'Diseño de Base de Datos', en: 'Database Design' }, emisor: 'INATEC', anio: '2024', horas: 188 },
  { id: 'php', nombre: { es: 'Programación Web con PHP y MySQL', en: 'Web Programming with PHP and MySQL' }, emisor: 'INATEC', anio: '2024', horas: 70 },
  { id: 'excelfin', nombre: { es: 'Excel Financiero', en: 'Financial Excel' }, emisor: 'INATEC', anio: '2022', horas: 50 },
  { id: 'excelav', nombre: { es: 'Excel Avanzado', en: 'Advanced Excel' }, emisor: 'INATEC', anio: '2022', horas: 50 },
  { id: 'exceltd', nombre: { es: 'Tablas Dinámicas en Excel', en: 'Excel Pivot Tables' }, emisor: 'INATEC', anio: '2021', horas: 30 },
  { id: 'slim', nombre: { es: 'Técnico en Redes de Datos', en: 'Data Network Technician' }, emisor: 'Fundación Carlos Slim', anio: '2016', horas: 61, nota: { es: '9,77', en: '9.77' } },
];

export const trayectoria: { tipo: 'trabajo' | 'formacion'; fecha: Texto; nombre: Texto; lugar: Texto; texto: Texto }[] = [
  {
    tipo: 'trabajo', fecha: { es: '2026 – hoy', en: '2026 – today' },
    nombre: { es: 'Analista de Auditorías y Automatización con IA', en: 'Audit Analyst and AI Automation' },
    lugar: { es: 'Consultora de investigación de mercados · teletrabajo', en: 'Market research consultancy · remote' },
    texto: { es: 'Automaticé el flujo completo de las auditorías que reviso: ≈6.400 líneas de Python, de la descarga de fotos al llenado de la encuesta.', en: 'I automated the whole flow of the audits I review: ≈6,400 lines of Python, from downloading photos to filling in the survey.' },
  },
  {
    tipo: 'formacion', fecha: { es: '2026 – 2027', en: '2026 – 2027' },
    nombre: { es: 'Analista de Datos Avanzado', en: 'Advanced Data Analyst' },
    lugar: { es: 'En curso · ≈210 h', en: 'In progress · ≈210 h' },
    texto: { es: 'SQL, Python, estadística, Excel 365 y Power Query.', en: 'SQL, Python, statistics, Excel 365 and Power Query.' },
  },
  {
    tipo: 'trabajo', fecha: { es: '2024 – hoy', en: '2024 – today' },
    nombre: { es: 'Desarrollador de Software', en: 'Software Developer' },
    lugar: { es: 'Freelance · aplicaciones de gestión', en: 'Freelance · business applications' },
    texto: { es: 'ERP y punto de venta para una distribuidora de carnes, con chat de SQL, analítica y pruebas automatizadas.', en: 'ERP and point of sale for a meat distributor, with an SQL chat, analytics and automated tests.' },
  },
  {
    tipo: 'trabajo', fecha: { es: '2021 – 2023', en: '2021 – 2023' },
    nombre: { es: 'Programador de Rutas', en: 'Route Planner' },
    lugar: { es: 'DICEGSA', en: 'DICEGSA' },
    texto: { es: 'Reportes y control de datos de despachos en Excel y Microsoft Dynamics ERP.', en: 'Reporting and dispatch data control in Excel and Microsoft Dynamics ERP.' },
  },
  {
    tipo: 'trabajo', fecha: { es: '2018 – 2019', en: '2018 – 2019' },
    nombre: { es: 'Técnico de Soporte IT', en: 'IT Support Technician' },
    lugar: { es: 'Autonica S.A.', en: 'Autonica S.A.' },
    texto: { es: 'Soporte presencial y remoto: equipos, sistemas, accesos y red.', en: 'On-site and remote support: equipment, systems, access and network.' },
  },
  {
    tipo: 'trabajo', fecha: { es: '2013 – 2018', en: '2013 – 2018' },
    nombre: { es: 'Telecomunicaciones y seguridad electrónica', en: 'Telecommunications and electronic security' },
    lugar: { es: 'G4S Nicaragua · Ultranic · Servytel', en: 'G4S Nicaragua · Ultranic · Servytel' },
    texto: { es: 'Cableado estructurado, redes LAN y control de acceso. En G4S, también como supervisor.', en: 'Structured cabling, LAN networks and access control. At G4S, also as a supervisor.' },
  },
  {
    tipo: 'formacion', fecha: { es: 'hasta 2014', en: 'until 2014' },
    nombre: { es: 'Ingeniería Electrónica', en: 'Electronic Engineering' },
    lugar: { es: 'Universidad Nacional de Ingeniería (UNI)', en: 'Universidad Nacional de Ingeniería (UNI)' },
    texto: { es: 'Cursada hasta 5.º año, sin título.', en: 'Studied up to the 5th year, no degree.' },
  },
];
