import products from "../data/products";

import Section from "../components/ui/Section";
import SectionHeading from "../components/ui/SectionHeading";
import ProductCard from "../components/ui/ProductCard";

export default function Products() {
  return (
    <Section>

      <SectionHeading
        badge="Products"
        title="Explore Our Printing Products"
        description="Discover premium printing solutions for your business."
      />

      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

        {products.map((product) => (

          <ProductCard
            key={product.id}
            product={product}
          />

        ))}

      </div>

    </Section>
  );
}