import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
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
    </div>
  );
}
