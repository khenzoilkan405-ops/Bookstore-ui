import { useEffect, useState } from "react";
import Modal from "./Modal";

const emptyForm = { title: "", author: "", year: "", price: "" };

export default function BookFormModal({ isOpen, mode, initialData, onClose, onSubmit }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  // Saat modal dibuka untuk edit, isi form dengan data buku lama.
  // Saat dibuka untuk tambah, kosongkan form.
  useEffect(() => {
    if (isOpen) {
      setForm(
        initialData
          ? {
              title: initialData.title,
              author: initialData.author,
              year: initialData.year,
              price: initialData.price,
            }
          : emptyForm
      );
      setErrors({});
    }
  }, [isOpen, initialData]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function validate() {
    const newErrors = {};
    if (!form.title.trim()) newErrors.title = "Judul wajib diisi";
    if (!form.author.trim()) newErrors.author = "Penulis wajib diisi";
    if (!form.year || Number(form.year) <= 0)
      newErrors.year = "Tahun tidak valid";
    if (!form.price || Number(form.price) <= 0)
      newErrors.price = "Harga tidak valid";
    return newErrors;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    onSubmit({
      title: form.title.trim(),
      author: form.author.trim(),
      year: Number(form.year),
      price: Number(form.price),
    });
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <h2 className="font-display text-xl font-semibold text-brand-900">
        {mode === "edit" ? "Edit Buku" : "Tambah Buku"}
      </h2>
      <p className="mt-1 text-sm text-brand-500">
        {mode === "edit"
          ? "Perbarui data buku di bawah ini."
          : "Isi detail buku baru di bawah ini."}
      </p>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <div>
          <label className="block text-sm font-medium text-brand-700">
            Judul Buku
          </label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Contoh: Laskar Pelangi"
            className="mt-1 w-full rounded-lg border border-brand-200 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100"
          />
          {errors.title && (
            <p className="mt-1 text-xs text-red-600">{errors.title}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-brand-700">
            Penulis
          </label>
          <input
            type="text"
            name="author"
            value={form.author}
            onChange={handleChange}
            placeholder="Contoh: Andrea Hirata"
            className="mt-1 w-full rounded-lg border border-brand-200 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100"
          />
          {errors.author && (
            <p className="mt-1 text-xs text-red-600">{errors.author}</p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-brand-700">
              Tahun Terbit
            </label>
            <input
              type="number"
              name="year"
              value={form.year}
              onChange={handleChange}
              placeholder="2005"
              className="mt-1 w-full rounded-lg border border-brand-200 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100"
            />
            {errors.year && (
              <p className="mt-1 text-xs text-red-600">{errors.year}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-brand-700">
              Harga (Rp)
            </label>
            <input
              type="number"
              name="price"
              value={form.price}
              onChange={handleChange}
              placeholder="85000"
              className="mt-1 w-full rounded-lg border border-brand-200 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100"
            />
            {errors.price && (
              <p className="mt-1 text-xs text-red-600">{errors.price}</p>
            )}
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-brand-200 px-4 py-2 text-sm font-medium text-brand-700 transition hover:bg-brand-50"
          >
            Batal
          </button>
          <button
            type="submit"
            className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-700"
          >
            {mode === "edit" ? "Simpan Perubahan" : "Tambah Buku"}
          </button>
        </div>
      </form>
    </Modal>
  );
}
