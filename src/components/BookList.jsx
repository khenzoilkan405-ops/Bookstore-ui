import BookCard from "./BookCard";

export default function BookList({ books, onEdit, onDelete }) {
  if (books.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-brand-200 bg-white/60 py-16 text-center">
        <p className="font-display text-lg text-brand-700">
          Belum ada buku
        </p>
        <p className="mt-1 text-sm text-brand-500">
          Klik "+ Tambah Buku" untuk menambahkan buku pertamamu.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
