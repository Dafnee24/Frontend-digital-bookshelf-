import { useState, useEffect } from "react";
import type { Book } from "./types/Book";
import BookForm from "./components/BookForm";
import BookList from "./components/BookList";
import BookStats from "./components/BookStats";
import "./App.css";

function App() {
  const [books, setBooks] = useState<Book[]>(() => {
    const saved = localStorage.getItem("books");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("books", JSON.stringify(books));
  }, [books]);

  const addBook = (title: string, author: string) => {
    const newBook: Book = {
      id: crypto.randomUUID(),
      title,
      author,
      isRead: false,
    };
    setBooks((prev) => [...prev, newBook]);
  };

  const deleteBook = (id: string) => {
    setBooks((prev) => prev.filter((book) => book.id !== id));
  };

  const toggleReadStatus = (id: string) => {
    setBooks((prev) =>
      prev.map((book) =>
        book.id === id ? { ...book, isRead: !book.isRead } : book
      )
    );
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>📚 Digital Bookshelf</h1>
        <p>Kelola koleksi bacaan digital Anda</p>
      </header>
      <main className="main-content">
        <BookForm onAddBook={addBook} />
        <BookStats books={books} />
        <BookList
          books={books}
          onDeleteBook={deleteBook}
          onToggleRead={toggleReadStatus}
        />
      </main>
    </div>
  );
}

export default App;
