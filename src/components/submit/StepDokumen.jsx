import { useState } from 'react';
import { Camera, X } from 'lucide-react';

const INSTRUCTIONS = {
  spt: 'Unggah foto atau scan SPT yang sudah ditandatangani oleh PA atau KPA Anda.',
  sppd: 'Unggah SPPD yang sudah ditandatangani dan distempel oleh instansi tujuan.',
  rincian: 'Unggah rincian biaya perjalanan dinas yang sudah diisi lengkap.',
  transport: 'Unggah tiket atau bukti pembayaran transportasi (bus, kereta, pesawat, dll).',
  hotel: 'Unggah kwitansi atau nota pembayaran hotel atau penginapan.',
  laporan: 'Unggah laporan tertulis hasil kegiatan perjalanan dinas Anda.',
  hadir: 'Unggah daftar hadir, absensi, atau sertifikat kehadiran jika tersedia.',
};

export default function StepDokumen({ documents, docIndex, uploads, onUpload, onSkip, onNext, onBack }) {
  const [dragging, setDragging] = useState(false);
  const doc = documents[docIndex];
  const uploaded = uploads[doc.id];

  function handleFile(file) {
    if (!file) return;
    const url = URL.createObjectURL(file);
    onUpload(doc.id, { name: file.name, url });
  }

  function handleInputChange(e) {
    handleFile(e.target.files[0]);
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragging(false);
    handleFile(e.dataTransfer.files[0]);
  }

  const isLast = docIndex === documents.length - 1;

  return (
    <div className="space-y-4">
      {/* Progress indicator */}
      <p className="text-[12px] text-text-muted font-medium">
        Dokumen {docIndex + 1} dari {documents.length}
      </p>

      {/* Document name */}
      <h2 className="text-[17px] font-bold text-text-primary">{doc.name}</h2>

      {/* Instruction */}
      <p className="text-[14px] text-text-secondary">
        {INSTRUCTIONS[doc.id] || 'Unggah dokumen ini.'}
      </p>

      {/* Upload area */}
      {uploaded ? (
        <div className="border border-brand rounded-lg p-4 bg-brand-light flex items-center gap-3">
          {uploaded.url && uploaded.name?.match(/\.(jpg|jpeg|png|gif|webp)$/i) ? (
            <img src={uploaded.url} alt="Preview" className="w-16 h-16 object-cover rounded" />
          ) : (
            <div className="w-16 h-16 rounded bg-brand/10 flex items-center justify-center text-brand text-xs font-medium text-center px-1">
              {uploaded.name?.split('.').pop()?.toUpperCase() || 'FILE'}
            </div>
          )}
          <div className="flex-1 min-w-0">
            <p className="text-[13px] font-medium text-text-primary truncate">{uploaded.name}</p>
            <p className="text-[12px] text-status-green">Berhasil diunggah</p>
          </div>
          <button
            onClick={() => onUpload(doc.id, null)}
            className="text-text-muted hover:text-text-primary focus:outline-none"
            aria-label="Hapus file"
          >
            <X size={18} />
          </button>
        </div>
      ) : (
        <label
          className={`flex flex-col items-center justify-center gap-3 border-2 border-dashed rounded-lg p-8 cursor-pointer transition-colors ${
            dragging ? 'border-brand bg-brand-light' : 'border-border hover:border-brand hover:bg-brand-light/50'
          }`}
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
        >
          <Camera size={32} className="text-text-muted" />
          <span className="text-brand font-semibold text-[15px]">Ambil foto atau pilih file</span>
          <span className="text-text-muted text-[12px]">JPG, PNG, PDF — maks. 10 MB</span>
          <input
            type="file"
            accept="image/*,application/pdf"
            capture="environment"
            className="sr-only"
            onChange={handleInputChange}
          />
        </label>
      )}

      {/* Ganti link */}
      {uploaded && (
        <label className="block text-center text-[13px] text-brand hover:underline cursor-pointer">
          Ganti file
          <input
            type="file"
            accept="image/*,application/pdf"
            capture="environment"
            className="sr-only"
            onChange={handleInputChange}
          />
        </label>
      )}

      {/* Next button */}
      <button
        onClick={onNext}
        className="w-full min-h-[48px] bg-brand hover:bg-brand-dark text-white font-semibold text-base rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
        style={{ fontSize: '16px' }}
      >
        {isLast ? 'Lihat Ringkasan →' : 'Dokumen Berikutnya →'}
      </button>

      {/* Skip */}
      <button
        onClick={onSkip}
        className="w-full text-center text-[13px] text-text-muted hover:text-text-secondary focus:outline-none py-1"
      >
        Lewati dokumen ini (belum tersedia)
      </button>
    </div>
  );
}
