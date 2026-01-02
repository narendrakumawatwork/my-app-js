import React from "react";
import { useParams, Link } from "react-router-dom";

// Mock Data (Ideally this would be in a shared service or context)
const MOCK_PRODUCTS = [
  {
    id: 1,
    name: "Minimalist Watch",
    price: 129.99,
    description: "A sleek and modern timepiece for everyday elegance.",
    category: "Accessories",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-1.2.1&auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 2,
    name: "Leather Satchel",
    price: 189.5,
    description: "Handcrafted leather satchel with ample storage.",
    category: "Bags",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-1.2.1&auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 3,
    name: "Wireless Headphones",
    price: 249.0,
    description: "Premium noise-cancelling headphones for immersive audio.",
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-1.2.1&auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 4,
    name: "Classic Sunglasses",
    price: 89.0,
    description: "Timeless aviator sunglasses with UV protection.",
    category: "Accessories",
    image:
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-1.2.1&auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 5,
    name: "Ceramic Vase",
    price: 45.0,
    description: "Hand-thrown ceramic vase, perfect for dried flowers.",
    category: "Home",
    image:
      "https://images.unsplash.com/photo-1581539250439-c96689b516dd?ixlib=rb-1.2.1&auto=format&fit=crop&w=700&q=80",
  },
  {
    id: 6,
    name: "Desk Lamp",
    price: 79.99,
    description: "Adjustable desk lamp with warm LED lighting.",
    category: "Lighting",
    image:
      "https://images.unsplash.com/photo-1507473888900-52e1adad54cd?ixlib=rb-1.2.1&auto=format&fit=crop&w=700&q=80",
  },
];

const ProductDetail = () => {
  const { id } = useParams();
  /* Derived state for mock data */
  const product = MOCK_PRODUCTS.find((p) => p.id === parseInt(id));

  /*
  const [product, setProduct] = useState(null);
  useEffect(() => {
    // Simulate fetching based on ID
    const found = MOCK_PRODUCTS.find((p) => p.id === parseInt(id));
    setProduct(found);
  }, [id]);
  */

  if (!product) {
    return (
      <div className="container" style={{ padding: "4rem" }}>
        Loading...
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: "4rem 0" }}>
      <Link
        to="/shop"
        style={{
          display: "inline-block",
          marginBottom: "2rem",
          color: "var(--muted-color)",
        }}
      >
        &larr; Back to Shop
      </Link>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "4rem",
          alignItems: "start",
        }}
      >
        {/* Product Image */}
        <div
          style={{
            background: "#f8f9fa",
            borderRadius: "var(--radius-md)",
            overflow: "hidden",
          }}
        >
          <img
            src={product.image}
            alt={product.name}
            style={{ width: "100%", height: "auto", display: "block" }}
          />
        </div>

        {/* Product Info */}
        <div>
          <span
            style={{
              fontSize: "0.9rem",
              textTransform: "uppercase",
              letterSpacing: "1px",
              color: "var(--muted-color)",
            }}
          >
            {product.category}
          </span>
          <h1
            style={{
              fontSize: "3rem",
              margin: "0.5rem 0",
              color: "var(--primary-color)",
            }}
          >
            {product.name}
          </h1>
          <p
            style={{
              fontSize: "2rem",
              color: "var(--accent-color)",
              fontWeight: "bold",
              marginBottom: "2rem",
            }}
          >
            ${product.price.toFixed(2)}
          </p>
          <p
            style={{
              fontSize: "1.1rem",
              lineHeight: "1.8",
              color: "var(--text-color)",
              marginBottom: "3rem",
            }}
          >
            {product.description ||
              "Experience quality and craftsmanship with this exclusive item. Designed for modern living and built to last."}
          </p>

          <button
            className="add-to-cart-btn"
            style={{
              padding: "1.2rem",
              fontSize: "1.1rem",
              borderRadius: "var(--radius-md)",
            }}
            onClick={() => alert("Added to cart!")}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
