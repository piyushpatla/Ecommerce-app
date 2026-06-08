import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {

  const {
    cart,
    removeFromCart
  } = useContext(CartContext);

  const totalPrice = cart.reduce(
    (total, item) => total + item.price,
    0
  );

  return (
    <div className="container">

      <h2>Cart Items</h2>

      {cart.length === 0 && (
        <p>Cart is Empty</p>
      )}

      {cart.map(item => (
        <div
          key={item.id}
          className="cart-item"
        >

          <img
            src={item.image}
            alt={item.name}
            className="cart-image"
          />

          <div>

            <h3>{item.name}</h3>

            <p>₹{item.price}</p>

            <button
              onClick={() =>
                removeFromCart(item.id)
              }
            >
              Remove
            </button>

          </div>

        </div>
      ))}

      {cart.length > 0 && (
        <div className="cart-summary">

          <h2>
            Total: ₹{totalPrice}
          </h2>

          <button className="checkout-btn">
            Proceed To Checkout
          </button>

        </div>
      )}

    </div>
  );
}

export default Cart;