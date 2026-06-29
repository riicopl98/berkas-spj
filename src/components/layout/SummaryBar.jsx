import { useApp } from '../../context/AppContext';

function MetricCol({ number, label, colorClass, borderColor }) {
  return (
    <div
      className="flex-1 flex flex-col justify-center px-6 py-5 border-r last:border-r-0 border-border"
      style={{ borderTop: `3px solid ${borderColor}` }}
    >
      <span className={`text-[36px] font-bold leading-none ${colorClass}`}>{number}</span>
      <span className="text-text-secondary text-[13px] mt-1.5 whitespace-pre-line">{label}</span>
    </div>
  );
}

export default function SummaryBar() {
  const { trips } = useApp();

  const total = trips.length;
  const lengkap = trips.filter((t) => t.status === 'lengkap').length;
  const perlu = trips.filter((t) => t.status === 'perlu-perhatian').length;
  const menunggu = trips.filter((t) => t.status === 'menunggu').length;

  return (
    <div className="bg-white border-b border-border">
      <div className="max-w-[1280px] mx-auto">
        <div className="flex max-sm:grid max-sm:grid-cols-2 divide-x divide-border max-sm:divide-x-0">
          <MetricCol
            number={total}
            label={'Total paket SPJ\nbulan ini'}
            colorClass="text-text-primary"
            borderColor="#1a7a6e"
          />
          <MetricCol
            number={lengkap}
            label={'Lengkap\nsiap untuk LPJ'}
            colorClass="text-status-green"
            borderColor="#2e7d32"
          />
          <MetricCol
            number={perlu}
            label={'Perlu perhatian'}
            colorClass="text-status-amber"
            borderColor="#b45309"
          />
          <MetricCol
            number={menunggu}
            label={'Menunggu dokumen\ndari PPTK'}
            colorClass="text-status-blue"
            borderColor="#1565c0"
          />
        </div>
      </div>
    </div>
  );
}
