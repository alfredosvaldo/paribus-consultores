import { contactEmail, PRODUCT_LOGIN_URL, PRODUCT_NAME, regionalAtlasCopy, type Locale } from "@/content/site-content";

export function RegionalAtlas({ locale, placement }: { locale: Locale; placement: "hero" | "expertise" }) {
  const copy = regionalAtlasCopy[locale];
  const Heading = placement === "hero" ? "h2" : "h3";

  return (
    <article className="regional-atlas" aria-labelledby="regional-atlas-title">
      <div className="regional-atlas-copy">
        <p className="regional-atlas-label">{copy.label}</p>
        <Heading id="regional-atlas-title" lang="es">{PRODUCT_NAME}</Heading>
        <p>{placement === "hero" ? copy.tagline : copy.description}</p>
      </div>
      <div className="regional-atlas-actions">
        <a className="button" href={PRODUCT_LOGIN_URL} rel="noopener">{copy.login}</a>
        <p>{copy.contactPrompt} <a href={`mailto:${contactEmail}`}>{copy.contact}</a></p>
      </div>
    </article>
  );
}
