import { SATKER } from '../../data/mockData';

export default function SatkerBar() {
  return (
    <div className="bg-bg-section border-b border-border">
      <div className="max-w-[1280px] mx-auto px-10 max-md:px-4 py-3 flex items-center justify-between gap-4 flex-wrap">
        <p className="text-[13px]">
          <span className="text-text-muted">Satuan Kerja: </span>
          <span className="text-text-primary font-semibold">{SATKER.name}</span>
        </p>
        <p className="text-[13px] text-text-muted">NPWP Satker: {SATKER.npwp}</p>
      </div>
    </div>
  );
}
