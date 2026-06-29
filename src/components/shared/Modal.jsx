import { useState } from 'react';
import { X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const emptyForm = {
  namaPPTK: '',
  tujuan: '',
  tanggalBerangkat: '',
  tanggalKembali: '',
  keperluan: '',
  kodeAnggaran: '521219',
};

export default function Modal() {
  const { isModalOpen, setIsModalOpen, addTrip, showToast } = useApp();
  const [form, setForm] = useState(emptyForm);

  if (!isModalOpen) return null;

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    addTrip(form);
    setForm(emptyForm);
    setIsModalOpen(false);
    showToast('Paket dibuat. Link PPTK telah disalin.');
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4"
      onClick={(e) => { if (e.target === e.currentTarget) setIsModalOpen(false); }}
    >
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h2 className="text-base font-semibold text-text-primary">Buat Paket SPJ Baru</h2>
          <button
            onClick={() => setIsModalOpen(false)}
            className="text-text-muted hover:text-text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-brand rounded"
            aria-label="Tutup modal"
          >
            <X size={18} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1" htmlFor="namaPPTK">
              Nama PPTK
            </label>
            <input
              id="namaPPTK"
              name="namaPPTK"
              type="text"
              required
              value={form.namaPPTK}
              onChange={handleChange}
              placeholder="Masukkan nama lengkap PPTK"
              className="w-full border border-border rounded-md px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-brand"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1" htmlFor="tujuan">
              Tujuan Perjalanan
            </label>
            <input
              id="tujuan"
              name="tujuan"
              type="text"
              required
              value={form.tujuan}
              onChange={handleChange}
              placeholder="Kota tujuan"
              className="w-full border border-border rounded-md px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-brand"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-text-secondary mb-1" htmlFor="tanggalBerangkat">
                Tanggal Berangkat
              </label>
              <input
                id="tanggalBerangkat"
                name="tanggalBerangkat"
                type="date"
                required
                value={form.tanggalBerangkat}
                onChange={handleChange}
                className="w-full border border-border rounded-md px-3 py-2 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-brand"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-text-secondary mb-1" htmlFor="tanggalKembali">
                Tanggal Kembali
              </label>
              <input
                id="tanggalKembali"
                name="tanggalKembali"
                type="date"
                required
                value={form.tanggalKembali}
                onChange={handleChange}
                className="w-full border border-border rounded-md px-3 py-2 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-brand"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1" htmlFor="keperluan">
              Tujuan / Keperluan
            </label>
            <input
              id="keperluan"
              name="keperluan"
              type="text"
              required
              value={form.keperluan}
              onChange={handleChange}
              placeholder="Nama kegiatan atau agenda"
              className="w-full border border-border rounded-md px-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-brand"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1" htmlFor="kodeAnggaran">
              Kode Anggaran
            </label>
            <select
              id="kodeAnggaran"
              name="kodeAnggaran"
              value={form.kodeAnggaran}
              onChange={handleChange}
              className="w-full border border-border rounded-md px-3 py-2 text-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-brand bg-white"
            >
              <option value="521219">521219 — Perjalanan Dinas Biasa</option>
              <option value="521213">521213 — Perjalanan Dinas Dalam Kota</option>
            </select>
          </div>
          <div className="pt-2">
            <button
              type="submit"
              className="w-full bg-brand hover:bg-brand-dark text-white font-semibold text-sm py-2.5 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
            >
              Buat &amp; Salin Link PPTK
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
