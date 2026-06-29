import { Inbox } from 'lucide-react';
import FilterTabs from './FilterTabs';
import TripRow from './TripRow';

export default function TripList({ trips, filter, onFilterChange }) {
  const filtered =
    filter === 'semua'
      ? trips
      : trips.filter((t) => t.status === filter);

  return (
    <div>
      {/* Section header + filter */}
      <div className="flex items-center justify-between gap-4 mb-3 flex-wrap">
        <h2 className="text-[15px] font-semibold text-text-primary">Paket SPJ — Juni 2026</h2>
        <FilterTabs active={filter} onChange={onFilterChange} />
      </div>

      {/* Panel */}
      <div className="bg-white border border-border rounded-lg overflow-hidden">
        {/* Column header — desktop only */}
        <div className="hidden md:grid border-b border-border px-4 py-2" style={{ gridTemplateColumns: '22% 42% 20% 16%' }}>
          {['PELAKSANA', 'PERJALANAN', 'STATUS', 'AKSI'].map((col) => (
            <span key={col} className="text-[11px] font-medium uppercase tracking-[0.08em] text-text-muted">
              {col}
            </span>
          ))}
        </div>

        {/* Rows */}
        {filtered.length > 0 ? (
          filtered.map((trip) => <TripRow key={trip.id} trip={trip} />)
        ) : (
          <div className="flex flex-col items-center justify-center py-16 gap-3 text-center px-6">
            <Inbox size={40} className="text-text-muted" />
            <p className="text-text-secondary text-sm">Tidak ada paket SPJ dengan status ini.</p>
            <button
              onClick={() => onFilterChange('semua')}
              className="text-brand text-sm hover:underline focus:outline-none"
            >
              Tampilkan semua paket →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
