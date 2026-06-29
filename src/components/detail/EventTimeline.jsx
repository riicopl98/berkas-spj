export default function EventTimeline({ events }) {
  return (
    <div className="bg-white border border-border rounded-lg overflow-hidden">
      <div className="px-5 py-4 border-b border-border">
        <h2 className="text-[15px] font-semibold text-text-primary">Riwayat Aktivitas</h2>
      </div>
      <div className="px-5 py-4">
        <div className="relative">
          {/* Dotted left border */}
          <div className="absolute left-[7px] top-2 bottom-2 border-l-2 border-dashed border-border" />
          <ul className="space-y-5">
            {events.map((event, i) => (
              <li key={i} className="flex gap-4 relative">
                {/* Dot */}
                <div className="w-[15px] h-[15px] rounded-full bg-brand-light border-2 border-brand shrink-0 mt-0.5 relative z-10" />
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] text-text-secondary">{event.description}</p>
                  <p className="text-[12px] text-text-muted mt-0.5">{event.timestamp} · {event.actor}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
