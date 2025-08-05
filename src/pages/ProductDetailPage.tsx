import { useParams } from "react-router";

const ProductDetailPage = () => {
  const params = useParams<{ productSlug: string; productId: string }>();
  const productSlug = params.productSlug;
  const productId = params.productId;
  return (
    <div>
      <h1>Product Detail Page</h1>
      <p>Details about the product will be displayed here.</p>
      <p>Product Slug: {productSlug}</p>
      <p>Product ID: {productId}</p>
    </div>
  );
};

export default ProductDetailPage;
