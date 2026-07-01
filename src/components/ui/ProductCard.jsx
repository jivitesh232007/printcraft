import Card from "./Card";
import Button from "./Button";

export default function ProductCard({ product }) {
  return (
    <Card className="group overflow-hidden">

      <div className="overflow-hidden rounded-3xl bg-[#FFF8F3] p-8">

        <img
          src={product.image}
          alt={product.title}
          className="mx-auto h-56 object-contain transition duration-500 group-hover:scale-110 group-hover:-rotate-2"
        />

      </div>

      <h3 className="mt-8 text-2xl font-bold text-[#181818]">
        {product.title}
      </h3>

      <p className="mt-3 text-gray-600 leading-7">
        {product.description}
      </p>

      <Button
  to={`/products/${product.id}`}
  className="mt-8 w-full"
>
  View Details
</Button>

    </Card>
  );
}