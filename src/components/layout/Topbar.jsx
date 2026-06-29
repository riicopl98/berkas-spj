import { Menu } from 'lucide-react';
import { useState } from 'react';
import { BENDAHARA, DEADLINE } from '../../data/mockData';

export default function Topbar({ onMenuOpen }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-border">
      <div className="max-w-[1280px] mx-auto px-10 max-md:px-4 h-14 flex items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex flex-col leading-tight shrink-0">
          <span className="text-brand font-bold text-lg tracking-tight">BERKAS</span>
          <span className="text-text-muted text-xs hidden sm:block">Pengelolaan SPJ Perjalanan Dinas</span>
        </div>

        {/* LPJ Pill — center, hidden on mobile */}
        <div className="hidden md:flex items-center gap-1.5 bg-brand-light text-brand text-sm font-medium px-4 py-1.5 rounded-full">
          <span className="text-status-green text-base leading-none">●</span>
          <span>17 dari 23 paket siap LPJ</span>
        </div>

        {/* Right: date + user — hidden on mobile */}
        <div className="hidden md:flex items-center gap-4">
          <div className="flex flex-col items-end leading-tight">
            <span className="text-text-primary font-bold text-sm">{DEADLINE.month}</span>
            <span className="text-text-muted text-xs">Deadline LPJ: {DEADLINE.date}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-brand flex items-center justify-center text-white text-xs font-bold shrink-0">
              {BENDAHARA.initials}
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-text-primary font-semibold text-[13px]">{BENDAHARA.name}</span>
              <span className="text-text-muted text-xs">{BENDAHARA.role} · {BENDAHARA.unit}</span>
            </div>
          </div>
        </div>

        {/* Mobile: hamburger */}
        <button
          className="md:hidden text-text-muted focus:outline-none focus:ring-2 focus:ring-brand rounded p-1"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Buka menu"
        >
          <Menu size={22} />
        </button>
      </div>

      {/* Mobile LPJ banner */}
      <div className="md:hidden bg-brand-light border-t border-border px-4 py-1.5 flex items-center gap-1.5">
        <span className="text-status-green text-sm">●</span>
        <span className="text-brand text-xs font-medium">17 dari 23 paket siap LPJ · Deadline: {DEADLINE.date}</span>
      </div>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-border px-4 py-3 flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-brand flex items-center justify-center text-white text-xs font-bold shrink-0">
            {BENDAHARA.initials}
          </div>
          <div>
            <p className="text-text-primary font-semibold text-sm">{BENDAHARA.name}</p>
            <p className="text-text-muted text-xs">{BENDAHARA.role} · {BENDAHARA.unit}</p>
          </div>
        </div>
      )}
    </header>
  );
}
