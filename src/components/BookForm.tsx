import { useState } from "react";
import type { FormEvent } from "react";

interface Props {
  onAddBook: (title: string, author: string) => void;
}

export default function BookForm({ onAddBook }: Props) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !author.trim()) {
      alert("Judul dan penulis harus diisi!");
      return;
    }

    onAddBook(title, author);
    setTitle("");
    setAuthor("");
  };

  return (
    <form className="book-form" onSubmit={handleSubmit}>
      <h2>Tambah Buku Baru</h2>
      <div className="form-group">
        <input
          type="text"
          placeholder="Judul Buku"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>
      <div className="form-group">
        <input
          type="text"
          placeholder="Penulis"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          required
        />
      </div>
      <button type="submit" className="btn-add">
        📚 Tambah ke Rak
      </button>
    </form>
  );
}
