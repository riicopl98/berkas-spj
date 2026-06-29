import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Download } from 'lucide-react';
import StatusBadge from './StatusBadge';
import { useApp } from '../../context/AppContext';

function formatDateRange(start, end, duration) {
  const [sy, sm, sd] = start.split('-');
  const [ey, em, ed] = end.split('-');
  const months = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agt','Sep','Okt','Nov','Des'];
  if (sm === em) {
    return `${parseInt(sd)}–${parseInt(ed)} ${months[parseInt(sm)-1]} ${sy} · ${duration} hari`;
  }
  return `${parseInt(sd)} ${months[parseInt(sm)-1]}–${parseInt(ed)} ${months[parseInt(em)-1]} ${sy} · ${duration} hari`;
}

export default function TripRow({ trip }) {
  const navigate = useNavigate();
  const { showToast } = useApp();
  const [feedback, setFeedback] = useState(null);

  const receivedCount = trip.documents.filter((d) => d.status === 'received').length;
  const skippedCount = trip.documents.filter((d) => d.status === 'skipped').length;
  const docLabel = `${receivedCount + skippedCount}/${trip.documents.length} dokumen diterima`;

  function sendFeedback(msg) {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 2000);
  }

  function handleDownload() {
    showToast(`Mengunduh paket SPJ ${trip.traveler.name}...`);
    setTimeout(() => showToast(`Selesai ✓ — ${trip.traveler.name}`), 1500);
  }

  const dateLabel = formatDateRange(trip.dateStart, trip.dateEnd, trip.durationDays);

  return (
    <div className="border-b border-border last:border-b-0 px-4 py-5 flex gap-4 max-sm:flex-col">
      {/* Desktop: 4-column grid */}
      <div className="hidden md:grid w-full" style={{ gridTemplateColumns: '22% 42% 20% 16%' }}>
        {/* PELAKSANA */}
        <div className="pr-4">
          <p className="text-[14px] font-semibold text-text-primary leading-tight">{trip.traveler.name}</p>
          <p className="text-[12px] text-text-muted mt-0.5">{trip.traveler.unit} · {trip.traveler.division}</p>
        </div>

        {/* PERJALANAN */}
        <div className="pr-4">
          <p className="text-[14px] font-medium text-text-primary">
            {trip.destination}
            <span className="text-text-secondary font-normal"> · {dateLabel}</span>
          </p>
          <p className="text-[13px] text-text-secondary mt-0.5">{trip.purpose}</p>
          <p className="text-[12px] text-text-muted mt-0.5">{trip.budgetLine.code} — {trip.budgetLine.label}</p>
        </div>

        {/* STATUS */}
        <div className="pr-4">
          <StatusBadge status={trip.status} />
          {trip.status === 'lengkap' && (
            <>
              <p className="text-[12px] text-text-secondary mt-1">{docLabel}</p>
              {trip.taxNote && <p className="text-[12px] text-text-muted italic mt-0.5">{trip.taxNote}</p>}
            </>
          )}
          {trip.status === 'perlu-perhatian' && trip.issues.map((issue, i) => (
            <p key={i} className="text-[12px] text-text-secondary mt-1">{issue}</p>
          ))}
          {trip.status === 'menunggu' && trip.issues.map((issue, i) => (
            <p key={i} className="text-[12px] text-text-secondary mt-1">{issue}</p>
          ))}
        </div>

        {/* AKSI */}
        <div className="flex flex-col gap-2 items-start">
          {trip.status === 'lengkap' && (
            <button
              onClick={handleDownload}
              className="text-[13px] font-semibold text-text-primary border border-border px-3 py-1.5 rounded-md hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-brand flex items-center gap-1.5"
            >
              <Download size={14} />
              Unduh Paket SPJ
            </button>
          )}
          {trip.status === 'perlu-perhatian' && (
            <>
              {feedback ? (
                <span className="text-[13px] text-brand font-medium">{feedback}</span>
              ) : (
                <button
                  onClick={() => {
                    if (trip.issues[0]?.includes('Kwitansi') && trip.issues[0]?.includes('tidak sesuai')) {
                      sendFeedback('Permintaan klarifikasi dikirim ✓');
                    } else {
                      sendFeedback('Pengingat dikirim ✓');
                    }
                  }}
                  className={`text-[13px] font-semibold px-3 py-1.5 rounded-md border transition-colors focus:outline-none focus:ring-2 focus:ring-brand ${
                    trip.issues[0]?.includes('tidak sesuai')
                      ? 'border-status-amber text-status-amber hover:bg-status-amber-bg'
                      : 'border-status-amber text-status-amber hover:bg-status-amber-bg'
                  }`}
                >
                  {trip.issues[0]?.includes('tidak sesuai') ? 'Minta Klarifikasi' : 'Kirim Pengingat'}
                </button>
              )}
              <button
                onClick={() => navigate(`/detail/${trip.id}`)}
                className="text-[13px] text-brand hover:underline focus:outline-none"
              >
                Lihat Detail
              </button>
            </>
          )}
          {trip.status === 'menunggu' && (
            <>
              {feedback ? (
                <span className="text-[13px] text-brand font-medium">{feedback}</span>
              ) : (
                <button
                  onClick={() => sendFeedback('Link dikirim ulang ✓')}
                  className="text-[13px] font-semibold px-3 py-1.5 rounded-md border border-status-blue text-status-blue hover:bg-status-blue-bg transition-colors focus:outline-none focus:ring-2 focus:ring-brand"
                >
                  Kirim Ulang Link
                </button>
              )}
              <button
                onClick={() => navigate(`/detail/${trip.id}`)}
                className="text-[13px] text-brand hover:underline focus:outline-none"
              >
                Lihat Detail
              </button>
              <button
                onClick={() => navigate(`/submit/${trip.id}`)}
                className="text-[13px] text-text-muted hover:text-brand hover:underline focus:outline-none"
              >
                Buka Halaman PPTK →
              </button>
            </>
          )}
        </div>
      </div>

      {/* Mobile: stacked card */}
      <div className="md:hidden w-full space-y-2">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[14px] font-semibold text-text-primary">{trip.traveler.name}</p>
            <p className="text-[12px] text-text-muted">{trip.traveler.unit} · {trip.traveler.division}</p>
          </div>
          <StatusBadge status={trip.status} />
        </div>
        <div>
          <p className="text-[13px] font-medium text-text-primary">{trip.destination} · {dateLabel}</p>
          <p className="text-[12px] text-text-secondary">{trip.purpose}</p>
          <p className="text-[12px] text-text-muted">{trip.budgetLine.code}</p>
        </div>
        {trip.issues.map((issue, i) => (
          <p key={i} className="text-[12px] text-text-secondary">{issue}</p>
        ))}
        {trip.status === 'lengkap' && (
          <p className="text-[12px] text-text-secondary">{docLabel}</p>
        )}
        <div className="flex gap-2 pt-1 flex-wrap">
          {trip.status === 'lengkap' && (
            <button
              onClick={handleDownload}
              className="min-h-[48px] flex-1 text-sm font-semibold text-text-primary border border-border px-3 py-2 rounded-md hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-brand"
            >
              Unduh Paket SPJ
            </button>
          )}
          {trip.status === 'perlu-perhatian' && (
            <>
              {feedback ? (
                <span className="text-[13px] text-brand font-medium self-center">{feedback}</span>
              ) : (
                <button
                  onClick={() => sendFeedback(trip.issues[0]?.includes('tidak sesuai') ? 'Permintaan klarifikasi dikirim ✓' : 'Pengingat dikirim ✓')}
                  className="min-h-[48px] flex-1 text-sm font-semibold border border-status-amber text-status-amber px-3 py-2 rounded-md hover:bg-status-amber-bg transition-colors focus:outline-none focus:ring-2 focus:ring-brand"
                >
                  {trip.issues[0]?.includes('tidak sesuai') ? 'Minta Klarifikasi' : 'Kirim Pengingat'}
                </button>
              )}
              <button
                onClick={() => navigate(`/detail/${trip.id}`)}
                className="min-h-[48px] text-sm text-brand px-3 py-2 rounded-md hover:bg-brand-light transition-colors focus:outline-none focus:ring-2 focus:ring-brand"
              >
                Lihat Detail
              </button>
            </>
          )}
          {trip.status === 'menunggu' && (
            <>
              {feedback ? (
                <span className="text-[13px] text-brand font-medium self-center">{feedback}</span>
              ) : (
                <button
                  onClick={() => sendFeedback('Link dikirim ulang ✓')}
                  className="min-h-[48px] flex-1 text-sm font-semibold border border-status-blue text-status-blue px-3 py-2 rounded-md hover:bg-status-blue-bg transition-colors focus:outline-none focus:ring-2 focus:ring-brand"
                >
                  Kirim Ulang Link
                </button>
              )}
              <button
                onClick={() => navigate(`/detail/${trip.id}`)}
                className="min-h-[48px] text-sm text-brand px-3 py-2 rounded-md hover:bg-brand-light transition-colors focus:outline-none focus:ring-2 focus:ring-brand"
              >
                Lihat Detail
              </button>
              <button
                onClick={() => navigate(`/submit/${trip.id}`)}
                className="w-full text-left text-[13px] text-text-muted hover:text-brand hover:underline focus:outline-none pt-1"
              >
                Buka Halaman PPTK →
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
