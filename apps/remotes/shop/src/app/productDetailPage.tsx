import { useParams } from "react-router-dom";

export function ProductDetailPage() {
  const { productId } = useParams();
  if (!productId) {
    return <div>Product not found</div>;
  }
  return (
    <div>Product {productId} Detail Page</div>
  );
}

export default ProductDetailPage;
