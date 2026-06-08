import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">

      <h2 className="logo">
        🛍️ MyShop
      </h2>

   <div className="navbar-right">

  <input
    type="text"
    placeholder="Search products..."
    className="search-box"
  />

  <div className="nav-links">
    <Link to="/">Home</Link>
    <Link to="/products">Products</Link>
    <Link to="/cart">Cart</Link>
  </div>

</div>

    </nav>
  );
}

export default Navbar;