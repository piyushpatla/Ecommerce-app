import products from "../data/products";
import ProductCard from "../components/ProductCard";

function Products() {
  return (
    <div className="product-grid">

      {products.map(product => (
        <ProductCard
          key={product.id}
          product={product}
        />
      ))}

    </div>
  );
}

export default Products;