import type { Book } from "../types/Book";

interface Props {
  books: Book[];
  onDeleteBook: (id: string) => void;
  onToggleRead: (id: string) => void;
}

export default function BookList({ books, onDeleteBook, onToggleRead }: Props) {
  if (books.length === 0) {
    return (
      <div className="book-list">
        <h2>Daftar Buku</h2>
        <div className="empty-state">
          📖 Rak buku masih kosong. Tambahkan buku pertama Anda!
        </div>
      </div>
    );
  }

  return (
    <div className="book-list">
      <h2>Daftar Buku ({books.length})</h2>
      <div className="books-container">
        {books.map((book) => (
          <div
            key={book.id}
            className={`book-item ${book.isRead ? "read" : ""}`}
          >
            <div className="book-info">
              <h3>{book.title}</h3>
              <p>✍️ Oleh: {book.author}</p>
              <span
                className={`status-badge ${book.isRead ? "read" : "unread"}`}
              >
                {book.isRead ? "✅ Selesai dibaca" : "⏳ Belum dibaca"}
              </span>
            </div>
            <div className="book-actions">
              <button
                onClick={() => onToggleRead(book.id)}
                className={`btn-status ${book.isRead ? "read" : "unread"}`}
              >
                {book.isRead ? "↶ Tandai Belum" : "✓ Tandai Selesai"}
              </button>
              <button
                onClick={() => onDeleteBook(book.id)}
                className="btn-delete"
              >
                🗑️ Hapus
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
