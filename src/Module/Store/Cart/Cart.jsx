import React, { useState } from "react";
import { Link } from "react-router-dom";

const Cart = () => {
  // Ideally this comes from a context or local storage
  const [cartItems, setCartItems] = useState([]);

  return (
    <div className="container page-wrapper">
      <h1 style={{ marginBottom: "2rem" }}>Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            padding: "4rem 0",
            background: "var(--bg-card)",
            borderRadius: "var(--radius-md)",
            border: "1px solid var(--border-color)",
          }}
        >
          <p
            style={{
              fontSize: "1.2rem",
              color: "var(--muted-color)",
              marginBottom: "2rem",
            }}
          >
            Your cart is currently empty.
          </p>
          <Link to="/shop" className="btn-primary">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div>
          {/* Cart items listing would go here */}
          <p>Items in cart...</p>
        </div>
      )}
    </div>
  );
};

export default Cart;
