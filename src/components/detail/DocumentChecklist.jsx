import { CheckCircle2, Clock, MinusCircle } from 'lucide-react';

function DocIcon({ status }) {
  if (status === 'received') {
    return <CheckCircle2 size={20} className="text-status-green shrink-0" />;
  }
  if (status === 'waiting') {
    return <Clock size={20} className="text-status-blue shrink-0" />;
  }
  // missing or skipped
  return <MinusCircle size={20} className="text-status-amber shrink-0" />;
}

function statusLabel(status, receivedAt) {
  if (status === 'received') return `Diterima ${receivedAt}`;
  if (status === 'waiting') return 'Menunggu dari PPTK';
  if (status === 'skipped') return 'Dilewati oleh PPTK';
  return 'Belum diterima';
}

export default function DocumentChecklist({ documents }) {
  return (
    <div className="bg-white border border-border rounded-lg overflow-hidden">
      <div className="px-5 py-4 border-b border-border">
        <h2 className="text-[15px] font-semibold text-text-primary">Dokumen yang Diperlukan</h2>
      </div>
      <div className="divide-y divide-border">
        {documents.map((doc) => (
          <div key={doc.id} className="flex items-center gap-4 px-5 py-4">
            <DocIcon status={doc.status} />
            <div className="flex-1 min-w-0">
              <p className="text-[14px] font-medium text-text-primary">{doc.name}</p>
              <p className="text-[12px] text-text-muted mt-0.5">
                {statusLabel(doc.status, doc.receivedAt)}
              </p>
            </div>
            <div className="shrink-0">
              {doc.status === 'received' ? (
                <button className="text-[13px] text-brand hover:underline focus:outline-none focus:ring-2 focus:ring-brand rounded">
                  Lihat
                </button>
              ) : (
                <span className="text-[13px] text-text-muted">—</span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
