import { FormEvent, useMemo, useState } from 'react';
import { AlertCircle, BookOpen, CheckCircle2, Loader2, Plus, RefreshCw, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { liioCapabilities } from '../../data/research/liio';
import { useResearchWorkspaceStore } from '../../hooks/useResearchWorkspaceStore';
import {
  ResearchLogEntry,
  ResearchLogEntryType,
  ResearchLogVerificationStatus,
} from '../../types/thinknet';

interface ResearchNotebookPanelProps {
  seriesId: string;
  seriesName: string;
  episodeId?: string;
  episodeTitle?: string;
  challengeId?: string;
  challengeName?: string;
  supportsLIIO?: boolean;
}

const ENTRY_TYPES: ResearchLogEntryType[] = ['Hypothesis', 'Experiment', 'Finding', 'Result'];
const VERIFICATION_STATES: ResearchLogVerificationStatus[] = [
  'Proposed',
  'Observed',
  'Verified',
  'Inconclusive',
];

const verificationTone: Record<ResearchLogVerificationStatus, string> = {
  Proposed: 'text-amber-300 border-amber-500/30 bg-amber-950/20',
  Observed: 'text-sky-300 border-sky-500/30 bg-sky-950/20',
  Verified: 'text-emerald-300 border-emerald-500/30 bg-emerald-950/20',
  Inconclusive: 'text-slate-300 border-white/15 bg-white/[0.04]',
};

export function ResearchNotebookPanel({
  seriesId,
  seriesName,
  episodeId,
  episodeTitle,
  challengeId,
  challengeName,
  supportsLIIO = false,
}: ResearchNotebookPanelProps) {
  const { state, loading, saving, error, retryLoad, addLogEntry, deleteLogEntry } =
    useResearchWorkspaceStore();

  const [formOpen, setFormOpen] = useState(false);
  const [entryType, setEntryType] = useState<ResearchLogEntryType>('Hypothesis');
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [metricsOrObservation, setMetricsOrObservation] = useState('');
  const [liioModuleUsed, setLiioModuleUsed] = useState('');
  const [verificationStatus, setVerificationStatus] =
    useState<ResearchLogVerificationStatus>('Proposed');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  const scopedLogs = useMemo(() => {
    return state.logs.filter((log) => {
      if (log.seriesId !== seriesId) return false;
      if (episodeId) return log.episodeId === episodeId;
      if (challengeId) return log.challengeId === challengeId;
      return true;
    });
  }, [state.logs, seriesId, episodeId, challengeId]);

  const scopeLabel = episodeTitle
    ? `Episode: ${episodeTitle}`
    : challengeName
      ? `Challenge: ${challengeName}`
      : `Series: ${seriesName}`;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setValidationError(null);
    setSavedNotice(false);

    if (title.trim().length < 3) {
      setValidationError('Please enter a concise title (at least 3 characters).');
      return;
    }
    if (summary.trim().length < 10) {
      setValidationError('Please provide a clear hypothesis, method, or observation summary (at least 10 characters).');
      return;
    }

    const ok = await addLogEntry({
      seriesId,
      episodeId,
      challengeId,
      entryType,
      title: title.trim(),
      summary: summary.trim(),
      metricsOrObservation: metricsOrObservation.trim() || undefined,
      liioModuleUsed: liioModuleUsed || undefined,
      verificationStatus,
    });

    if (ok) {
      setTitle('');
      setSummary('');
      setMetricsOrObservation('');
      setLiioModuleUsed('');
      setVerificationStatus('Proposed');
      setFormOpen(false);
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 2600);
    }
  };

  return (
    <section
      aria-label="Research Notebook and Experimental Findings"
      className="rounded-lg border border-white/[0.1] bg-[#0B0E17] p-6 space-y-5"
    >
      {/* Header Row */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-mono uppercase tracking-wider text-[#38BDF8]">
              Research Notebook &amp; Experimental Ledger
            </span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span className="font-mono text-slate-400">{scopeLabel}</span>
          </div>
          <h3 className="mt-1 font-display text-xl font-bold text-white">
            Recorded Hypotheses, Experiments &amp; Findings ({scopedLogs.length})
          </h3>
        </div>

        <button
          type="button"
          onClick={() => setFormOpen((prev) => !prev)}
          className="sci-btn inline-flex items-center gap-2 rounded-md bg-[#3B82F6] px-4 py-2 text-xs font-medium text-white hover:bg-[#2563EB] whitespace-nowrap shrink-0"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>{formOpen ? 'Close Entry Form' : 'Record Research Note'}</span>
        </button>
      </div>

      {/* API Error Banner */}
      {error && (
        <div
          role="alert"
          className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-md border border-rose-500/40 bg-rose-950/25 px-4 py-3 text-xs"
        >
          <div className="flex items-center gap-2 text-rose-200">
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" />
            <span>{error}</span>
          </div>
          <button
            type="button"
            onClick={retryLoad}
            className="inline-flex items-center gap-1.5 rounded border border-rose-400/40 px-2.5 py-1 font-mono text-[11px] text-rose-200 hover:bg-rose-500/20 whitespace-nowrap shrink-0"
          >
            <RefreshCw className="h-3 w-3" />
            <span>Retry Sync</span>
          </button>
        </div>
      )}

      {/* Save Confirmation */}
      {savedNotice && (
        <div className="flex items-center gap-2 rounded-md border border-emerald-500/40 bg-emerald-950/25 px-4 py-2.5 text-xs text-emerald-200">
          <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
          <span>Research entry persisted to the ThinkNet workspace ledger.</span>
        </div>
      )}

      {/* Creation Form */}
      {formOpen && (
        <form
          onSubmit={handleSubmit}
          className="rounded-lg border border-[#38BDF8]/30 bg-[#07090E] p-5 space-y-4"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="nb-entry-type"
                className="block font-mono text-[11px] uppercase tracking-wider text-slate-400"
              >
                Record Classification
              </label>
              <select
                id="nb-entry-type"
                value={entryType}
                onChange={(e) => setEntryType(e.target.value as ResearchLogEntryType)}
                className="w-full rounded-md border border-white/[0.12] bg-[#0B0E17] px-3 py-2 text-sm text-white focus:border-[#3B82F6] focus:outline-none"
              >
                {ENTRY_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="nb-verification"
                className="block font-mono text-[11px] uppercase tracking-wider text-slate-400"
              >
                Verification Status
              </label>
              <select
                id="nb-verification"
                value={verificationStatus}
                onChange={(e) =>
                  setVerificationStatus(e.target.value as ResearchLogVerificationStatus)
                }
                className="w-full rounded-md border border-white/[0.12] bg-[#0B0E17] px-3 py-2 text-sm text-white focus:border-[#3B82F6] focus:outline-none"
              >
                {VERIFICATION_STATES.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="nb-title"
              className="block font-mono text-[11px] uppercase tracking-wider text-slate-400"
            >
              Title / Experiment Identifier
            </label>
            <input
              id="nb-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., GQA vs MLA induction head retention on 64K code context"
              className="w-full rounded-md border border-white/[0.12] bg-[#0B0E17] px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-[#3B82F6] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="nb-summary"
              className="block font-mono text-[11px] uppercase tracking-wider text-slate-400"
            >
              Hypothesis, Setup, or Finding Summary
            </label>
            <textarea
              id="nb-summary"
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Describe controlled inputs, failure conditions, architectural assumptions, or observed outcomes..."
              className="w-full rounded-md border border-white/[0.12] bg-[#0B0E17] px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-[#3B82F6] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="nb-metrics"
                className="block font-mono text-[11px] uppercase tracking-wider text-slate-400"
              >
                Measured Metrics or Observation (Optional)
              </label>
              <input
                id="nb-metrics"
                type="text"
                value={metricsOrObservation}
                onChange={(e) => setMetricsOrObservation(e.target.value)}
                placeholder="e.g., Exact-match pass@1 under 4K token budget"
                className="w-full rounded-md border border-white/[0.12] bg-[#0B0E17] px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-[#3B82F6] focus:outline-none"
              />
            </div>

            {supportsLIIO && (
              <div className="space-y-1.5">
                <label
                  htmlFor="nb-liio"
                  className="block font-mono text-[11px] uppercase tracking-wider text-slate-400"
                >
                  LIIO Instrument Link (Optional)
                </label>
                <select
                  id="nb-liio"
                  value={liioModuleUsed}
                  onChange={(e) => setLiioModuleUsed(e.target.value)}
                  className="w-full rounded-md border border-white/[0.12] bg-[#0B0E17] px-3 py-2 text-xs text-white focus:border-[#3B82F6] focus:outline-none"
                >
                  <option value="">None linked</option>
                  {liioCapabilities.map((cap) => (
                    <option key={cap.id} value={`${cap.number}. ${cap.name}`}>
                      LIIO {cap.number} — {cap.name}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {validationError && (
            <p className="text-xs text-rose-400" role="alert">
              {validationError}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
            <button
              type="button"
              onClick={() => {
                setFormOpen(false);
                setValidationError(null);
              }}
              className="rounded-md border border-white/[0.12] px-3.5 py-2 text-xs text-slate-300 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="sci-btn inline-flex items-center gap-2 rounded-md bg-[#3B82F6] px-4 py-2 text-xs font-medium text-white hover:bg-[#2563EB] disabled:opacity-50"
            >
              {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              <span>Save to Workspace Ledger</span>
            </button>
          </div>
        </form>
      )}

      {/* Loading Skeleton */}
      {loading ? (
        <div className="space-y-3">
          {[0, 1].map((idx) => (
            <div
              key={idx}
              className="animate-pulse rounded-md border border-white/[0.06] bg-[#07090E] p-4 space-y-2"
            >
              <div className="h-3 w-40 rounded bg-white/[0.08]" />
              <div className="h-4 w-2/3 rounded bg-white/[0.06]" />
            </div>
          ))}
        </div>
      ) : scopedLogs.length === 0 ? (
        /* Honest Empty State */
        <div className="rounded-md border border-white/[0.07] bg-[#07090E] px-6 py-8 text-center space-y-2">
          <BookOpen className="mx-auto h-6 w-6 text-slate-500" />
          <p className="text-sm font-medium text-slate-300">
            No recorded experiments or findings yet for this scope.
          </p>
          <p className="text-xs text-slate-500 max-w-lg mx-auto leading-relaxed">
            Use &ldquo;Record Research Note&rdquo; above to log hypotheses, benchmark configurations,
            LIIO observations, or verified experimental results.
          </p>
        </div>
      ) : (
        /* Recorded Entries */
        <div className="space-y-3">
          {scopedLogs.map((entry: ResearchLogEntry) => (
            <article
              key={entry.id}
              className="rounded-md border border-white/[0.08] bg-[#07090E] p-4 space-y-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[#38BDF8]">{entry.entryType}</span>
                  <span
                    className={`rounded border px-2 py-0.5 font-mono text-[11px] ${verificationTone[entry.verificationStatus]}`}
                  >
                    {entry.verificationStatus}
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">
                    {new Date(entry.createdAt).toLocaleString()}
                  </span>
                </div>

                <button
                  type="button"
                  disabled={saving}
                  onClick={() => deleteLogEntry(entry.id)}
                  aria-label={`Delete research note ${entry.title}`}
                  className="inline-flex items-center gap-1 rounded border border-white/[0.08] px-2 py-1 text-[11px] text-slate-400 hover:border-rose-500/40 hover:text-rose-300 disabled:opacity-50"
                >
                  <Trash2 className="h-3 w-3" />
                  <span>Remove</span>
                </button>
              </div>

              <h4 className="font-display text-base font-semibold text-white">{entry.title}</h4>
              <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-wrap">
                {entry.summary}
              </p>

              {(entry.metricsOrObservation || entry.liioModuleUsed) && (
                <div className="flex flex-wrap items-center gap-4 border-t border-white/[0.06] pt-2.5 text-[11px] font-mono">
                  {entry.metricsOrObservation && (
                    <span className="text-slate-300">
                      <span className="text-slate-500 uppercase mr-1.5">Observation:</span>
                      {entry.metricsOrObservation}
                    </span>
                  )}
                  {entry.liioModuleUsed && (
                    <Link to="/liio" className="text-[#38BDF8] hover:underline">
                      {entry.liioModuleUsed} →
                    </Link>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
