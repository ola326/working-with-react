import React from "react";

const messages = []; // leave empty to show the "No new messages" case
// const messages = ["Welcome!", "System update at 4pm"];

export default function MessageList() {
  return (
    <section className="exercise">
      <h2>Exercise 7 — Message List</h2>
      {messages.length === 0 ? (
        <div className="no-messages">No new messages</div>
      ) : (
        <ul className="message-list">
          {messages.map((m, i) => (
            <li key={i}>{m}</li>
          ))}
        </ul>
      )}
    </section>
  );
}
