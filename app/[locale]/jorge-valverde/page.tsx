import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { isLocale, siteContent } from "@/content/site-content";

// Academic profile for job applications. Unlisted on purpose: noindex, no nav link, not in the sitemap.
// ponytail: content lives here, not in site-content.ts — English-only, used by this page alone.

type Paper = { authors: string; year: string; title: string; venue: string; note?: string; doi?: string; abstract?: string | string[]; id?: string; tag?: string; pdf?: string | null };

const CV_PDF = "/jorge-valverde/CV_Valverde-Carbonell.pdf";

// Newly accepted paper; title from Jorge's CV, PDF = Word export of his accepted manuscript + author line.
const accepted: Paper = {
  tag: "Recently accepted",
  authors: "Valverde-Carbonell, J.",
  year: "forthcoming",
  title: "Economic complexity and local capabilities: An integrated framework",
  venue: "Economic Modelling",
  note: "Accepted.",
  pdf: "/jorge-valverde/Valverde-Carbonell_2026_Economic-Modelling.pdf",
  // Abstract verbatim from the accepted manuscript (see pdf above).
  abstract: "Economic complexity indices seek to infer productive capabilities from gross export baskets that embed foreign value added, without a grounding in trade theory. This paper develops a Ricardian model in which local capabilities emerge when stochastic shocks fall on accumulated private knowledge and, being non-tradable, are capitalized into national wages; a simulation shows staircase-like capability growth, lock-in of specialization and widening dispersion. Empirically, a Leontief decomposition measures the complexity of domestic and foreign intermediate inputs, and panel regressions with saturated fixed effects isolate a Local Capabilities Index (LCI) for 72 countries and 17 sectors over 1996–2018. The LCI is highly persistent (0.94 between sub-periods), robust to path dependency (0.93), and related to, but distinct from, the ECI (0.86–0.87). The gap between the two indices is particularly large in diversified and heavily integrated in global value chains developed countries, but also in two particular emerging countries: China and India. China records the largest divergence (almost four standard deviations, in wood products), ranks third in average divergence, and its position among 72 countries falls from 42nd by the ECI to 69th by the LCI. India ranks eighth and falls from 55th to 66th. These gaps concentrate in their labour-intensive sectors, whereas in electronics and electrical equipment the indices nearly coincide, showing a high dispersion in their local capabilities that country-level complexity indices hide.",
};

const articles: Paper[] = [
  accepted,
  {
    authors: "Menéndez, M. M., Palomeque, S., Valverde-Carbonell, J. & Pietrobelli, C.",
    year: "2026",
    title: "Green window of opportunity in Latin America: Local and global knowledge linkages",
    venue: "World Development, 203, 107390",
    note: "Special issue on innovation and green transition in global value chains.",
    doi: "10.1016/j.worlddev.2026.107390",
  },
  {
    authors: "Valverde-Carbonell, J.",
    year: "2025",
    title: "Rethinking the literature on economic complexity indexes",
    venue: "Economic Analysis and Policy, 87, 123–145",
    note: "Open access.",
    doi: "10.1016/j.eap.2025.05.051",
  },
  {
    authors: "Valverde-Carbonell, J., Pietrobelli, C. & Menéndez, M. M.",
    year: "2024",
    title: "Minerals’ criticality and countries’ mining competitiveness: Two faces of the same coin",
    venue: "Resources Policy, 98, 105359",
    doi: "10.1016/j.resourpol.2024.105359",
    abstract:
      "Develops a theoretical and empirical framework, grounded in economic complexity, that jointly estimates the criticality of energy-transition minerals and the mining competitiveness of producing countries. The most competitive countries export a broad range of mineral goods, including the most critical ones, while the most critical minerals are the least ubiquitous. The system is solved with a Fitness-Criticality algorithm adapted from Economic Fitness-Complexity: South Africa, Russia, the United States and China rank as most competitive, and platinum group metals, silicon, rare earths and lithium as most critical.",
  },
  {
    authors: "Castillo, E. & Valverde-Carbonell, J.",
    year: "2021",
    title: "Royalty minero y tasas efectivas de tributación de la minería en Chile: Análisis y propuestas",
    venue: "Revista de Estudios Tributarios, 25, 293–324",
    note: "[Mining royalty and effective tax rates of mining in Chile: Analysis and proposals.]",
  },
];

const chapters: Paper[] = [
  {
    authors: "Pietrobelli, C. & Valverde-Carbonell, J.",
    year: "2026",
    title: "Avenues to maximizing value added from critical minerals",
    venue: "In J. C. Jobet & T. Moerenhout (Eds.), Downstream Diversification in Mineral-Rich Countries. Springer Nature, “Future Energy” series",
    note: "Open access. Working paper version: UNU-MERIT WP No. 2025-019.",
    doi: "10.1007/978-3-032-06139-3_9",
    abstract:
      "Asks whether the classic structural-change route can guide critical-mineral producers, using copper and lithium as cases, by assessing cost competitiveness and the benefits of downstream diversification with product complexity as a proxy for spillovers. Maximizing value added is country- and mineral-specific: for copper, deepening and moving upstream look preferable since smelting and refining add bounded value (though a low-carbon paradigm could change this); for lithium, moving downstream to battery-grade carbonate or hydroxide adds substantially more value than spodumene or intermediate compounds.",
  },
  {
    authors: "Menéndez, M. M., Pietrobelli, C. & Valverde-Carbonell, J.",
    year: "2026",
    title: "The geo-fragmentation of value chains and the race for critical minerals: Implications for innovation systems",
    venue: "In B.-Å. Lundvall, K. J. Joseph, R. Lema & E. Kraemer-Mbula (Eds.), The New Handbook for National Innovation Systems and Developing Countries",
    note: "Accepted.",
  },
];

const workingPapers: Paper[] = [
  {
    authors: "Gutiérrez, P., Parada, J. & Valverde-Carbonell, J.",
    year: "2026",
    title: "How to increase tax revenues in Chile: No exemption threshold and more VAT are not enough",
    venue: "Revise and resubmit, Estudios de Economía",
    note: "Presented at the FEN–CAF Conference on the Chilean Economy.",
  },
  {
    authors: "Valverde-Carbonell, J. & Micco, A.",
    year: "2024",
    title: "Green window of opportunity through global value chains of critical minerals: An empirical test for refining copper and lithium industries",
    venue: "UNU-MERIT Working Paper No. 2024-005",
  },
];

const policyReports = [
  "Valverde-Carbonell, J. (2024). Evolución de la industria del litio en Chile y el impacto de la Estrategia Nacional del Litio [The evolution of Chile’s lithium industry and the impact of the National Lithium Strategy]. Technical Report, Espacio Público.",
  "ECLAC (2022). Chapter on the energy transition and investment challenges for the copper, iron, and lithium industries, Economic Survey of Latin America and the Caribbean 2022 (contributing author).",
  "OECD (2022). Fiscal policy chapter, OECD Economic Survey of Chile 2022 (contributing author).",
];

const appointments = [
  { years: "2026–2027", role: "Academic Director, Diploma in Project Design and Management for Carbon Markets", org: "Faculty of Physical and Mathematical Sciences (Engineering), University of Chile" },
  { years: "2025–", role: "Adjunct Professor, undergraduate and graduate programs", org: "Faculty of Economics and Business, University of Chile" },
  { years: "2025–2026", role: "Executive Director, Growth and Competitiveness Lab", org: "Faculty of Economics and Business, University of Chile — created an Observatory measuring the cost of permits and bureaucracy for new investment projects" },
  { years: "2022–", role: "Associated Researcher", org: "UNESCO – UNU-MERIT Chair on STI for Sustainable Development in Latin America" },
];

const policyRoles = [
  { years: "2017–2018", role: "Head, Trade Facilitation Department", org: "Ministry of Finance of Chile", detail: "Competitiveness of the tradable sector; board member of CORFO’s Transforma Digital and Transforma Logística programs." },
  { years: "2015–2017", role: "Chief of Staff to the Vice Minister and Advisor to the Minister", org: "Ministry of Finance of Chile", detail: "Led a team of 15; advised on natural-resource and climate policy, including Chile’s participation in the Paris Agreement (COP21), the Water Code Reform, and the Presidential Commissions on a Lithium Strategy and on Smelters and Refineries." },
  { years: "2014–2015", role: "Senior Economic Advisor, 2014 Tax Reform", org: "Ministry of Finance of Chile", detail: "Designed and implemented green taxes on fixed-source CO₂, NOx and SOx emissions and on new vehicles; restructured tobacco taxation. Board member, Chilean Energy Efficiency Agency (2014–2017)." },
  { years: "2012–2014", role: "Economic Analyst; Coordinator of Mineral Markets Forecasting", org: "Chilean Copper Commission (COCHILCO)", detail: "Market modeling, econometric analysis, copper-price forecasting and mining productivity estimates." },
];

const consulting = [
  { area: "Energy transition, climate & critical minerals", clients: "IDB · UNCTAD · Codelco · ECLAC · Espacio Público · OCA Global", detail: "Carbon-price scenarios for Andean copper supply chains; economic effects of higher mineral demand for 15 countries and 8 critical minerals; competitiveness and regional linkages in critical-minerals value chains; CO₂-tax and Glacier Protection Act cost–benefit analysis; fiscal instruments for lithium and green hydrogen." },
  { area: "Fiscal policy, regulation & public governance", clients: "OECD · Codelco · CAF · ECLAC · Ministry of Science · Chilean Chamber of Construction", detail: "Fiscal effects of the COVID-19 response and tax gaps; effective tax rate of Chilean mining under the new Mining Royalty; commodity cycles and fiscal policy; macroeconomic outlook for Chile 2026; housing-market multipliers and state housing finance." },
  { area: "Trade, productivity & development", clients: "IDB · ECLAC", detail: "Sector–country opportunities to raise domestic value added in GVCs (TiVA, COMTRADE); LA KLEMS capital-services series for Chile and Argentina; disaggregated Latin American labor-market databases." },
];

const teaching = [
  { course: "International Trade and Economic Growth", level: "Master in Applied Economics", where: "FEN, University of Chile", years: "2025–2026" },
  { course: "International Trade and Economic Growth (Macro III)", level: "Undergraduate", where: "FEN, University of Chile", years: "2025–2026" },
  { course: "Chilean Economic Development", level: "Undergraduate", where: "FEN, University of Chile", years: "2025–2026" },
  { course: "Mineral Economics", level: "Master in Mining Engineering", where: "FCFM, University of Chile", years: "2025–2026" },
  { course: "Climate Change and Climate Policy Institutions", level: "Diploma in Carbon Markets", where: "FCFM, University of Chile", years: "2026–2027" },
  { course: "Copper Macroeconomic Trends", level: "Professional Certificate", where: "CESCO, University of Chile", years: "2025" },
  { course: "Theories of Economic Growth (Macro IV)", level: "Undergraduate", where: "FEN, University of Chile", years: "2019" },
  { course: "Strategic Management for the Public Sector", level: "Master in Public Policy", where: "FEN, University of Chile", years: "2017" },
  { course: "Statistics and Econometrics (Tutor)", level: "Master in Urban Environment, Sustainability and Climate Change", where: "IHS, Erasmus University Rotterdam", years: "2021" },
  { course: "Econometrics (Tutor)", level: "Master in Public Policy", where: "Maastricht University – UNU-MERIT", years: "2020–2021" },
  { course: "STI policy training programs for governments in Latin America", level: "Executive and policy training", where: "UNESCO – UNU-MERIT Chair", years: "2022–" },
];

const conferences = [
  { title: "Economic complexity and local capabilities: An integrated framework", venue: "10th RIE Conference on the Economics of Innovation and Entrepreneurship, Universidad del Rosario, Bogotá", year: "2026" },
  { title: "How to increase tax revenues in Chile: No exemption threshold and more VAT are not enough (with P. Gutiérrez & J. Parada)", venue: "2nd FEN–CAF Conference, University of Chile, Santiago", year: "2026" },
  { title: "Green window of opportunity in Latin America: Local and global knowledge linkages (with M. M. Menéndez, S. Palomeque & C. Pietrobelli)", venue: "8th Geography of Innovation Conference (GeoInno), Corvinus University, Budapest", year: "2026" },
  { title: "Green window of opportunity through global value chains of critical minerals (with A. Micco)", venue: "CatChain Conference, UNU-MERIT, Maastricht", year: "2024" },
  { title: "Domestic value in global value chains and sectoral opportunities: A methodological approach", venue: "7th RIE Conference on Innovation and Entrepreneurship, Guayaquil", year: "2023" },
  { title: "Minerals’ criticality and countries’ mining competitiveness: Two faces of the same coin (with C. Pietrobelli & M. M. Menéndez)", venue: "Society for the Advancement of Socio-Economics (SASE), Rio de Janeiro", year: "2023" },
  { title: "How mining variables affect taxation? (with E. Castillo)", venue: "11th Copper International Conference, IIMCh, 34–44", year: "2022" },
  { title: "Structure and forecasting of the copper market", venue: "8th Copper Conference, IIMCh", year: "2013" },
];

const referees = "World Development · Resources Policy · Economic Analysis and Policy · Structural Change and Economic Dynamics · Applied Economics · Mineral Economics · Innovation and Development · International Business Policy";

const references = [
  { name: "José De Gregorio", title: "Professor of Economics, University of Chile; former Dean, FEN; former Governor, Central Bank of Chile; former Minister of Economy, Energy and Mining", email: "jdegregorio@fen.uchile.cl" },
  { name: "Carlo Pietrobelli", title: "Professor of Economics, University Roma Tre (Italy) and UNU-MERIT (The Netherlands)", email: "pietrobelli@merit.unu.edu" },
  { name: "Alejandro Micco", title: "Professor of Economics, University of Chile; former Vice Minister of Finance of Chile", email: "amicco@fen.uchile.cl" },
  { name: "Roberto Álvarez", title: "Professor of Economics, University of Chile", email: "robalvar@fen.uchile.cl" },
  { name: "Kevin Cowan", title: "Board Member, Central Bank of Chile; Professor, Universidad Adolfo Ibáñez", email: "kevin.cowan@uai.cl" },
];

export const metadata: Metadata = {
  title: "Jorge Valverde-Carbonell — Economist",
  description: "PhD in Economics (Maastricht University – UNU-MERIT). International trade, global value chains, economic complexity and natural-resource economics.",
  robots: { index: false, follow: false, noarchive: true },
};

function PaperEntry({ paper }: { paper: Paper }) {
  return (
    <li className={paper.tag ? "cv-paper cv-paper-featured" : "cv-paper"} id={paper.id}>
      {paper.tag && <p className="cv-paper-tag">{paper.tag}</p>}
      <p className="cv-paper-title">{paper.doi ? <a href={`https://doi.org/${paper.doi}`}>{paper.title}</a> : paper.title}</p>
      <p className="cv-paper-meta">
        {paper.authors} ({paper.year}). <em>{paper.venue}</em>.{paper.note ? ` ${paper.note}` : ""}
      </p>
      {(paper.abstract || paper.doi || paper.pdf) && (
        <div className="cv-paper-actions">
          {paper.abstract && (
            <details>
              <summary>Abstract</summary>
              {[paper.abstract].flat().map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </details>
          )}
          {paper.pdf && <a href={paper.pdf}>PDF</a>}
          {paper.doi && <a href={`https://doi.org/${paper.doi}`}>doi.org/{paper.doi}</a>}
        </div>
      )}
    </li>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section className="cv-section" id={id} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      <div>{children}</div>
    </section>
  );
}

export default async function JorgeValverdePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  if (locale !== "en") redirect("/en/jorge-valverde");
  const content = siteContent.en;

  return (
    <>
      <a className="skip-link" href="#main-content">{content.accessibility.skip}</a>
      <div className="page-top">
        <SiteHeader locale={content.locale} nav={content.nav} languageLabel={content.languageLabel} accessibility={content.accessibility} />
      </div>
      <main id="main-content" className="cv-page section-light">
        <header className="cv-hero frame">
          <Image className="cv-portrait" src="/jorge-valverde/portrait.png" width={576} height={576} sizes="(max-width: 760px) 60vw, 280px" alt="Portrait of Jorge Valverde-Carbonell" priority />
          <div>
            <p className="descriptor">Economist</p>
            <h1>Jorge Valverde-Carbonell</h1>
            <p className="cv-lede">
              PhD in Economics, Maastricht University – UNU-MERIT. Adjunct Professor at the Faculty of Economics and Business, University of Chile,
              and Associated Researcher at the UNESCO – UNU-MERIT Chair. I study international trade, global value chains and economic
              complexity, with applications to critical minerals, the energy transition and fiscal policy — informed by four years as a senior
              policymaker at Chile’s Ministry of Finance.
            </p>
            <ul className="cv-contact">
              <li><a href="mailto:valverde.carbonell@gmail.com">valverde.carbonell@gmail.com</a></li>
              <li><a href="mailto:jvalverde@paribus.cl">jvalverde@paribus.cl</a></li>
              <li>Santiago, Chile</li>
            </ul>
            <p className="cv-actions">
              <a className="cv-button" href={CV_PDF} download>Download CV (PDF)</a>
            </p>
          </div>
        </header>

        <div className="frame cv-body">
          <Section id="fields" title="Research fields">
            <dl className="cv-fields">
              <dt>Primary</dt>
              <dd>International Economics — International Trade, Global Value Chains, and Economic Development</dd>
              <dt>Secondary</dt>
              <dd>Natural Resource and Environmental Economics; Public Finance; Regulation and Public Policy</dd>
            </dl>
          </Section>

          <Section id="publications" title="Publications">
            <h3 className="cv-subhead">Refereed journal articles</h3>
            <ol className="cv-papers">{articles.map((p) => <PaperEntry key={p.title} paper={p} />)}</ol>
            <h3 className="cv-subhead">Refereed book chapters</h3>
            <ol className="cv-papers">{chapters.map((p) => <PaperEntry key={p.title} paper={p} />)}</ol>
          </Section>

          <Section id="working-papers" title="Working papers">
            <ol className="cv-papers">{workingPapers.map((p) => <PaperEntry key={p.title} paper={p} />)}</ol>
            <h3 className="cv-subhead">Policy reports</h3>
            <ul className="cv-list">{policyReports.map((r) => <li key={r}>{r}</li>)}</ul>
          </Section>

          <Section id="appointments" title="Academic appointments">
            <ul className="cv-timeline">
              {appointments.map((a) => (
                <li key={a.role}><span className="cv-years">{a.years}</span><div><p className="cv-role">{a.role}</p><p>{a.org}</p></div></li>
              ))}
            </ul>
          </Section>

          <Section id="education" title="Education">
            <ul className="cv-timeline">
              <li><span className="cv-years">2019–2025</span><div><p className="cv-role">PhD in Economics (Innovation, Economics and Governance)</p><p>Maastricht University – UNU-MERIT, The Netherlands. Dissertation: <em>Essays on Economic Complexity, International Trade and Mineral Economics</em>. Supervisors: Bart Verspagen, Carlo Pietrobelli and Önder Nomaler.</p></div></li>
              <li><span className="cv-years">2012</span><div><p className="cv-role">Research Assistant (research internship)</p><p>Faculty of Economics and Business, University of Groningen</p></div></li>
              <li><span className="cv-years">2011–2012</span><div><p className="cv-role">Master in Economic Analysis</p><p>University of Chile</p></div></li>
              <li><span className="cv-years">2006–2010</span><div><p className="cv-role">Bachelor in Economics and Business</p><p>University of Chile</p></div></li>
            </ul>
          </Section>

          <Section id="policy" title="Public policy experience">
            <ul className="cv-timeline">
              {policyRoles.map((r) => (
                <li key={r.role}><span className="cv-years">{r.years}</span><div><p className="cv-role">{r.role}</p><p className="cv-org">{r.org}</p><p>{r.detail}</p></div></li>
              ))}
            </ul>
          </Section>

          <Section id="consulting" title="Selected applied research">
            <ul className="cv-timeline">
              {consulting.map((c) => (
                <li key={c.area}><span className="cv-years" /><div><p className="cv-role">{c.area}</p><p className="cv-org">{c.clients}</p><p>{c.detail}</p></div></li>
              ))}
            </ul>
            <p className="cv-note">Applied work is carried out through <Link href="/en">Paribus</Link>.</p>
          </Section>

          <Section id="teaching" title="Teaching">
            <p className="cv-note">Interests: international trade and economic growth; economic development and industrial policy; environmental and natural resource economics; public finance and fiscal policy; regulation and public policy analysis.</p>
            <ul className="cv-teaching">
              {teaching.map((t) => (
                <li key={t.course + t.years}><p className="cv-role">{t.course}</p><p>{t.level} · {t.where} · {t.years}</p></li>
              ))}
            </ul>
          </Section>

          <Section id="conferences" title="Conference presentations">
            <ul className="cv-list">{conferences.map((c) => <li key={c.title}><strong className="cv-talk">{c.title}</strong>. {c.venue} ({c.year}).</li>)}</ul>
          </Section>

          <Section id="service" title="Professional service">
            <p><strong>Editorial.</strong> Executive Editor, <em>Estudios de Economía</em>; Guest Editor, special issue on the Chilean economy (2025, 2026).</p>
            <p><strong>Referee.</strong> {referees}.</p>
            <p><strong>Software &amp; languages.</strong> Stata, Matlab, Excel (advanced). Spanish (native), English (fluent).</p>
          </Section>

          <Section id="references" title="References">
            <ul className="cv-references">
              {references.map((r) => (
                <li key={r.name}><p className="cv-role">{r.name}</p><p>{r.title}</p><a href={`mailto:${r.email}`}>{r.email}</a></li>
              ))}
            </ul>
          </Section>
        </div>
      </main>
      <SiteFooter footer={content.footer} />
    </>
  );
}
