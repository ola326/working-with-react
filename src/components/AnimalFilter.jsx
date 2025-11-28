import React from "react";

const animals = ["Cat", "Dog", "Elephant", "Cow", "Eagle"];

export default function AnimalFilter() {
  const filtered = animals.filter((a) => a.startsWith("E"));
  return (
    <section className="exercise">
      <h2>Exercise 5 — Animal Filter</h2>
      <ul>
        {filtered.map((a) => (
          <li key={a}>{a}</li>
        ))}
      </ul>
    </section>
  );
}
