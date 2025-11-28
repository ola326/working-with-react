import React from "react";

const menu = [
  { category: "Fruits", items: ["Apple", "Banana", "Orange"] },
  { category: "Vegetables", items: ["Carrot", "Spinach"] },
];

export default function MenuCategories() {
  return (
    <section className="exercise">
      <h2>Exercise 3 — Menu Categories</h2>
      {menu.map((cat) => (
        <div key={cat.category} className="menu-category">
          <h3>{cat.category}</h3>
          <ul>
            {cat.items.map((it) => (
              <li key={it}>{it}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
