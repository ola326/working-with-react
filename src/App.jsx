import React from "react";
import "./App.css";
import ShoppingList from "./components/ShoppingList";
import ProductList from "./components/ProductList";
import MenuCategories from "./components/MenuCategories";
import BookList from "./components/BookList";
import AnimalFilter from "./components/AnimalFilter";
import StudentGroups from "./components/StudentGroups";
import MessageList from "./components/MessageList";

export default function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Working with React — Lists & Mapping</h1>
        <p className="subtitle">Each section demonstrates a different mapping/rendering technique.</p>
      </header>

      <main className="exercises">
        <ShoppingList />
        <ProductList />
        <MenuCategories />
        <BookList />
        <AnimalFilter />
        <StudentGroups />
        <MessageList />
      </main>

      <footer className="footer">Complete: Import all components & present them clearly.</footer>
    </div>
  );
}
