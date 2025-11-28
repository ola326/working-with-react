import React from "react";

const books = ["React Basics", "Learning TypeScript", "Advanced JavaScript"];

export default function BookList() {
  return (
    <section className="exercise">
      <h2>Exercise 4 — Book List</h2>
      <ol className="book-list">
        {books.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ol>
    </section>
  );
}
