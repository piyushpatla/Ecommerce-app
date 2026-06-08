import { useNavigate } from "react-router-dom";
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import appleLogo from "../images/apple.png";

function Home() {
  const navigate = useNavigate();

  return (
    <div>

      <section className="hero">
        <div className="hero-content">

          <span className="badge">
            New Arrivals
          </span>

          <h1>Discover Amazing Products</h1>

          <p>
            Shop the latest gadgets at unbeatable prices.
          </p>

          <button
            onClick={() => navigate("/products")}
          >
            Shop Now
          </button>

        </div>
      </section>

      <section className="brands">

        <h2>Trusted By Top Brands</h2>

        <div className="brand-container">
          <span>🍎 Apple</span>
          <span>📱 Samsung</span>
          <span>🎧 Sony</span>
          <span>💻 Dell</span>
          <span>🖥 HP</span>
        </div>

      </section>

      <h2 className="section-title">
        Featured Products
      </h2>

      <div className="product-grid">
        {products.slice(0, 4).map(product => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}
      </div>

      <section className="features">

        <div className="feature">
          🚚
          <h3>Free Delivery</h3>
          <p>Free shipping on all orders</p>
        </div>

        <div className="feature">
          🔒
          <h3>Secure Payment</h3>
          <p>100% secure transactions</p>
        </div>

        <div className="feature">
          🎧
          <h3>24/7 Support</h3>
          <p>Always ready to help</p>
        </div>

      </section>

      <footer className="footer">
        <p>
          © 2026 MyShop. All Rights Reserved.
        </p>
      </footer>

    </div>
  );
}

export default Home;