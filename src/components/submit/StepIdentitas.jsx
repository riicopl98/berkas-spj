export default function StepIdentitas({ trip, onNext }) {
  return (
    <div className="space-y-5">
      <div>
        <label className="block text-sm font-medium text-text-secondary mb-1.5" htmlFor="nama">
          Nama Lengkap
        </label>
        <input
          id="nama"
          type="text"
          readOnly
          value={trip.traveler.name}
          className="w-full border border-border rounded-lg px-4 py-3 text-base text-text-primary bg-bg-section cursor-not-allowed focus:outline-none"
          style={{ fontSize: '16px' }}
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-text-secondary mb-1.5" htmlFor="nip">
          NIP
        </label>
        <input
          id="nip"
          type="text"
          readOnly
          value={trip.traveler.nip || '—'}
          className="w-full border border-border rounded-lg px-4 py-3 text-base text-text-primary bg-bg-section cursor-not-allowed focus:outline-none"
          style={{ fontSize: '16px' }}
        />
      </div>
      <p className="text-[13px] text-text-muted">
        Periksa bahwa nama dan NIP Anda sudah benar sebelum melanjutkan.
      </p>
      <button
        onClick={onNext}
        className="w-full min-h-[48px] bg-brand hover:bg-brand-dark text-white font-semibold text-base rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2"
        style={{ fontSize: '16px' }}
      >
        Lanjutkan →
      </button>
    </div>
  );
}
