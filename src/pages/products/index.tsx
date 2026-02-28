import { getAllProducts } from "../../services/productServices";
import ProductCard from "../../components/ProductCard/ProductCard";

export default function ProductsPage({ products }: any) {
  return (
    <div className="container my-5">
      <h1 className="text-center fw-semibold mb-5">Products</h1>

      <div className="row">
        {products.map((product: any) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export async function getServerSideProps() {
  const products = await getAllProducts();

  return {
    props: { products },
  };
}