import React from "react";

const shoppingList = ["Milk", "Bread", "Eggs", "Cheese", "Butter"];

export default function ShoppingList() {
  return (
    <section className="exercise">
      <h2>Exercise 1 — Shopping List</h2>
      <ul className="shopping-list">
        {shoppingList.map((item) => (
          <li key={item} className={item === "Eggs" ? "bought" : ""}>
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
