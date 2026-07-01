import { useParams } from "react-router-dom";
import products from "../data/products";

import Container from "../components/ui/Container";
import Button from "../components/ui/Button";

export default function ProductDetails() {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <Container>
        <div className="py-40 text-center">
          <h1 className="text-5xl font-black">
            Product Not Found
          </h1>
        </div>
      </Container>
    );
  }

  return (
    <section className="py-24">

      <Container>

        <div className="grid items-center gap-20 lg:grid-cols-2">

          <div className="rounded-[40px] bg-[#FFF8F3] p-12">

            <img
              src={product.image}
              alt={product.title}
              className="mx-auto h-96 object-contain"
            />

          </div>

          <div>

            <span className="rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-[#FF6B00]">
              {product.category}
            </span>

            <h1 className="mt-6 text-6xl font-black">
              {product.title}
            </h1>

            <p className="mt-8 text-lg leading-8 text-gray-600">
              {product.description}
            </p>

            <ul className="mt-10 space-y-4">

              <li>✔ Premium Quality Material</li>

              <li>✔ Custom Design Available</li>

              <li>✔ Fast Delivery</li>

              <li>✔ Bulk Orders Accepted</li>

            </ul>

            <Button
              to="/quote"
              className="mt-12"
            >
              Request Quote
            </Button>

          </div>

        </div>

      </Container>

    </section>
  );
}