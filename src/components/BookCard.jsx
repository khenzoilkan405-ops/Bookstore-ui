import { formatRupiah } from "../utils/formatRupiah";

export default function BookCard({ book, onEdit, onDelete }) {
  return (
    <div className="group flex flex-col justify-between rounded-2xl border border-brand-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div>
        <span className="inline-block rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-600">
          {book.year}
        </span>
        <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-brand-900">
          {book.title}
        </h3>
        <div>
        <img
          src={book.photo}
          alt={book.title}
          className="mt-3 h-full w-full object-cover corner-rounded-lg"
        />
        </div>
        <p className="mt-1 text-sm text-brand-600">oleh {book.author}</p>
      </div>

      <div className="mt-5 flex items-center justify-between">
        <p className="font-display text-xl font-semibold text-brand-800">
          {formatRupiah(book.price)}
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(book)}
            className="rounded-lg border border-brand-200 px-3 py-1.5 text-sm font-medium text-brand-700 transition hover:bg-brand-50"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(book)}
            className="rounded-lg border border-red-200 px-3 py-1.5 text-sm font-medium text-red-600 transition hover:bg-red-50"
          >
            Hapus
          </button>
        </div>
      </div>
    </div>
  );
}
