import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { HeroVideo } from "@/components/HeroVideo";
import { PracticeIcon } from "@/components/PracticeIcon";
import { PracticeVisual } from "@/components/PracticeVisual";
import { RegionalAtlas } from "@/components/RegionalAtlas";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { contactEmail, isLocale, PRODUCT_LOGIN_URL, PRODUCT_NAME, siteContent, type TeamMember } from "@/content/site-content";
import { configuredSiteUrl, isIndexable } from "@/lib/site-config";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const content = siteContent[locale];
  const path = `/${locale}`;

  return {
    title: content.metadata.title,
    description: content.metadata.description,
    applicationName: "Paribus",
    category: "consulting",
    alternates: isIndexable
      ? { canonical: path, languages: { es: "/es", en: "/en", "x-default": "/es" } }
      : undefined,
    openGraph: {
      type: "website",
      siteName: "Paribus",
      title: content.metadata.ogTitle,
      description: content.metadata.description,
      url: isIndexable ? path : undefined,
      locale: locale === "es" ? "es_CL" : "en_GB",
      alternateLocale: locale === "es" ? ["en_GB"] : ["es_CL"],
    },
    twitter: {
      card: "summary_large_image",
      title: content.metadata.ogTitle,
      description: content.metadata.description,
    },
    robots: isIndexable
      ? { index: true, follow: true }
      : { index: false, follow: false, noarchive: true },
  };
}

function TeamMemberRow({ member, headingId }: { member: TeamMember; headingId: string }) {
  const verifiedDetails = member.details.filter((detail) => detail.verified);
  const portrait = member.portrait;

  return (
    <article className="founder-grid frame">
      {portrait.src && portrait.verified ? (
        <div className="founder-portrait">
          <Image
            src={portrait.src}
            alt={portrait.alt ?? member.name}
            width={portrait.width}
            height={portrait.height}
            sizes="(max-width: 640px) 68vw, (max-width: 1100px) 36vw, 460px"
          />
        </div>
      ) : null}
      <div className="founder-content">
        <h3 id={headingId}>{member.name}</h3>
        <p className="founder-role">{member.role}</p>
        {verifiedDetails.map((detail) => <p key={detail.body} className="founder-detail">{detail.body}</p>)}
      </div>
    </article>
  );
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const content = siteContent[locale];

  return (
    <>
      <a className="skip-link" href="#main-content">{content.accessibility.skip}</a>
      <main id="main-content">
        <section className="hero" id="inicio" aria-labelledby="hero-title">
          <HeroVideo />
          <SiteHeader locale={content.locale} nav={content.nav} languageLabel={content.languageLabel} accessibility={content.accessibility} />
          <div className="hero-product frame">
            <RegionalAtlas locale={locale} placement="hero" />
          </div>
          <div className="hero-content frame">
            <p className="descriptor">{content.hero.descriptor}</p>
            <h1 id="hero-title">{content.hero.title}</h1>
            <p className="hero-body">{content.hero.body}</p>
            <div className="hero-actions">
              <a className="button button-light" href="#areas">{content.hero.primaryCta}</a>
              <a className="text-link" href={`mailto:${contactEmail}`}>{content.hero.secondaryCta}</a>
            </div>
          </div>
        </section>

        <section className="statement section-light" aria-labelledby="statement-title">
          <div className="statement-grid frame">
            <h2 id="statement-title">{content.statement.title}</h2>
            <div className="statement-copy"><p>{content.statement.body}</p></div>
          </div>
        </section>

        <section className="practices section-light" id="areas" aria-labelledby="practices-title">
          <div className="practices-layout frame">
            <div className="section-heading"><h2 id="practices-title">{content.practices.title}</h2></div>
            <div className="practice-list">
              <div className="practices-lead">
                <p>{content.productAreasIntro}</p>
                <a className="text-link" href={`/${locale}/expertise`}>{content.productAreasLink}<span aria-hidden="true"> ↗</span></a>
              </div>
              {content.practices.items.map((item) => (
                <article className="practice-row" key={item.title}>
                  <h3><PracticeIcon kind={item.icon} />{item.title}</h3>
                  <p>{item.description}</p>
                  <PracticeVisual kind={item.icon} />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="founder" id="equipo" aria-labelledby="team-title">
          <div className="section-heading team-heading frame"><h2 id="team-title">{content.teamLabel}</h2></div>
          <TeamMemberRow member={content.founder} headingId="founder-title" />
          {content.associates.map((associate, index) => (
            <TeamMemberRow key={associate.name} member={associate} headingId={`associate-title-${index}`} />
          ))}
        </section>

        <section className="contact section-contact" id="contacto" aria-labelledby="contact-title">
          <div className="contact-grid frame">
            <div className="contact-heading"><h2 id="contact-title">{content.contact.title}</h2><p>{content.contact.body}</p></div>
            <a className="button button-light" href={`mailto:${contactEmail}`}>{content.contact.emailCta}</a>
          </div>
        </section>
      </main>
      <SiteFooter footer={content.footer} />
      {configuredSiteUrl ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              "@id": `${configuredSiteUrl}/#organization`,
              name: "Paribus",
              url: `${configuredSiteUrl}/${locale}`,
              logo: `${configuredSiteUrl}/icon`,
              description: content.metadata.description,
              email: contactEmail,
              areaServed: { "@type": "Country", name: "Chile" },
              address: { "@type": "PostalAddress", addressLocality: "Santiago", addressCountry: "CL" },
              knowsAbout: content.practices.items.map((item) => item.title),
              founder: { "@type": "Person", name: content.founder.name, jobTitle: content.founder.role },
              member: content.associates.map((a) => ({ "@type": "Person", name: a.name, jobTitle: a.role })),
              brand: [
                { "@type": "Brand", name: "Observatorio Económico de Permisos (OEP)", url: "https://oep-chile.com" },
                { "@type": "Brand", name: PRODUCT_NAME, url: PRODUCT_LOGIN_URL },
              ],
            }).replace(/</g, "\\u003c"),
          }}
        />
      ) : null}
    </>
  );
}
