import { Loader2 } from 'lucide-react';
import { ResearchLifecycleStatus } from '../../types/thinknet';

export const RESEARCH_LIFECYCLE_STATUSES: ResearchLifecycleStatus[] = [
  'Proposed',
  'In Design',
  'Prototyping',
  'Evaluating',
  'Validated',
];

const statusTextColor: Record<ResearchLifecycleStatus, string> = {
  Proposed: 'text-amber-300',
  'In Design': 'text-sky-300',
  Prototyping: 'text-indigo-300',
  Evaluating: 'text-cyan-300',
  Validated: 'text-emerald-300',
};

interface StatusLifecycleSelectorProps {
  value: ResearchLifecycleStatus;
  onChange: (next: ResearchLifecycleStatus) => void;
  saving?: boolean;
  label?: string;
  compact?: boolean;
}

export function StatusLifecycleSelector({
  value,
  onChange,
  saving = false,
  label = 'Lifecycle Status',
  compact = false,
}: StatusLifecycleSelectorProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="font-mono uppercase tracking-wider text-slate-400">{label}</span>
        <span className={`inline-flex items-center gap-1.5 font-mono ${statusTextColor[value]}`}>
          {saving && <Loader2 className="h-3 w-3 animate-spin text-[#38BDF8]" />}
          <span>Active: {value}</span>
        </span>
      </div>

      <div
        role="group"
        aria-label={label}
        className={`flex flex-wrap gap-1 rounded-md border border-white/[0.08] bg-[#07090E] ${
          compact ? 'p-1' : 'p-1.5'
        }`}
      >
        {RESEARCH_LIFECYCLE_STATUSES.map((st) => {
          const active = value === st;
          return (
            <button
              key={st}
              type="button"
              disabled={saving}
              onClick={() => onChange(st)}
              aria-pressed={active}
              className={`sci-chip rounded px-2.5 py-1.5 font-mono text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors disabled:opacity-60 ${
                active
                  ? 'bg-[#3B82F6] text-white shadow-[0_0_14px_-4px_rgba(59,130,246,0.6)]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {st}
            </button>
          );
        })}
      </div>

      {!compact && (
        <p className="text-[11px] text-slate-500 leading-relaxed">
          Proposed items represent active research hypotheses or planned specifications—not finished capability claims.
        </p>
      )}
    </div>
  );
}
