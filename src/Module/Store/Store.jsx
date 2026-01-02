import React from "react";
import { Routes, Route } from "react-router-dom";
import ProductList from "./ProductList/ProductList";
import ProductDetail from "./ProductDetail/ProductDetail";
import Cart from "./Cart/Cart";
import "./Store.css";

const Store = () => {
  return (
    <div className="store-container">
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </div>
  );
};

export default Store;
