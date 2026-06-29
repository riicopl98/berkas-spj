export default function SubmitHeader({ trip }) {
  if (!trip) return null;

  return (
    <div className="bg-white border-l-4 border-brand rounded-lg p-5 mb-5">
      <p className="text-brand font-semibold text-sm">BERKAS</p>
      <h1 className="text-[18px] font-bold text-text-primary mt-1">
        Pengumpulan Dokumen Perjalanan Dinas
      </h1>
      <p className="text-[14px] text-text-secondary mt-2">
        {trip.traveler.name} · {trip.destination} ·{' '}
        {trip.dateStart} s.d. {trip.dateEnd}
      </p>
      <p className="text-[13px] text-text-muted mt-0.5">
        {trip.purpose} — {trip.budgetLine.code}
      </p>
    </div>
  );
}
