import { Helmet } from "react-helmet-async";
import PropTypes from "prop-types";

const SEO = ({
  title = "AM DECO - Entreprise de Rénovation en Île-de-France",
  description = "AM DECO, entreprise de rénovation en Île-de-France depuis 2019. Spécialiste du second œuvre : peinture, carrelage, plâtrerie, rénovation de salles de bain et cuisines. Devis gratuit.",
  keywords = "rénovation, Île-de-France, peinture, carrelage, plâtrerie, salle de bain, cuisine, second œuvre, tout corps d'état, AM DECO",
  canonical = "",
  ogImage = "https://www.amdeco-renovation.fr/og-image.jpg",
  ogType = "website",
}) => {
  const siteUrl = "https://www.amdeco-renovation.fr";
  const fullCanonical = canonical ? `${siteUrl}${canonical}` : siteUrl;

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{title}</title>
      <meta name="title" content={title} />
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={fullCanonical} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />

      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={fullCanonical} />
      <meta property="twitter:title" content={title} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={ogImage} />

      {/* Canonical URL */}
      <link rel="canonical" href={fullCanonical} />
    </Helmet>
  );
};

SEO.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  keywords: PropTypes.string,
  canonical: PropTypes.string,
  ogImage: PropTypes.string,
  ogType: PropTypes.string,
};

export default SEO;
