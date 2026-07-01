import products from "../../data/products";
import ProductCard from "../ui/ProductCard";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

export default function ProductGrid() {
  return (
    <Section>

      <SectionHeading
        badge="Our Products"
        title="Premium Printing Products"
        description="Discover our wide range of printing solutions designed for businesses."
      />

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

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