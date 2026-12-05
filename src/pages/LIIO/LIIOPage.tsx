import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, FlaskConical } from 'lucide-react';
import {
  LIIOObservatoryConsole,
  LIIOTargetProfileId,
} from '../../components/visualizations/LIIOObservatoryConsole';
import { ResearchImage } from '../../components/shared/ResearchImage';
import { visualAssets } from '../../data/visualAssets';
import { liioCapabilities, liioConnectedPillars } from '../../data/research/liio';
import { getLLMResearchSeries } from '../../data/researchSeries';
import { useResearchWorkspaceStore } from '../../hooks/useResearchWorkspaceStore';
import { LIIOCapability } from '../../types/thinknet';

const categories: Array<'All' | LIIOCapability['category']> = [
  'All',
  'Structural',
  'Attention & MLP',
  'Representational',
  'Experimental',
];

function resolveLiioSystemRoute(sys: string): string {
  const s = sys.toLowerCase();
  if (s.includes('safety') || s.includes('interpret')) return '/safety';
  if (s.includes('eval')) return '/research/evaluation';
  if (s.includes('arch')) return '/infrastructure/model-architecture-research';
  if (s.includes('train') || s.includes('distill')) return '/research/training';
  return '/research/register';
}

function parseProfileParam(val: string | null): LIIOTargetProfileId {
  if (val === 'mythor' || val === 'companionverse' || val === 'zero2system') {
    return val;
  }
  return 'baseline';
}

export function LIIOPage() {
  const [searchParams] = useSearchParams();
  const initialProfile = parseProfileParam(searchParams.get('initiative'));
  const linkedEpisodeSlug = searchParams.get('episode');

  const [categoryFilter, setCategoryFilter] = useState<'All' | LIIOCapability['category']>('All');
  const [selectedCapId, setSelectedCapId] = useState<string>(liioCapabilities[0].id);
  const { state, getSeriesStatus } = useResearchWorkspaceStore();
  const llmSeries = useMemo(() => getLLMResearchSeries(), []);
  const liioLinkedNotes = useMemo(
    () => state.logs.filter((entry) => Boolean(entry.liioModuleUsed)),
    [state.logs]
  );

  const visibleCapabilities = useMemo(() => {
    if (categoryFilter === 'All') return liioCapabilities;
    return liioCapabilities.filter((c) => c.category === categoryFilter);
  }, [categoryFilter]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="border-b border-white/[0.08] pb-10 grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-center">
          <p className="font-mono text-xs uppercase tracking-wider text-[#38BDF8]">
            Shared LLM Research &amp; Interpretability Platform
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl text-balance">
            LIIO — LLM Internal Intelligence Observatory
          </h1>
          <p className="mt-4 text-base text-slate-300 leading-relaxed">
            Probe, visualize, and experimentally test internal transformer computations. LIIO serves
            as ThinkNet&apos;s shared observability instrument across MYTHOR, COMPANIONVERSE, and
            ZERO2SYSTEM—connecting model loading, architecture experiments, evaluation, and safety.
          </p>
          {linkedEpisodeSlug && (
            <div className="mt-4 rounded-md border border-[#38BDF8]/35 bg-[#0B1220] px-3.5 py-2 font-mono text-xs text-slate-200">
              Active Context Bridge: Inspecting target trace profile for{' '}
              <span className="text-[#38BDF8]">{initialProfile.toUpperCase()}</span> · Episode{' '}
              <span className="text-white">{linkedEpisodeSlug}</span>
            </div>
          )}
        </div>

        <div className="lg:col-span-5 overflow-hidden rounded-lg border border-white/[0.08] sci-panel">
          <ResearchImage
            src={visualAssets.liioOptics.src}
            alt={visualAssets.liioOptics.alt}
            caption={visualAssets.liioOptics.caption}
            aspectClass="aspect-video lg:h-full"
            interactive
          />
        </div>
      </header>

      {/* Interactive Scientific Instrument Console */}
      <section className="py-10 border-b border-white/[0.08]">
        <LIIOObservatoryConsole initialProfile={initialProfile} />
      </section>

      {/* Supported LLM Research Series & Experimentation Pipeline */}
      <section className="py-10 border-b border-white/[0.08] space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-[#38BDF8]">
              Shared Platform Integration
            </span>
            <h2 className="mt-1 font-display text-xl font-bold text-white">
              Supported LLM Research Series &amp; Model Experiments
            </h2>
            <p className="mt-1 text-xs text-slate-400 max-w-3xl">
              LIIO is not a standalone episode or domain—it inspects checkpoints loaded from
              ThinkNet&apos;s three LLM Research Series alongside architecture and evaluation runs.
            </p>
          </div>
          <span className="font-mono text-xs text-slate-400">
            {liioLinkedNotes.length} Notebook Logs Linked to LIIO
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {llmSeries.map((series) => {
            const currentStatus = getSeriesStatus(series.id, series.status);
            const noteCount = liioLinkedNotes.filter((l) => l.seriesId === series.id).length;
            return (
              <Link
                key={series.id}
                to={`/series/${series.slug}`}
                className="sci-panel group flex flex-col justify-between rounded-lg border border-white/[0.08] bg-[#0B0E17] p-5 space-y-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-[#38BDF8]">{series.code} · {series.subfield}</span>
                    <span className="text-amber-300">{currentStatus}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white group-hover:text-[#38BDF8] transition-colors">
                    {series.name}
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{series.subtitle}</p>
                </div>

                <div className="border-t border-white/[0.06] pt-3 flex items-center justify-between font-mono text-[11px] text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <FlaskConical className="h-3.5 w-3.5 text-[#38BDF8]" />
                    {series.episodeIds.length} Episodes · {noteCount} LIIO logs
                  </span>
                  <span className="text-[#38BDF8]">Open Series →</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Five Direct Ecosystem Integrations */}
      <section className="py-10 border-b border-white/[0.08]">
        <div className="mb-5">
          <h2 className="font-display text-xl font-bold text-white">
            Connected ThinkNet Intelligence Pillars
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            LIIO links internal transformer mechanics directly to architecture, training, evaluation, research intelligence, and AI safety.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {liioConnectedPillars.map((pillar) => (
            <Link
              key={pillar.name}
              to={pillar.route}
              className="sci-panel group flex flex-col justify-between rounded-lg border border-white/[0.08] bg-[#0B0E17] p-4"
            >
              <div className="space-y-1.5">
                <h3 className="font-display text-sm font-semibold text-white group-hover:text-[#38BDF8] transition-colors">
                  {pillar.name}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">{pillar.detail}</p>
              </div>
              <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-medium text-[#38BDF8]">
                Open <ArrowRight className="h-3 w-3 transition-transform duration-150 group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* All 10 Proposed Capabilities */}
      <section className="pt-12">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-white">
              Ten Proposed Observatory Capabilities
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Filter by category or click any instrument card and integration chip to jump across ThinkNet.
            </p>
          </div>

          <div className="flex flex-wrap gap-1 rounded-lg border border-white/[0.08] bg-[#0B0E17] p-1">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`sci-chip rounded px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 ${
                  categoryFilter === cat
                    ? 'bg-[#3B82F6] text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {visibleCapabilities.map((cap) => {
            const focused = selectedCapId === cap.id;
            return (
              <article
                key={cap.id}
                id={cap.id}
                onClick={() => setSelectedCapId(cap.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedCapId(cap.id);
                  }
                }}
                className={`sci-panel cursor-pointer scroll-mt-24 rounded-lg border bg-[#0B0E17] p-6 space-y-3 ${
                  focused ? 'border-[#38BDF8]/70' : 'border-white/[0.08]'
                }`}
              >
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-mono text-[#38BDF8]">Capability {cap.number}</span>
                  <span className="font-mono text-slate-500">{cap.category}</span>
                </div>
                <h3 className="font-display text-lg font-bold text-white">{cap.name}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{cap.description}</p>
                <div className="rounded border border-white/[0.06] bg-[#07090E] p-3 text-xs text-slate-400 leading-relaxed">
                  <span className="font-mono text-slate-300 uppercase mr-2">Research Focus:</span>
                  {cap.researchFocus}
                </div>
                <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[11px] font-mono">
                  <span className="text-slate-500 mr-1">Integrations:</span>
                  {cap.connectedSystems.map((sys) => (
                    <Link
                      key={sys}
                      to={resolveLiioSystemRoute(sys)}
                      onClick={(e) => e.stopPropagation()}
                      className="sci-chip rounded border border-white/[0.08] bg-[#07090E] px-2 py-0.5 text-slate-300 hover:text-[#38BDF8]"
                    >
                      {sys} →
                    </Link>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
