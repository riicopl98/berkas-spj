import { Check } from 'lucide-react';

const STEPS = ['Identitas', 'Dokumen', 'Konfirmasi'];

export default function StepProgress({ current }) {
  return (
    <div className="flex items-center gap-2 mb-6">
      {STEPS.map((label, idx) => {
        const stepNum = idx + 1;
        const isDone = stepNum < current;
        const isActive = stepNum === current;

        return (
          <div key={label} className="flex items-center gap-2 flex-1">
            <div className="flex items-center gap-2 min-w-0">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 ${
                  isDone
                    ? 'bg-brand text-white'
                    : isActive
                    ? 'bg-brand text-white'
                    : 'border-2 border-border text-text-muted bg-white'
                }`}
              >
                {isDone ? <Check size={14} /> : stepNum}
              </div>
              <span
                className={`text-[13px] font-medium truncate ${
                  isActive ? 'text-brand' : isDone ? 'text-text-secondary' : 'text-text-muted'
                }`}
              >
                {stepNum}. {label}
              </span>
            </div>
            {idx < STEPS.length - 1 && (
              <div className={`flex-1 h-px mx-1 ${isDone ? 'bg-brand' : 'bg-border'}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}
