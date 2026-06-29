import { useState } from 'react';
import { CheckCircle2, SkipForward, Clock } from 'lucide-react';

export default function StepKonfirmasi({ documents, uploads, skipped, onSubmit, submittedAt }) {
  const [loading, setLoading] = useState(false);

  function handleSubmit() {
    setLoading(true);
    setTimeout(() => {
      onSubmit();
      setLoading(false);
    }, 1000);
  }

  if (submittedAt) {
    return (
      <div className="flex flex-col items-center text-center py-8 gap-4">
        <div className="w-16 h-16 rounded-full bg-status-green-bg flex items-center justify-center">
          <CheckCircle2 size={36} className="text-status-green" />
        </div>
        <h2 className="text-[20px] font-bold text-text-primary">Dokumen berhasil dikirim!</h2>
        <p className="text-[14px] text-text-secondary">Tim keuangan akan memeriksa dokumen Anda.</p>
        <p className="text-[12px] text-text-muted">Dikirim pada: {submittedAt}</p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <h2 className="text-[17px] font-bold text-text-primary">Ringkasan Dokumen</h2>
      <p className="text-[13px] text-text-muted">
        Periksa kembali dokumen Anda sebelum mengirim.
      </p>

      {/* Doc summary */}
      <div className="border border-border rounded-lg divide-y divide-border overflow-hidden">
        {documents.map((doc) => {
          const isUploaded = !!uploads[doc.id];
          const isSkipped = skipped.includes(doc.id);

          return (
            <div key={doc.id} className="flex items-center gap-3 px-4 py-3">
              {isUploaded ? (
                <CheckCircle2 size={18} className="text-status-green shrink-0" />
              ) : isSkipped ? (
                <SkipForward size={18} className="text-text-muted shrink-0" />
              ) : (
                <Clock size={18} className="text-status-amber shrink-0" />
              )}
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-medium text-text-primary truncate">{doc.name}</p>
              </div>
              <span
                className={`text-[12px] font-semibold ${
                  isUploaded
                    ? 'text-status-green'
                    : isSkipped
                    ? 'text-text-muted'
                    : 'text-status-amber'
                }`}
              >
                {isUploaded ? 'Diunggah' : isSkipped ? 'Dilewati' : 'Belum diunggah'}
              </span>
            </div>
          );
        })}
      </div>

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="w-full min-h-[48px] bg-brand hover:bg-brand-dark disabled:opacity-70 text-white font-semibold text-base rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
        style={{ fontSize: '16px' }}
      >
        {loading ? 'Mengirim...' : 'Kirim Sekarang'}
      </button>
    </div>
  );
}
