import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { useApp } from '../context/AppContext';
import TripHeader from '../components/detail/TripHeader';
import DocumentChecklist from '../components/detail/DocumentChecklist';
import EventTimeline from '../components/detail/EventTimeline';

export default function DetailView() {
  const { tripId } = useParams();
  const navigate = useNavigate();
  const { trips } = useApp();

  const trip = trips.find((t) => t.id === tripId);

  if (!trip) {
    return (
      <div className="max-w-[1280px] mx-auto px-10 max-md:px-4 py-10 text-center">
        <p className="text-text-secondary text-sm">Paket SPJ tidak ditemukan.</p>
        <button
          onClick={() => navigate('/')}
          className="mt-4 text-brand text-sm hover:underline focus:outline-none"
        >
          ← Kembali ke Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-[1280px] mx-auto px-10 max-md:px-4 py-5">
      {/* Breadcrumb */}
      <button
        onClick={() => navigate('/')}
        className="flex items-center gap-1.5 text-brand text-sm hover:underline mb-5 focus:outline-none focus:ring-2 focus:ring-brand rounded"
      >
        <ArrowLeft size={16} />
        Kembali ke Dashboard
      </button>

      {/* Trip header */}
      <div className="mb-5">
        <TripHeader trip={trip} />
      </div>

      {/* 2-column: checklist + timeline (desktop), stacked (mobile) */}
      <div className="flex gap-5 max-lg:flex-col">
        <div className="flex-1 min-w-0">
          <DocumentChecklist documents={trip.documents} />
        </div>
        <div className="lg:w-80 shrink-0">
          <EventTimeline events={trip.events} />
        </div>
      </div>

      {/* Action bar — tampil untuk trip menunggu */}
      {trip.status === 'menunggu' && (
        <div className="mt-5 bg-status-blue-bg border border-status-blue/20 rounded-lg px-5 py-4 flex items-center justify-between gap-4 flex-wrap">
          <div>
            <p className="text-[13px] font-semibold text-status-blue">Halaman Pengumpulan PPTK</p>
            <p className="text-[12px] text-text-muted mt-0.5">
              Bagikan link ini ke {trip.traveler.name} untuk mengunggah dokumen.
            </p>
          </div>
          <button
            onClick={() => navigate(`/submit/${trip.id}`)}
            className="flex items-center gap-2 bg-status-blue text-white font-semibold text-sm px-4 py-2.5 rounded-md hover:opacity-90 transition-opacity focus:outline-none focus:ring-2 focus:ring-status-blue focus:ring-offset-2 whitespace-nowrap"
          >
            <ExternalLink size={15} />
            Buka Halaman PPTK
          </button>
        </div>
      )}
    </div>
  );
}
