const config = {
  lengkap: {
    label: 'Lengkap',
    bg: 'bg-status-green-bg',
    text: 'text-status-green',
  },
  'perlu-perhatian': {
    label: 'Perlu Perhatian',
    bg: 'bg-status-amber-bg',
    text: 'text-status-amber',
  },
  menunggu: {
    label: 'Menunggu',
    bg: 'bg-status-blue-bg',
    text: 'text-status-blue',
  },
};

export default function StatusBadge({ status, size = 'sm' }) {
  const c = config[status] ?? config.menunggu;
  return (
    <span
      className={`inline-flex items-center rounded-full font-semibold ${c.bg} ${c.text} ${
        size === 'lg' ? 'text-sm px-3 py-1' : 'text-[12px] px-2.5 py-0.5'
      }`}
    >
      {c.label}
    </span>
  );
}
