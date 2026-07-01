import PageHero from "../components/ui/PageHero";
import ProductGrid from "../components/sections/ProductGrid";
import CTA from "../components/sections/CTA";

export default function Products() {
  return (
    <>
      <PageHero
        badge="Our Products"
        title="Premium Printing Solutions"
        description="Explore our wide range of high-quality printing products designed for businesses and individuals."
      />

      <ProductGrid />

      <CTA />
    </>
  );
}