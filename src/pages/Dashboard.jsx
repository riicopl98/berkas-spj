import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import TripList from '../components/dashboard/TripList';
import Sidebar from '../components/dashboard/Sidebar';

export default function Dashboard() {
  const [filter, setFilter] = useState('semua');
  const { trips, setIsModalOpen } = useApp();

  return (
    <div className="max-w-[1280px] mx-auto px-10 max-md:px-4 py-5 min-h-[calc(100vh-56px)]">
      {/* 2-column layout */}
      <div className="flex gap-6 max-lg:flex-col">
        {/* Left: trip list (~68%) */}
        <div className="flex-1 min-w-0">
          <TripList trips={trips} filter={filter} onFilterChange={setFilter} />
        </div>

        {/* Right: sidebar (~28%), hidden on mobile */}
        <div className="hidden lg:block w-72 shrink-0">
          <Sidebar />
        </div>

        {/* Tablet: sidebar below list */}
        <div className="lg:hidden">
          <Sidebar />
        </div>
      </div>

      {/* Mobile FAB */}
      <button
        onClick={() => setIsModalOpen(true)}
        className="lg:hidden fixed bottom-6 right-4 z-30 w-14 h-14 bg-brand hover:bg-brand-dark text-white rounded-full shadow-lg flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2 transition-colors"
        aria-label="Buat paket SPJ baru"
      >
        <Plus size={24} />
      </button>
    </div>
  );
}
