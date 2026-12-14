import { Helmet } from "react-helmet-async";
import { site } from "@/config/site";

export function SEO({
  title,
  description,
  path = "/",
  schema,
  type = "website",
}) {
  const url = site.url ? `${site.url}${path}` : null;
  const image = site.url ? `${site.url}/og-image.png` : null;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content="index, follow, max-image-preview:large" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={site.division} />
      <meta property="og:locale" content="en_NG" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {url && <link rel="canonical" href={url} />}
      {url && <meta property="og:url" content={url} />}
      {image && <meta property="og:image" content={image} />}
      {image && <meta property="og:image:alt" content={site.division} />}
      {image && <meta name="twitter:image" content={image} />}
      {schema && (
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      )}
    </Helmet>
  );
}
