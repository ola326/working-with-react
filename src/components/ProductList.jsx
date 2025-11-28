import React from "react";

const products = [
  { id: 1, name: "Laptop", price: 1200 },
  { id: 2, name: "Headphones", price: 200 },
  { id: 3, name: "Mouse", price: 50 },
];

export default function ProductList() {
  return (
    <section className="exercise">
      <h2>Exercise 2 — Product List</h2>
      <ul className="product-list">
        {products.map((p) => (
          <li key={p.id}>
            <span className="product-name">{p.name}</span>
            <span className={`product-price ${p.price > 500 ? "expensive" : ""}`}>
              ${p.price}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
