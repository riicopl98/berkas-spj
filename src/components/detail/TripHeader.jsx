import StatusBadge from '../dashboard/StatusBadge';

function formatDate(dateStr) {
  const [y, m, d] = dateStr.split('-');
  const months = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
  return `${parseInt(d)} ${months[parseInt(m)-1]} ${y}`;
}

export default function TripHeader({ trip }) {
  return (
    <div className="bg-white border border-border rounded-lg p-6 space-y-4">
      {/* Name + status */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-[18px] font-bold text-text-primary">{trip.traveler.name}</h1>
          <p className="text-[14px] text-text-muted mt-0.5">{trip.traveler.unit} · {trip.traveler.division}</p>
        </div>
        <StatusBadge status={trip.status} size="lg" />
      </div>

      {/* Trip details */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 border-t border-border">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-text-muted mb-1">Destinasi</p>
          <p className="text-[14px] font-medium text-text-primary">{trip.destination}</p>
          <p className="text-[13px] text-text-secondary">
            {formatDate(trip.dateStart)} – {formatDate(trip.dateEnd)} · {trip.durationDays} hari
          </p>
        </div>
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-text-muted mb-1">Keperluan</p>
          <p className="text-[14px] font-medium text-text-primary">{trip.purpose}</p>
        </div>
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-text-muted mb-1">Kode Anggaran</p>
          <p className="text-[14px] font-medium text-text-primary">{trip.budgetLine.code}</p>
          <p className="text-[13px] text-text-secondary">{trip.budgetLine.label}</p>
        </div>
      </div>

      {/* Meta */}
      <div className="flex gap-4 text-[12px] text-text-muted flex-wrap border-t border-border pt-3">
        {trip.linkSentAt && (
          <span>Link PPTK dikirim: <strong className="text-text-secondary">{trip.linkSentAt}</strong></span>
        )}
        {trip.events.length > 0 && (
          <span>
            Terakhir diperbarui:{' '}
            <strong className="text-text-secondary">
              {trip.events[trip.events.length - 1].timestamp}
            </strong>
          </span>
        )}
        {trip.traveler.nip && (
          <span>NIP: <strong className="text-text-secondary">{trip.traveler.nip}</strong></span>
        )}
      </div>
    </div>
  );
}
