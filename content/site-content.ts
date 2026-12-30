export const locales = ["es", "en"] as const;

export type Locale = (typeof locales)[number];

export type PracticeIconKind = "markets" | "competition" | "tax" | "minerals" | "legislation" | "fdi" | "esg";
type PracticeArea = { title: string; description: string; icon: PracticeIconKind };
type ProductArea = { title: string; products: string[]; accent: "yellow" | "green" | "cyan" | "magenta" };
type PersonDetail = { body: string; verified: boolean };
type PersonPortrait = {
  src: string | null;
  alt: string | null;
  width: number;
  height: number;
  verified: boolean;
  temporary: boolean;
  approvedForProduction: boolean;
  sourceUrl: string | null;
};
export type TeamMember = {
  name: string;
  role: string;
  portrait: PersonPortrait;
  details: PersonDetail[];
};

export type NewsVideo = { embedUrl: string; title: string; fallbackHref: string; fallbackLabel: string; credit: string };
export type NewsItem = {
  date: string;
  title: string;
  summary: string;
  href?: string;
  links?: { label: string; href: string }[];
  video?: NewsVideo;
};

export const contactEmail = "jvalverde@paribus.cl";

export const PRODUCT_NAME = "Atlas Económico Regional";
export const PRODUCT_LOGIN_URL = "https://atlas.oep-chile.com/";

export const regionalAtlasCopy = {
  es: {
    label: "Nuevo",
    tagline: "Conoce tu región en todas sus dimensiones: economía, inversión, sociedad y medio ambiente.",
    description: "Explora la economía, la inversión y los permisos, la sociedad y el medio ambiente de cada región de Chile.",
    login: "Ingresar",
    contactPrompt: "¿Tu institución quiere acceso?",
    contact: "Contáctanos",
  },
  en: {
    label: "New",
    tagline: "Get to know your region across every dimension: economy, investment, society and the environment.",
    description: "Explore the economy, investment and permitting, society and the environment in each Chilean region.",
    login: "Sign in",
    contactPrompt: "Does your institution want access?",
    contact: "Contact us",
  },
} satisfies Record<Locale, Record<string, string>>;

export type SiteContent = {
  locale: Locale;
  metadata: { title: string; description: string; ogTitle: string };
  accessibility: {
    skip: string;
    mainNav: string;
    menuOpen: string;
    menuClose: string;
    home: string;
  };
  nav: Array<{ label: string; href: string }>;
  languageLabel: string;
  hero: {
    descriptor: string;
    title: string;
    body: string;
    primaryCta: string;
    secondaryCta: string;
  };
  statement: { title: string; body: string };
  practices: { title: string; items: PracticeArea[] };
  productAreas: { title: string; areas: ProductArea[] };
  productAreasIntro: string;
  productAreasLink: string;
  teamLabel: string;
  founder: TeamMember;
  associates: TeamMember[];
  contact: {
    title: string;
    body: string;
    emailCta: string;
  };
  footer: { descriptor: string; location: string };
  news: { title: string; intro: string; empty: string; items: NewsItem[] };
};

export const siteContent: Record<Locale, SiteContent> = {
  es: {
    locale: "es",
    metadata: {
      title: "Paribus | Consultoría económica, financiera y regulatoria",
      ogTitle: "Rigor para decisiones complejas.",
      description:
        "Consultoría económica, financiera y regulatoria para organizaciones que enfrentan decisiones de alta complejidad.",
    },
    accessibility: {
      skip: "Saltar al contenido",
      mainNav: "Navegación principal",
      menuOpen: "Abrir menú",
      menuClose: "Cerrar menú",
      home: "Paribus — Inicio",
    },
    nav: [
      { label: "Áreas de práctica", href: "#areas" },
      { label: "Expertise y productos", href: "/expertise" },
      { label: "Equipo", href: "#equipo" },
      { label: "Noticias", href: "/news" },
      { label: "Contacto", href: "#contacto" },
    ],
    languageLabel: "Cambiar idioma a inglés",
    hero: {
      descriptor: "Consultoría económica, financiera y regulatoria",
      title: "Paribus. Rigor para decisiones complejas.",
      body: "Estructuramos problemas complejos, evaluamos escenarios y traducimos evidencia técnica en implicancias concretas.",
      primaryCta: "Áreas de práctica",
      secondaryCta: "Conversemos",
    },
    statement: {
      title: "Porque en la práctica, no todo permanece constante.",
      body: "Combinamos economía, finanzas y análisis regulatorio para estructurar problemas complejos, ordenar la evidencia, evaluar escenarios y traducir el análisis en implicancias concretas para la decisión.",
    },
    practices: {
      title: "Áreas de práctica",
      items: [
        {
          title: "Economía aplicada y modelamiento de mercados",
          description:
            "Análisis económico aplicado y modelamiento de mercados para comprender incentivos, escenarios y efectos sobre empresas e instituciones.",
          icon: "markets",
        },
        {
          title: "Libre competencia, litigios y arbitrajes",
          description:
            "Análisis económico para procesos de libre competencia, litigios y arbitrajes, ante autoridades, tribunales y contrapartes.",
          icon: "competition",
        },
        {
          title: "Tributación y finanzas públicas",
          description:
            "Evaluación y diseño de política tributaria y fiscal, incluyendo estimación de impactos y análisis de financiamiento público.",
          icon: "tax",
        },
        {
          title: "Economía de minerales y evaluación de proyectos",
          description:
            "Economía de minerales y evaluación de proyectos, desde tributación y royalty hasta cadenas de valor y transición energética.",
          icon: "minerals",
        },
        {
          title: "Regulación económica y análisis legislativo",
          description:
            "Análisis económico-regulatorio y legislativo para anticipar, evaluar y responder a cambios en marcos normativos y sectores regulados.",
          icon: "legislation",
        },
        {
          title: "Fomento y atracción de FDI",
          description:
            "Estrategias de fomento y atracción de inversión extranjera directa, incluyendo análisis de competitividad, incentivos y posicionamiento de proyectos ante inversionistas.",
          icon: "fdi",
        },
        {
          title: "Economía ambiental y finanzas sostenibles",
          description:
            "Análisis económico ambiental y de finanzas sostenibles, incluyendo valoración de externalidades, riesgos climáticos y estructuración de instrumentos de financiamiento verde.",
          icon: "esg",
        },
      ],
    },
    productAreas: {
      title: "Áreas de expertise y productos",
      areas: [
        { title: "Regulación y Políticas Públicas", accent: "yellow", products: ["Evaluación de impacto regulatorio", "Estrategia regulatoria", "Benchmark de políticas públicas", "Revisión de inversión en riesgo", "Position paper técnico", "Due diligence regulatoria", "Preparación para permisos e inversión", "Preparación de operaciones ante la FNE", "Preparación en gobernanza digital"] },
        { title: "Análisis Económico", accent: "green", products: ["Perspectiva macroeconómica y país", "Modelación y proyección de mercados", "Revisión de competitividad sectorial", "Evaluación de impacto fiscal", "Análisis costo-beneficio", "Revisión de capital natural y riesgos"] },
        { title: "Minería y minerales críticos", accent: "cyan", products: ["Revisión del régimen fiscal minero", "Perspectiva de mercados de minerales", "Estrategia de minerales críticos", "Revisión de la cadena de valor minera", "Evaluación de proyectos mineros"] },
        { title: "Tributación y valorización", accent: "magenta", products: ["Valorización para precios de transferencia", "Valorización tributaria", "Tasación para impuesto territorial", "Informe de impacto tributario"] },
      ],
    },
    productAreasIntro: "Conectamos nuestras áreas de expertise con soluciones concretas para decisiones económicas, financieras y regulatorias complejas.",
    productAreasLink: "Ver expertise y productos",
    teamLabel: "Equipo",
    founder: {
      name: "Jorge Valverde Carbonell",
      role: "Fundador",
      portrait: {
        src: "/images/jorge-valverde-cutout.png",
        width: 576,
        height: 576,
        alt: "Retrato de Jorge Valverde Carbonell",
        verified: true,
        temporary: false,
        approvedForProduction: true,
        sourceUrl: null,
      },
      details: [
        {
          body: "Jorge Valverde-Carbonell es doctor en Economía por la Universidad de Maastricht y el UNU-MERIT (Países Bajos) y magíster en Análisis Económico de la Universidad de Chile. Cuenta con más de 15 años como consultor económico senior, ha asesorado a los principales organismos multilaterales —el Banco Interamericano de Desarrollo (BID), la CEPAL, la OCDE, la UNCTAD y el Banco de Desarrollo de América Latina (CAF)—, a ministerios y organismos de gobierno, y a empresas e instituciones líderes como Codelco y Déficit Cero de la Cámara Chilena de la Construcción.",
          verified: true,
        },
        {
          body: "Sus trabajos abarcan un espectro amplio de materias: competitividad y desarrollo productivo, tributación minera y royalty, transición energética y minerales críticos, cadenas globales de valor, política fiscal y financiamiento de la vivienda, entre otras.",
          verified: true,
        },
        {
          body: "A ello suma una perspectiva única de policymaker, ya que fue Asesor Económico Senior en el Ministerio de Hacienda de Chile, lo que le permite traducir análisis técnicos complejos en recomendaciones concretas de política y estrategia para la alta dirección.",
          verified: true,
        },
      ],
    },
    associates: [
      {
        name: "Alexis Salazar",
        role: "Consultor asociado",
        portrait: {
          src: "/images/alexis-salazar-cutout.png",
          width: 576,
          height: 576,
          alt: "Retrato de Alexis Salazar",
          verified: true,
          temporary: false,
          approvedForProduction: true,
          sourceUrl: null,
        },
        details: [
          {
            body: "Doctor (c) en Economía por Maastricht University y UNU-MERIT. Economista y Magíster en Economía por la Universidad de Chile, con un Magíster en Regulación y Mercados de la Competencia de la Barcelona School of Economics.",
            verified: true,
          },
          {
            body: "Cuenta con más de doce años de experiencia en consultoría económica, litigios y arbitraje, y libre competencia, asesorando a empresas y estudios jurídicos en Chile y Europa. Fue Coordinador Económico Anticarteles en la FNE y trabajó en Compass Lexecon (Bruselas) y Butelmann Consultores. Es socio fundador de SG Economics y docente de postgrado en la Universidad Adolfo Ibáñez.",
            verified: true,
          },
        ],
      },
      {
        name: "Sofía Aroca",
        role: "Consultora asociada",
        portrait: {
          src: "/images/sofia-aroca-cutout.png",
          width: 576,
          height: 576,
          alt: "Retrato de Sofía Aroca",
          verified: true,
          temporary: false,
          approvedForProduction: true,
          sourceUrl: null,
        },
        details: [
          {
            body: "Sofía Aroca es economista de la Universidad de Chile, con un MSc en Environment and Development de la London School of Economics, becaria Chevening. Trabaja en el cruce entre economía, naturaleza y biodiversidad, ayudando a que el valor de los ecosistemas se vuelva parte de las decisiones económicas y financieras de empresas, fondos y organismos públicos.",
            verified: true,
          },
          {
            body: "Ha trabajado con el Centro de Medio Ambiente de SOFOFA, con el Fondo Naturaleza Chile y con WWF en el estudio de instrumentos de financiamiento para la conservación. Ha realizado estudios de impacto económico regional para el Puerto de Valparaíso, Colún y Hyst.",
            verified: true,
          },
          {
            body: "También ha trabajado en el Ministerio de Hacienda, donde fue Secretaria Técnica del Comité de Capital Natural, por lo que recibió el Natural Capital Young Leaders Prize del Natural Capital Project de la Universidad de Stanford. Actualmente investiga la valoración del capital natural marino en el Grantham Research Institute de LSE.",
            verified: true,
          },
        ],
      },
      {
        name: "George Lambeth",
        role: "Consultor asociado",
        portrait: {
          src: "/images/george-lambeth-cutout.png",
          width: 576,
          height: 576,
          alt: "Retrato de George Lambeth",
          verified: true,
          temporary: false,
          approvedForProduction: true,
          sourceUrl: null,
        },
        details: [
          {
            body: "George Lambeth es abogado de la Universidad de Chile, LL.M. por UC Berkeley Law y candidato a Doctor en Derecho por la misma universidad, con formación de posgrado en análisis económico en la Facultad de Economía y Negocios de la Universidad de Chile.",
            verified: true,
          },
          {
            body: "Trabaja en la intersección entre regulación económica, derecho público económico, finanzas públicas, inversión, infraestructura y diseño institucional. Cuenta con más de diez años de experiencia en el sector público chileno, habiéndose desempeñado en el Ministerio de Hacienda, la Dirección de Presupuestos (Dipres) y la Fiscalía Nacional Económica (FNE), donde participó en el diseño, análisis e implementación de reformas regulatorias, financieras, presupuestarias y de libre competencia.",
            verified: true,
          },
          {
            body: "En el Ministerio de Hacienda fue asesor en materias de regulación económica, coordinación interministerial e inversión, participando en agendas de modernización regulatoria, permisos sectoriales, facilitación de proyectos estratégicos y coherencia institucional. Previamente, en la Dipres, trabajó en análisis de finanzas públicas, empresas del Estado, infraestructura y riesgos de implementación fiscal e institucional.",
            verified: true,
          },
          {
            body: "Fue director de Empresa Portuaria Valparaíso, donde participó en materias de gobierno corporativo, concesiones, continuidad operacional, riesgos contractuales y diseño competitivo de proyectos de expansión portuaria.",
            verified: true,
          },
        ],
      },
      {
        name: "Francisco Picón",
        role: "Consultor asociado",
        portrait: {
          src: "/images/francisco-picon-cutout.png",
          width: 576,
          height: 576,
          alt: "Retrato de Francisco Picón",
          verified: true,
          temporary: false,
          approvedForProduction: true,
          sourceUrl: null,
        },
        details: [
          {
            body: "Francisco Picón es abogado de la Pontificia Universidad Católica de Chile. Cuenta con un Magíster en Derecho Constitucional de la misma casa de estudios y un Diploma en Estrategias Políticas para Políticas Públicas de la Universidad de Chile. Actualmente reside en Inglaterra, donde cursa el Master of Public Policy en la Blavatnik School of Government de la Universidad de Oxford, como becario Luksic.",
            verified: true,
          },
          {
            body: "Ha trabajado buena parte de su carrera en el sector público. Fue Comisionado de Inversiones de InvestChile para el Golfo con base en Riad, Arabia Saudita, y antes jefe de gabinete y abogado senior de la misma agencia. En el sector privado se desempeñó como consultor senior de asuntos públicos en Extend, donde asesoró a empresas y asociaciones gremiales de industrias reguladas como farmacéutica, fintech y recursos naturales, en diseño regulatorio y estrategias de vinculación con el Congreso y el Ejecutivo.",
            verified: true,
          },
          {
            body: "Durante el último año ha asesorado a empresas, inversionistas y organismos públicos en materias regulatorias y de inversión extranjera, en sectores como minería, energía, desalación, hidrógeno verde e infraestructura digital.",
            verified: true,
          },
        ],
      },
      {
        name: "Sergio Henríquez",
        role: "Consultor externo",
        portrait: {
          src: "/images/sergio-henriquez-cutout.png",
          width: 576,
          height: 576,
          alt: "Retrato de Sergio Henríquez",
          verified: true,
          temporary: false,
          approvedForProduction: true,
          sourceUrl: null,
        },
        details: [
          {
            body: "Sergio Henríquez es abogado de la Universidad de Chile y Magíster en Derecho Tributario de la misma casa de estudios. Cuenta con más de 15 años de experiencia en materia tributaria, desarrollada tanto en el sector público como en el ejercicio privado.",
            verified: true,
          },
          {
            body: "Fue Director de Grandes Contribuyentes del Servicio de Impuestos Internos (SII), dirección encargada de la fiscalización de los principales grupos empresariales del país. Con anterioridad se desempeñó en el Ministerio de Hacienda como asesor y luego Coordinador de Política Tributaria y como Jefe de Gabinete de la Subsecretaría de Hacienda. También fue Jefe de Gabinete del Ministerio de Vivienda y Urbanismo.",
            verified: true,
          },
          {
            body: "En el ámbito privado ejerció como abogado tributario en Sapag y González y en Bofill Escobar Silva, y como Gerente Senior en KPMG, especializándose en tributación inmobiliaria e internacional. Actualmente es abogado Of Counsel en el estudio Valdés y Munita.",
            verified: true,
          },
          {
            body: "Ha sido, además, docente de cursos de postgrado en derecho tributario en la Universidad Adolfo Ibáñez y en la Pontificia Universidad Católica de Valparaíso.",
            verified: true,
          },
        ],
      },
      {
        name: "María Paz Sandoval",
        role: "Consultora asociada",
        portrait: {
          src: "/images/maria-paz-sandoval-cutout.png",
          width: 576,
          height: 576,
          alt: "Retrato de María Paz Sandoval",
          verified: true,
          temporary: false,
          approvedForProduction: true,
          sourceUrl: null,
        },
        details: [
          {
            body: "María Paz Sandoval Bravo es economista con un MP Digital, Technologies and Policy de la University College London (UCL) y candidata a doctora en el Centre for Doctoral Training en Ciberseguridad de la misma universidad. Cuenta con más de quince años de experiencia entre el sector público, el privado y organismos internacionales, con foco en la relación entre regulación, tecnología y decisiones de política pública. En el sector público trabajó en el Ministerio de Hacienda de Chile, participando en el diseño de la Estrategia Nacional de Educación Financiera.",
            verified: true,
          },
          {
            body: "Desde 2021 combina sus estudios doctorales con consultorías en el ámbito financiero, específicamente en materia regulatoria. En Londres ha sido investigadora en gobernanza de IA y ciberseguridad para el Home Office, la Policía de Londres y el Department for Science, Innovation and Technology a través de Responsible Artificial Intelligence UK (RAI UK-UKRI), con trabajos publicados en el Journal of Science Policy and Governance sobre deepfakes. Desde 2024 es miembro del Comité Asesor del Índice Latinoamericano de Inteligencia Artificial, del Centro Nacional de Inteligencia Artificial en Chile.",
            verified: true,
          },
        ],
      },
    ],
    contact: {
      title: "Conversemos.",
      body: "Si estás evaluando un problema económico, financiero o regulatorio, podemos conversar.",
      emailCta: "Escríbenos",
    },
    footer: {
      descriptor: "Consultoría económica, financiera y regulatoria",
      location: "Santiago, Chile",
    },
    news: {
      title: "Noticias",
      intro: "Publicaciones, participación en medios y novedades de Paribus.",
      empty: "Pronto publicaremos nuestras primeras noticias.",
      // Newest first. date is ISO (YYYY-MM-DD); href is optional (article URL or a PDF in public/news/).
      items: [
        {
          date: "2026-12-29",
          title: "El Mercurio: Los proyectos de inversión que inician su evaluación disminuyen, pese a montos récord de 2026",
          summary:
            "En Economía y Negocios, Jorge Valverde, fundador del Observatorio Económico de Permisos, advierte que la caída en el número de proyectos que ingresan al SEIA es preocupante, porque refleja un menor optimismo de los inversionistas sobre la economía y el marco regulatorio.",
          href: "/news/2026-12-29-el-mercurio-ingreso-proyectos-seia.pdf",
        },
        {
          date: "2026-12-24",
          title: "La Tercera: Los Bronces y su impacto en la agilización de permisos",
          summary:
            "En una columna de opinión, Jorge Valverde, director ejecutivo del Observatorio Económico de Permisos, sostiene que el caso Los Bronces muestra que el problema no fue la falta de exigencias previas, sino el cumplimiento posterior, y plantea tres condiciones para que las declaraciones juradas de la nueva Ley Marco de Autorizaciones Sectoriales funcionen: fiscalización efectiva, sanción oportuna y confianza según historial.",
          href: "https://www.latercera.com/opinion/noticia/los-bronces-y-su-impacto-en-la-agilizacion-de-permisos/",
        },
        {
          date: "2026-12-22",
          title: "El Mercurio: Expertos ven impacto acotado en crecimiento por la paralización de Los Bronces",
          summary:
            "En la cobertura de Economía y Negocios sobre la paralización temporal de Los Bronces, Jorge Valverde estima que un mes detenida implicaría unos US$ 184 millones en cobre no producido y cerca de US$ 60 millones menos de recaudación fiscal.",
          href: "/news/2026-12-22-el-mercurio-los-bronces-inversion-record.pdf",
        },
        {
          date: "2026-12-09",
          title: "CETEx (LSE): El proyecto de ley por El Niño, una oportunidad para pesquerías más resilientes",
          summary:
            "En un artículo para CETEx, de la London School of Economics, Sofía Aroca, junto a Wallis Greenslade y Franka Huhn, plantea que la flexibilización de las reglas de pesca ante El Niño costero debe proteger los peces juveniles y reproductores, apoyarse en pronósticos oceánicos y prever con anticipación el apoyo a los ingresos de las comunidades costeras. Artículo en inglés.",
          href: "https://cetex.org/news/chiles-forthcoming-el-nino-bill-presents-an-opportunity-to-build-more-resilient-fisheries/",
        },
        {
          date: "2026-11-27",
          title: "Diario Financiero: La receta de la OCDE que Chile no debería seguir",
          summary:
            "En una columna de opinión, Jorge Valverde cuestiona la idea de fundir y refinar el cobre en Chile para capturar más valor: el grueso de la renta se genera en la mina, y el camino es hacia atrás, desarrollando aquí las capacidades que la minería hoy compra afuera.",
          href: "https://www.df.cl/opinion/columnistas/la-receta-de-la-ocde-que-chile-no-deberia-seguir",
        },
        {
          date: "2026-11-03",
          title: "El estudio del OEP, citado en Radio Infinita",
          summary:
            "En el programa “Ahora es Cuando”, Francisco Vidal citó el estudio del Observatorio Económico de Permisos (OEP), creado, diseñado y desarrollado por Paribus, sobre la demora entre la aprobación ambiental (RCA) y la concreción de grandes inversiones. Nombró a Jorge Valverde y al OEP, y destacó que los proyectos aprobados asocian unos 120 mil empleos, con un rezago de 2 a 4 años.",
          links: [
            { label: "Sitio del OEP", href: "https://oep-chile.com" },
            { label: "Informe 2026-T3", href: "https://oep-chile.com/informes/2026-t3/" },
          ],
          video: {
            embedUrl: "https://www.youtube-nocookie.com/embed/2IPvrTZ6ix0?start=1222&end=1285",
            title: "Fragmento de Radio Infinita, programa Ahora es Cuando: Francisco Vidal cita el estudio del OEP",
            fallbackHref: "https://youtu.be/2IPvrTZ6ix0?t=1222",
            fallbackLabel: "Ver en YouTube",
            credit: "Fragmento: Radio Infinita, Ahora es Cuando, 3 nov 2026",
          },
        },
        {
          date: "2026-11-02",
          title: "El Mercurio: ¿Reactivación en 2027? El flujo de nuevas inversiones que desafía la gestión de la “permisología”",
          summary:
            "En el reportaje de Economía y Negocios, Jorge Valverde, fundador de Paribus y del Observatorio Económico de Permisos, analiza el ingreso de nuevos proyectos al sistema de evaluación ambiental y los plazos para que se traduzca en inversión efectiva.",
          href: "/news/2026-11-02-el-mercurio-permisologia-2027.pdf",
        },
        {
          date: "2026-10-22",
          title: "El Mostrador: El presupuesto ambiental 2027, un mal negocio para Chile",
          summary:
            "En una columna de opinión, Santiago Correa y Sofía Aroca advierten que el proyecto de Presupuesto 2027 debilita la capacidad del Estado para prevenir daños ambientales y fiscalizar, con un ahorro mínimo frente a sus costos de largo plazo.",
          href: "https://www.elmostrador.cl/noticias/opinion/columnas/2026/10/22/el-presupuesto-ambiental-2027-un-mal-negocio-para-chile/",
        },
        {
          date: "2026-10-15",
          title: "Diario Financiero: IVA cero a la vivienda, pan para hoy, hambre para mañana",
          summary:
            "En una columna de DF Tax, Sergio Henríquez y Jorge Valverde analizan los efectos de la exención temporal del IVA a la vivienda, sus límites para reducir precios y su costo fiscal.",
          href: "https://www.df.cl/opinion/columnistas/df-tax-iva-cero-a-la-vivienda-pan-para-hoy-hambre-para-manana",
        },
        {
          date: "2026-09-26",
          title: "El Mercurio: Jorge Valverde sobre el empleo que generará la inversión aprobada en 2026",
          summary:
            "En la cobertura sobre el récord de inversiones con aprobación ambiental, nuestro fundador estima que la demanda laboral de estos proyectos se notaría a fines de 2027, y con mayor seguridad a principios de 2028.",
          href: "/news/2026-09-26-el-mercurio-jorge-valverde.pdf",
        },
      ],
    },
  },
  en: {
    locale: "en",
    metadata: {
      title: "Paribus | Economic, financial and regulatory consulting",
      ogTitle: "Rigour for complex decisions.",
      description:
        "Economic, financial and regulatory consulting for organisations facing highly complex decisions.",
    },
    accessibility: {
      skip: "Skip to content",
      mainNav: "Primary navigation",
      menuOpen: "Open menu",
      menuClose: "Close menu",
      home: "Paribus — Home",
    },
    nav: [
      { label: "Areas of Practice", href: "#areas" },
      { label: "Expertise & products", href: "/expertise" },
      { label: "Team", href: "#equipo" },
      { label: "News", href: "/news" },
      { label: "Contact", href: "#contacto" },
    ],
    languageLabel: "Switch language to Spanish",
    hero: {
      descriptor: "Economic, financial and regulatory consulting",
      title: "Paribus. Rigour for complex decisions.",
      body: "We structure complex problems, assess scenarios and turn technical evidence into concrete implications.",
      primaryCta: "Areas of Practice",
      secondaryCta: "Contact",
    },
    statement: {
      title: "Because in practice, nothing stays constant.",
      body: "We combine economics, finance and regulatory analysis to structure complex problems, organise the evidence, assess scenarios and translate analysis into concrete implications for decision-making.",
    },
    practices: {
      title: "Areas of Practice",
      items: [
        {
          title: "Applied economics and market modelling",
          description:
            "Applied economic analysis and market modelling to understand incentives, scenarios and their effects on companies and institutions.",
          icon: "markets",
        },
        {
          title: "Competition, litigation and arbitration",
          description:
            "Economic analysis for competition proceedings, litigation and arbitration, before authorities, tribunals and counterparties.",
          icon: "competition",
        },
        {
          title: "Taxation and public finance",
          description:
            "Assessment and design of tax and fiscal policy, including impact estimation and public financing analysis.",
          icon: "tax",
        },
        {
          title: "Mineral economics and project evaluation",
          description:
            "Mineral economics and project evaluation, spanning taxation and royalties to value chains and the energy transition.",
          icon: "minerals",
        },
        {
          title: "Economic regulation and legislative analysis",
          description:
            "Economic and regulatory analysis, including legislative review, to anticipate, assess and respond to changes in regulatory frameworks and regulated sectors.",
          icon: "legislation",
        },
        {
          title: "FDI promotion and attraction",
          description:
            "Strategies to promote and attract foreign direct investment, including competitiveness analysis, incentive design and positioning of projects for investors.",
          icon: "fdi",
        },
        {
          title: "Environmental economics and sustainable finance",
          description:
            "Environmental economic analysis and sustainable finance, including externality valuation, climate risk assessment and the structuring of green financing instruments.",
          icon: "esg",
        },
      ],
    },
    productAreas: {
      title: "Expertise areas and products",
      areas: [
        { title: "Regulation and Public Policy", accent: "yellow", products: ["Regulatory Impact Assessment", "Regulatory Strategy", "Policy Benchmark", "Investment at Risk Review", "Technical Position Paper", "Regulatory Due Diligence", "Permitting & Investment Readiness", "FNE Transaction Readiness", "Digital Governance Readiness"] },
        { title: "Economic Analysis", accent: "green", products: ["Country & Macro Outlook", "Market Modelling & Forecast", "Sector Competitiveness Review", "Fiscal Impact Assessment", "Cost-Benefit Analysis", "Natural Capital & Risk Review"] },
        { title: "Mining and critical minerals", accent: "cyan", products: ["Mining Fiscal Regime Review", "Mineral Market Outlook", "Critical Minerals Strategy", "Mining Value Chain Review", "Mining Project Appraisal"] },
        { title: "Taxation and valuation", accent: "magenta", products: ["Transfer Pricing Valuation", "Tax Valuation", "Property Tax Appraisal", "Tax Impact Report"] },
      ],
    },
    productAreasIntro: "We connect our areas of expertise with concrete solutions for complex economic, financial and regulatory decisions.",
    productAreasLink: "Explore expertise and products",
    teamLabel: "Team",
    founder: {
      name: "Jorge Valverde Carbonell",
      role: "Founder",
      portrait: {
        src: "/images/jorge-valverde-cutout.png",
        width: 576,
        height: 576,
        alt: "Portrait of Jorge Valverde Carbonell",
        verified: true,
        temporary: false,
        approvedForProduction: true,
        sourceUrl: null,
      },
      details: [
        {
          body: "Jorge Valverde-Carbonell holds a PhD in Economics from Maastricht University and UNU-MERIT (Netherlands) and an MA in Economic Analysis from the University of Chile. He has more than 15 years of experience as a senior economic consultant, having advised leading multilateral organisations —the Inter-American Development Bank (IDB), ECLAC, the OECD, UNCTAD and the Development Bank of Latin America (CAF)—, government ministries and agencies, and leading companies and institutions such as Codelco and Déficit Cero at the Cámara Chilena de la Construcción.",
          verified: true,
        },
        {
          body: "His work spans a broad range of topics: competitiveness and productive development, mining taxation and royalties, energy transition and critical minerals, global value chains, fiscal policy and housing finance, among others.",
          verified: true,
        },
        {
          body: "He brings a distinctive policymaker perspective as well, having served as Senior Economic Advisor at Chile's Ministry of Finance, which allows him to translate complex technical analysis into concrete policy and strategy recommendations for senior leadership.",
          verified: true,
        },
      ],
    },
    associates: [
      {
        name: "Alexis Salazar",
        role: "Associate Consultant",
        portrait: {
          src: "/images/alexis-salazar-cutout.png",
          width: 576,
          height: 576,
          alt: "Portrait of Alexis Salazar",
          verified: true,
          temporary: false,
          approvedForProduction: true,
          sourceUrl: null,
        },
        details: [
          {
            body: "Doctoral candidate in Economics at Maastricht University and UNU-MERIT. Economist and MA in Economics from the University of Chile, with an MSc in Competition and Market Regulation from the Barcelona School of Economics.",
            verified: true,
          },
          {
            body: "He has over twelve years of experience across economic consulting, litigation and arbitration, and competition law, advising companies and law firms in Chile and Europe. He served as Anti-Cartel Economic Coordinator at Chile's competition authority (FNE) and worked at Compass Lexecon (Brussels) and Butelmann Consultores. He is a founding partner of SG Economics and teaches postgraduate courses at Universidad Adolfo Ibáñez.",
            verified: true,
          },
        ],
      },
      {
        name: "Sofía Aroca",
        role: "Associate Consultant",
        portrait: {
          src: "/images/sofia-aroca-cutout.png",
          width: 576,
          height: 576,
          alt: "Portrait of Sofía Aroca",
          verified: true,
          temporary: false,
          approvedForProduction: true,
          sourceUrl: null,
        },
        details: [
          {
            body: "Sofía Aroca is an economist from the Universidad de Chile, with an MSc in Environment and Development from the London School of Economics as a Chevening scholar. She works at the intersection of economics, nature and biodiversity, helping the value of ecosystems become part of the economic and financial decisions of companies, funds and public agencies.",
            verified: true,
          },
          {
            body: "She has worked with SOFOFA's Centre for the Environment, with Fondo Naturaleza Chile and with WWF studying financing instruments for conservation. She has carried out regional economic impact studies for the Port of Valparaíso, Colún and Hyst.",
            verified: true,
          },
          {
            body: "She has also worked at Chile's Ministry of Finance, where she was Technical Secretary of the Natural Capital Committee, for which she received the Natural Capital Young Leaders Prize from Stanford University's Natural Capital Project. She is currently researching the valuation of marine natural capital at LSE's Grantham Research Institute.",
            verified: true,
          },
        ],
      },
      {
        name: "George Lambeth",
        role: "Associate Consultant",
        portrait: {
          src: "/images/george-lambeth-cutout.png",
          width: 576,
          height: 576,
          alt: "Portrait of George Lambeth",
          verified: true,
          temporary: false,
          approvedForProduction: true,
          sourceUrl: null,
        },
        details: [
          {
            body: "George Lambeth is a lawyer from the Universidad de Chile, holds an LL.M. from UC Berkeley Law and is a doctoral candidate in Law at the same university, with postgraduate training in economic analysis at the Universidad de Chile's School of Economics and Business.",
            verified: true,
          },
          {
            body: "He works at the intersection of economic regulation, public economic law, public finance, investment, infrastructure and institutional design. He has more than ten years of experience in the Chilean public sector, having served at the Ministry of Finance, the Budget Office (Dipres) and the National Economic Prosecutor's Office (FNE), where he took part in the design, analysis and implementation of regulatory, financial, budgetary and competition reforms.",
            verified: true,
          },
          {
            body: "At the Ministry of Finance he advised on economic regulation, inter-ministerial coordination and investment, contributing to agendas on regulatory modernisation, sectoral permitting, the facilitation of strategic projects and institutional coherence. Previously, at Dipres, he worked on public finance analysis, state-owned enterprises, infrastructure and fiscal and institutional implementation risks.",
            verified: true,
          },
          {
            body: "He served as a director of Empresa Portuaria Valparaíso, where he worked on corporate governance, concessions, operational continuity, contractual risk and the competitive design of port expansion projects.",
            verified: true,
          },
        ],
      },
      {
        name: "Francisco Picón",
        role: "Associate Consultant",
        portrait: {
          src: "/images/francisco-picon-cutout.png",
          width: 576,
          height: 576,
          alt: "Portrait of Francisco Picón",
          verified: true,
          temporary: false,
          approvedForProduction: true,
          sourceUrl: null,
        },
        details: [
          {
            body: "Francisco Picón is a lawyer from the Pontificia Universidad Católica de Chile. He holds a Master's in Constitutional Law from the same university and a Diploma in Political Strategies for Public Policy from the Universidad de Chile. He currently lives in England, where he is reading for the Master of Public Policy at the University of Oxford's Blavatnik School of Government as a Luksic scholar.",
            verified: true,
          },
          {
            body: "He has spent much of his career in the public sector. He served as InvestChile's Investment Commissioner for the Gulf, based in Riyadh, Saudi Arabia, and previously as the agency's chief of staff and senior lawyer. In the private sector he was a senior public affairs consultant at Extend, advising companies and trade associations in regulated industries such as pharmaceuticals, fintech and natural resources on regulatory design and engagement strategies with Congress and the Executive.",
            verified: true,
          },
          {
            body: "Over the past year he has advised companies, investors and public agencies on regulatory and foreign investment matters in sectors such as mining, energy, desalination, green hydrogen and digital infrastructure.",
            verified: true,
          },
        ],
      },
      {
        name: "Sergio Henríquez",
        role: "External Consultant",
        portrait: {
          src: "/images/sergio-henriquez-cutout.png",
          width: 576,
          height: 576,
          alt: "Portrait of Sergio Henríquez",
          verified: true,
          temporary: false,
          approvedForProduction: true,
          sourceUrl: null,
        },
        details: [
          {
            body: "Sergio Henríquez is a lawyer from the Universidad de Chile and holds a Master's in Tax Law from the same university. He has more than 15 years of experience in tax matters, gained both in the public sector and in private practice.",
            verified: true,
          },
          {
            body: "He served as Director of Large Taxpayers at Chile's tax authority (SII), the division responsible for auditing the country's largest business groups. He previously worked at the Ministry of Finance as an adviser and later Coordinator of Tax Policy, and as Chief of Staff to the Deputy Ministry of Finance. He was also Chief of Staff at the Ministry of Housing and Urban Development.",
            verified: true,
          },
          {
            body: "In private practice he worked as a tax lawyer at Sapag y González and at Bofill Escobar Silva, and as a Senior Manager at KPMG, specialising in real estate and international taxation. He is currently Of Counsel at the firm Valdés y Munita.",
            verified: true,
          },
          {
            body: "He has also taught postgraduate courses in tax law at Universidad Adolfo Ibáñez and at the Pontificia Universidad Católica de Valparaíso.",
            verified: true,
          },
        ],
      },
      {
        name: "María Paz Sandoval",
        role: "Associate Consultant",
        portrait: {
          src: "/images/maria-paz-sandoval-cutout.png",
          width: 576,
          height: 576,
          alt: "Portrait of María Paz Sandoval",
          verified: true,
          temporary: false,
          approvedForProduction: true,
          sourceUrl: null,
        },
        details: [
          {
            body: "María Paz Sandoval Bravo is an economist with an MSc in Digital, Technologies and Policy from University College London (UCL) and a PhD candidate at UCL’s Centre for Doctoral Training in Cybersecurity. She has more than fifteen years of experience across the public sector, the private sector and international organisations, focused on the relationship between regulation, technology and public policy decisions. In the public sector she worked at Chile’s Ministry of Finance, helping design the National Financial Education Strategy.",
            verified: true,
          },
          {
            body: "Since 2021 she has combined her doctoral studies with consulting in the financial field, specifically on regulatory matters. In London she has been a researcher on AI governance and cybersecurity for the Home Office, the Metropolitan Police and the Department for Science, Innovation and Technology through Responsible Artificial Intelligence UK (RAI UK-UKRI), with work published in the Journal of Science Policy and Governance on deepfakes. Since 2024 she has been a member of the Advisory Committee of the Latin American Artificial Intelligence Index, of Chile’s National Center for Artificial Intelligence.",
            verified: true,
          },
        ],
      },
    ],
    contact: {
      title: "Let’s talk.",
      body: "If you are considering an economic, financial or regulatory problem, we can discuss it.",
      emailCta: "Email us",
    },
    footer: {
      descriptor: "Economic, financial and regulatory consulting",
      location: "Santiago, Chile",
    },
    news: {
      title: "News",
      intro: "Publications, media appearances and updates from Paribus.",
      empty: "Our first news items are coming soon.",
      items: [
        {
          date: "2026-12-29",
          title: "El Mercurio: fewer investment projects enter assessment, despite record amounts in 2026",
          summary:
            "In Economía y Negocios, Jorge Valverde, founder of the Observatorio Económico de Permisos, warns that the falling number of projects entering the environmental assessment system is worrying, as it reflects weaker investor optimism about the economy and the regulatory framework. Article in Spanish.",
          href: "/news/2026-12-29-el-mercurio-ingreso-proyectos-seia.pdf",
        },
        {
          date: "2026-12-24",
          title: "La Tercera: Los Bronces and its impact on faster permitting",
          summary:
            "In an opinion column, Jorge Valverde, executive director of the Observatorio Económico de Permisos, argues that the Los Bronces case shows the problem was not a lack of upfront requirements but later compliance, and sets out three conditions for the sworn declarations under Chile's new Framework Law on Sectoral Authorisations to work: effective enforcement, timely sanctions and trust based on track record. Article in Spanish.",
          href: "https://www.latercera.com/opinion/noticia/los-bronces-y-su-impacto-en-la-agilizacion-de-permisos/",
        },
        {
          date: "2026-12-22",
          title: "El Mercurio: experts see a limited growth impact from the Los Bronces shutdown",
          summary:
            "In Economía y Negocios coverage of the temporary shutdown of Los Bronces, Jorge Valverde estimates that a month-long halt would mean some US$ 184 million in unproduced copper and about US$ 60 million less in tax revenue. Article in Spanish.",
          href: "/news/2026-12-22-el-mercurio-los-bronces-inversion-record.pdf",
        },
        {
          date: "2026-12-09",
          title: "CETEx (LSE): Chile's forthcoming El Niño bill presents an opportunity to build more resilient fisheries",
          summary:
            "In a commentary for CETEx at the London School of Economics, Sofía Aroca, with Wallis Greenslade and Franka Huhn, argues that more flexible fishing rules during El Niño emergencies should protect young fish and spawners, rely on ocean forecasts, and design income support for coastal communities in advance.",
          href: "https://cetex.org/news/chiles-forthcoming-el-nino-bill-presents-an-opportunity-to-build-more-resilient-fisheries/",
        },
        {
          date: "2026-11-27",
          title: "Diario Financiero: the OECD recipe Chile should not follow",
          summary:
            "In an opinion column, Jorge Valverde challenges the idea of smelting and refining copper in Chile to capture more value: most of the rent is generated at the mine, and the way forward is backwards, building at home the capabilities that mining currently buys abroad. Article in Spanish.",
          href: "https://www.df.cl/opinion/columnistas/la-receta-de-la-ocde-que-chile-no-deberia-seguir",
        },
        {
          date: "2026-11-03",
          title: "The OEP study, cited on Radio Infinita",
          summary:
            "On the programme “Ahora es Cuando”, Francisco Vidal cited the study by the Observatorio Económico de Permisos (OEP), created, designed and developed by Paribus, on the delay between environmental approval (RCA) and the realisation of large investments. He named Jorge Valverde and the OEP, noting that approved projects are associated with about 120,000 jobs, arriving with a lag of 2 to 4 years. Audio in Spanish.",
          links: [
            { label: "OEP website", href: "https://oep-chile.com" },
            { label: "2026-Q3 report", href: "https://oep-chile.com/informes/2026-t3/" },
          ],
          video: {
            embedUrl: "https://www.youtube-nocookie.com/embed/2IPvrTZ6ix0?start=1222&end=1285",
            title: "Excerpt from Radio Infinita, programme Ahora es Cuando: Francisco Vidal cites the OEP study",
            fallbackHref: "https://youtu.be/2IPvrTZ6ix0?t=1222",
            fallbackLabel: "Watch on YouTube",
            credit: "Excerpt: Radio Infinita, Ahora es Cuando, 3 Nov 2026",
          },
        },
        {
          date: "2026-11-02",
          title: "El Mercurio: a recovery in 2027? The flow of new investment that challenges “permit” management",
          summary:
            "In this Economía y Negocios feature, Jorge Valverde, founder of Paribus and of the Observatorio Económico de Permisos, discusses the new projects entering the environmental assessment system and the timelines for them to become actual investment. Article in Spanish.",
          href: "/news/2026-11-02-el-mercurio-permisologia-2027.pdf",
        },
        {
          date: "2026-10-22",
          title: "El Mostrador: the 2027 environmental budget, a bad deal for Chile",
          summary:
            "In an opinion column, Santiago Correa and Sofía Aroca warn that the 2027 Budget bill weakens the State's capacity to prevent environmental damage and enforce regulations, with minimal savings compared to its long-term costs. Article in Spanish.",
          href: "https://www.elmostrador.cl/noticias/opinion/columnas/2026/10/22/el-presupuesto-ambiental-2027-un-mal-negocio-para-chile/",
        },
        {
          date: "2026-10-15",
          title: "Diario Financiero: zero VAT on housing, bread today, hunger tomorrow",
          summary:
            "In a DF Tax column, Sergio Henríquez and Jorge Valverde examine the effects of the temporary VAT exemption on housing, its limitations in lowering prices and its fiscal cost. Article in Spanish.",
          href: "https://www.df.cl/opinion/columnistas/df-tax-iva-cero-a-la-vivienda-pan-para-hoy-hambre-para-manana",
        },
        {
          date: "2026-09-26",
          title: "El Mercurio: Jorge Valverde on the jobs from investment approved in 2026",
          summary:
            "In coverage of this year's record in environmentally approved investment, our founder estimates that the resulting demand for labour would be felt by late 2027, and more reliably in early 2028. Article in Spanish.",
          href: "/news/2026-09-26-el-mercurio-jorge-valverde.pdf",
        },
      ],
    },
  },
};

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}
