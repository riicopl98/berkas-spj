const TABS = [
  { key: 'semua', label: 'Semua' },
  { key: 'lengkap', label: 'Lengkap' },
  { key: 'perlu-perhatian', label: 'Perlu Perhatian' },
  { key: 'menunggu', label: 'Menunggu' },
];

export default function FilterTabs({ active, onChange }) {
  return (
    <div className="flex gap-2 overflow-x-auto scrollbar-hide flex-nowrap">
      {TABS.map((tab) => (
        <button
          key={tab.key}
          onClick={() => onChange(tab.key)}
          className={`shrink-0 px-3 py-1.5 rounded-md text-sm font-medium border transition-colors focus:outline-none focus:ring-2 focus:ring-brand ${
            active === tab.key
              ? 'bg-white border-brand text-brand'
              : 'bg-transparent border-border text-text-secondary hover:bg-gray-50'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
