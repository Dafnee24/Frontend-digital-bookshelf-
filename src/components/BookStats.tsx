import type { Book } from "../types/Book";

interface Props {
  books: Book[];
}

export default function BookStats({ books }: Props) {
  const total = books.length;
  const read = books.filter((book) => book.isRead).length;
  const unread = total - read;
  const percentage = total > 0 ? Math.round((read / total) * 100) : 0;

  return (
    <div className="book-stats">
      <h2>📊 Statistik Membaca</h2>
      <div className="stats-grid">
        <div className="stat-item total">
          <span className="stat-number">{total}</span>
          <span className="stat-label">Total Buku</span>
        </div>
        <div className="stat-item completed">
          <span className="stat-number">{read}</span>
          <span className="stat-label">Selesai Dibaca</span>
        </div>
        <div className="stat-item pending">
          <span className="stat-number">{unread}</span>
          <span className="stat-label">Belum Dibaca</span>
        </div>
        <div className="stat-item progress">
          <span className="stat-number">{percentage}%</span>
          <span className="stat-label">Progress</span>
        </div>
      </div>
      {total > 0 && (
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
      )}
    </div>
  );
}
