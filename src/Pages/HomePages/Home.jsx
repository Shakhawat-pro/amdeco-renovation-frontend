import SEO from "../../components/SEO/SEO";
import Banner from "./Banner";
import Exprience from "./Exprience";
import ImageSlider from "./ImageSlider";
import Services from "./Services";
import TestimonialsSlider from "./TestimonialsSlider";

const Home = () => {
  return (
    <>
      <SEO
        title="AM DECO - Entreprise de Rénovation en Île-de-France | Second Œuvre & Tout Corps d'État"
        description="AM DECO, entreprise de rénovation en Île-de-France depuis 2019. Spécialiste du second œuvre : peinture, carrelage, plâtrerie, rénovation de salles de bain et cuisines. Devis gratuit."
        keywords="rénovation Île-de-France, peinture, carrelage, parquet, plâtrerie, isolation, salle de bain, cuisine, second œuvre, tout corps d'état, AM DECO, rénovation intérieure"
        canonical="/"
      />
      <div>
        <Banner />
        <Services />
        <ImageSlider />
        <Exprience />
        <TestimonialsSlider />
      </div>
    </>
  );
};

export default Home;
