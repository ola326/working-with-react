import React from "react";

const students = [
  { id: 1, name: "Alice", grade: "A" },
  { id: 2, name: "Bob", grade: "B" },
  { id: 3, name: "Charlie", grade: "A" },
  { id: 4, name: "David", grade: "C" },
];

export default function StudentGroups() {
  const groups = students.reduce((acc, s) => {
    acc[s.grade] = acc[s.grade] || [];
    acc[s.grade].push(s);
    return acc;
  }, {});

  const sortedGrades = Object.keys(groups).sort();

  return (
    <section className="exercise">
      <h2>Exercise 6 — Student Groups</h2>
      {sortedGrades.map((grade) => (
        <div key={grade} className="student-group">
          <h3>Grade {grade}</h3>
          <ul>
            {groups[grade].map((s) => (
              <li key={s.id}>{s.name}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
