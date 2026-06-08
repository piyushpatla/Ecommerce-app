import { useParams } from "react-router-dom";
import products from "../data/products";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function ProductDetails() {

  const { id } = useParams();

  const { addToCart } =
    useContext(CartContext);

  const product = products.find(
    item => item.id === Number(id)
  );

  return (
  <div className="details-container">

    <div className="details-card">

      <div className="details-left">

        <img
          src={product.image}
          alt={product.name}
          className="details-image"
        />

      </div>

      <div className="details-right">

        <h1>{product.name}</h1>

        <h2 className="price">
          ₹{product.price}
        </h2>

        <p className="description">
          {product.description}
        </p>

        <div className="details-buttons">

          <button
            onClick={() => addToCart(product)}
          >
            Add To Cart
          </button>

        </div>

      </div>

    </div>

  </div>
);
}

export default ProductDetails;