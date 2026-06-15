import { useState, useEffect } from "react";
import "./Product.css";

export default function Product() {
  const [products, setProducts] = useState([]);

  //filter all product
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        setProducts(data);
      })
      .catch((error) => {
        console.log("Error:", error);
      });
  }, []);

    // Filter logic
  const filteredProducts = products.filter((item) => {
    if (filter === "cheap") return item.price <= 24;
    return true; // all products
  });

   return (
    <div>
      <h1>Product List</h1>

      {/* Buttons */}
      <div style={{ textAlign: "center", marginBottom: "20px" }}>
        <button onClick={() => setFilter("all")}>All Products</button>
        <button onClick={() => setFilter("cheap")}>Cheap Products (≤ $24)</button>
      </div>

      {/* Products */}
      <div className="product-container">
        {filteredProducts.map((item) => (
          <div className="product-card" key={item.id}>
            <img src={item.image} alt={item.title} width="120" />
            <h3>{item.title}</h3>
            <p>Price: ${item.price}</p>
            <p>Category: {item.category}</p>
          </div>
        ))}
      </div>
    </div>
  );
}