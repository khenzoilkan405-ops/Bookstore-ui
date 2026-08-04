import Modal from "./Modal";

export default function ConfirmDeleteModal({ isOpen, book, onClose, onConfirm }) {
  if (!book) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <h2 className="font-display text-xl font-semibold text-brand-900">
        Hapus Buku?
      </h2>
      <p className="mt-2 text-sm text-brand-600">
        Apakah kamu yakin ingin menghapus buku{" "}
        <span className="font-semibold text-brand-900">"{book.title}"</span>?
        Tindakan ini tidak dapat dibatalkan.
      </p>

      <div className="mt-6 flex justify-end gap-3">
        <button
          onClick={onClose}
          className="rounded-lg border border-brand-200 px-4 py-2 text-sm font-medium text-brand-700 transition hover:bg-brand-50"
        >
          Batal
        </button>
        <button
          onClick={() => onConfirm(book)}
          className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700"
        >
          Ya, Hapus
        </button>
      </div>
    </Modal>
  );
}
