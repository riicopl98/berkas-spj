import { useApp } from '../../context/AppContext';

export default function Sidebar() {
  const { trips, setIsModalOpen, showToast } = useApp();

  const lengkap = trips.filter((t) => t.status === 'lengkap').length;
  const total = trips.length;
  const belumLengkap = total - lengkap;
  const pct = total > 0 ? Math.round((lengkap / total) * 1000) / 10 : 0;

  function handleDownloadAll() {
    showToast(`Mengunduh ${lengkap} paket lengkap...`);
  }

  return (
    <aside className="space-y-4">
      {/* Label */}
      <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-text-muted">Aksi Cepat</p>

      {/* Primary CTA */}
      <button
        onClick={() => setIsModalOpen(true)}
        className="w-full bg-brand hover:bg-brand-dark text-white font-semibold text-[14px] py-3 px-4 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
      >
        + Buat Paket SPJ Baru
      </button>

      {/* Secondary */}
      <button
        onClick={handleDownloadAll}
        className="w-full bg-white border border-border text-text-primary font-semibold text-[14px] py-3 px-4 rounded-md hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-brand"
      >
        Unduh Semua yang Lengkap
      </button>

      {/* Deadline panel */}
      <div className="bg-brand-light rounded-lg p-5 mt-2">
        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-brand">Deadline LPJ</p>
        <p className="text-[24px] font-bold text-brand mt-1">10 Juli 2026</p>
        <div className="mt-3 space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-semibold text-brand">Siap LPJ</span>
            <span className="text-[13px] font-semibold text-brand">{lengkap} paket</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-semibold text-status-amber">Belum lengkap</span>
            <span className="text-[13px] font-semibold text-status-amber">{belumLengkap} paket</span>
          </div>
        </div>
        {/* Progress bar */}
        <div className="mt-3 bg-[#d0ece8] rounded-full h-2 w-full overflow-hidden">
          <div
            className="bg-brand h-2 rounded-full transition-all"
            style={{ width: `${pct}%` }}
          />
        </div>
        <p className="text-[12px] text-text-muted mt-1.5">
          {lengkap} dari {total} paket ({pct.toFixed(1).replace('.', ',')}%)
        </p>
      </div>
    </aside>
  );
}
