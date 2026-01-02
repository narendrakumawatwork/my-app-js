import React, { useState } from "react";
import { Link } from "react-router-dom";

const MOCK_PRODUCTS = [
  {
    id: 1,
    name: "Minimalist Watch",
    price: 129.99,
    category: "Accessories",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-1.2.1&auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 2,
    name: "Leather Satchel",
    price: 189.5,
    category: "Bags",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-1.2.1&auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 3,
    name: "Wireless Headphones",
    price: 249.0,
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-1.2.1&auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 4,
    name: "Classic Sunglasses",
    price: 89.0,
    category: "Accessories",
    image:
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-1.2.1&auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 5,
    name: "Ceramic Vase",
    price: 45.0,
    category: "Home",
    image:
      "https://images.unsplash.com/photo-1581539250439-c96689b516dd?ixlib=rb-1.2.1&auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 6,
    name: "Desk Lamp",
    price: 79.99,
    category: "Lighting",
    image:
      "https://images.unsplash.com/photo-1507473888900-52e1adad54cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=700&q=80",
  },
];

const ProductList = () => {
  const [products] = useState(MOCK_PRODUCTS);

  return (
    <div>
      <div className="store-hero">
        <h1>Curated Essentials</h1>
        <p style={{ fontSize: "1.2rem", opacity: 0.9 }}>
          Discover our new summer collection designed for modern living.
        </p>
        <button className="btn-primary" style={{ marginTop: "2rem" }}>
          Shop Now
        </button>
      </div>

      <div className="container" style={{ marginBottom: "4rem" }}>
        <h2 style={{ textAlign: "center", marginBottom: "3rem" }}>
          Featured Products
        </h2>
        <div className="product-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <Link
                to={`/shop/product/${product.id}`}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <div className="product-image-container">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="product-image"
                  />
                </div>
                <div className="product-info">
                  <div className="product-category">{product.category}</div>
                  <h3 className="product-title">{product.name}</h3>
                  <div className="product-price">
                    ${product.price.toFixed(2)}
                  </div>
                </div>
              </Link>
              <button
                className="add-to-cart-btn"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  alert(`Added ${product.name} to cart`);
                }}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductList;
