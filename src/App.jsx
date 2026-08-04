import { useState } from "react";
import BookList from "./components/BookList";
import BookFormModal from "./components/BookFormModal";
import ConfirmDeleteModal from "./components/ConfirmDeleteModal";
import { initialBooks } from "./data/initialBooks";

export default function App() {
  const [books, setBooks] = useState(initialBooks);

  // Modal tambah/edit
  const [formModal, setFormModal] = useState({
    isOpen: false,
    mode: "add", // "add" | "edit"
    book: null,
  });

  // Modal konfirmasi hapus
  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    book: null,
  });

  function openAddModal() {
    setFormModal({ isOpen: true, mode: "add", book: null });
  }

  function openEditModal(book) {
    setFormModal({ isOpen: true, mode: "edit", book });
  }

  function closeFormModal() {
    setFormModal({ isOpen: false, mode: "add", book: null });
  }

  function handleFormSubmit(data) {
    if (formModal.mode === "edit") {
      setBooks((prev) =>
        prev.map((b) =>
          b.id === formModal.book.id ? { ...b, ...data } : b
        )
      );
    } else {
      const newId =
        books.length > 0 ? Math.max(...books.map((b) => b.id)) + 1 : 1;
      setBooks((prev) => [...prev, { id: newId, ...data }]);
    }
    closeFormModal();
  }

  function openDeleteModal(book) {
    setDeleteModal({ isOpen: true, book });
  }

  function closeDeleteModal() {
    setDeleteModal({ isOpen: false, book: null });
  }

  function handleConfirmDelete(book) {
    setBooks((prev) => prev.filter((b) => b.id !== book.id));
    closeDeleteModal();
  }

  return (
    <div className="min-h-screen bg-brand-50">
<header className="border-b border-brand-100 bg-white">
  <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
    <p className="text-xs font-medium uppercase tracking-wider text-brand-500">
      BookStore KaRa
    </p>
    <div className="mt-1 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div className="flex items-center gap-4">
        <img src="/logo.png" alt="Logo" className="h-14 w-14 shrink-0" />
        <div>
          <h1 className="font-display text-3xl font-semibold text-brand-900">
            Daftar Buku
          </h1>
          <p className="mt-1 text-sm text-brand-500">
            Daftar buku yang tersedia di toko buku KaRa. Kamu bisa menambahkan, mengedit, atau menghapus buku sesuai kebutuhan.
          </p>
        </div>
      </div>
      <button
        onClick={openAddModal}
        className="w-fit rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-brand-700"
      >
        + Tambah Buku
      </button>
    </div>
  </div>
</header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <BookList
          books={books}
          onEdit={openEditModal}
          onDelete={openDeleteModal}
        />
      </main>

      <BookFormModal
        isOpen={formModal.isOpen}
        mode={formModal.mode}
        initialData={formModal.book}
        onClose={closeFormModal}
        onSubmit={handleFormSubmit}
      />

      <ConfirmDeleteModal
        isOpen={deleteModal.isOpen}
        book={deleteModal.book}
        onClose={closeDeleteModal}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
