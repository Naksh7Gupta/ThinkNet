import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Microscope, Sparkles, Trophy } from 'lucide-react';
import {
  getEnvironmentsForResearchEpisode,
  getEnvironmentsForResearchSeries,
  getResearchEpisodesBySeriesSlug,
  getResearchSeriesBySlug,
  researchSeriesCatalog,
} from '../../data/researchSeries';
import { visualAssets } from '../../data/visualAssets';
import { ResearchImage } from '../../components/shared/ResearchImage';
import { StatusLifecycleSelector } from '../../components/researchSeries/StatusLifecycleSelector';
import { ResearchNotebookPanel } from '../../components/researchSeries/ResearchNotebookPanel';
import { useResearchWorkspaceStore } from '../../hooks/useResearchWorkspaceStore';

export function ResearchSeriesDetailPage() {
  const { seriesSlug } = useParams<{ seriesSlug: string }>();
  const series = seriesSlug ? getResearchSeriesBySlug(seriesSlug) : undefined;
  const {
    state,
    saving,
    updateStatus,
    getSeriesStatus,
    getEpisodeStatus,
    getChallengeStatus,
  } = useResearchWorkspaceStore();

  const [selectedGroupId, setSelectedGroupId] = useState<string>('all');
  const [epQuery, setEpQuery] = useState<string>('');

  useEffect(() => {
    setSelectedGroupId('all');
    setEpQuery('');
  }, [seriesSlug]);

  const episodes = useMemo(
    () => (series ? getResearchEpisodesBySeriesSlug(series.slug) : []),
    [series]
  );

  const filteredEpisodes = useMemo(() => {
    const q = epQuery.trim().toLowerCase();
    return episodes.filter((ep) => {
      if (selectedGroupId !== 'all' && ep.groupId !== selectedGroupId) return false;
      if (!q) return true;
      return (
        ep.title.toLowerCase().includes(q) ||
        ep.code.toLowerCase().includes(q) ||
        ep.description.toLowerCase().includes(q) ||
        ep.technicalTopics.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [episodes, selectedGroupId, epQuery]);

  if (!series) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center space-y-5">
        <p className="font-mono text-xs uppercase tracking-wider text-amber-400">
          Series Record Not Found
        </p>
        <h1 className="font-display text-3xl font-bold text-white">
          Requested Research Series Could Not Be Located
        </h1>
        <p className="text-sm text-slate-400">
          Select one of the five registered ThinkNet Research Series below or return to the Research Series hub.
        </p>
        <div className="flex flex-wrap justify-center gap-2 pt-2">
          {researchSeriesCatalog.map((s) => (
            <Link
              key={s.id}
              to={`/series/${s.slug}`}
              className="sci-chip rounded-md border border-white/[0.12] bg-[#0B0E17] px-3.5 py-2 text-xs text-slate-200 hover:text-white"
            >
              {s.name}
            </Link>
          ))}
        </div>
        <div>
          <Link
            to="/series"
            className="sci-btn inline-flex items-center gap-2 rounded-md bg-[#3B82F6] px-4 py-2 text-xs font-medium text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to All Research Series</span>
          </Link>
        </div>
      </div>
    );
  }

  const asset = visualAssets.researchSeries[series.slug];
  const currentSeriesStatus = getSeriesStatus(series.id, series.status);
  const seriesEnvironments = getEnvironmentsForResearchSeries(series.slug);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-12">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
        <Link to="/environments" className="inline-flex items-center gap-1.5 hover:text-white">
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Series &amp; Environments</span>
        </Link>
        <span aria-hidden="true">/</span>
        <span className="font-mono text-[#38BDF8]">{series.subfieldPath}</span>
      </nav>

      {/* Series Header Hero */}
      <header className="grid grid-cols-1 gap-8 border-b border-white/[0.08] pb-10 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
              <span className="text-[#38BDF8]">{series.code}</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="text-slate-300">{series.domainName}</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="text-slate-400">{series.subfield}</span>
            </div>

            <h1 className="font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              {series.name}
            </h1>
            <p className="text-base font-medium text-slate-300">{series.subtitle}</p>
            <p className="font-mono text-sm text-[#38BDF8]">&ldquo;{series.tagline}&rdquo;</p>
            <p className="text-sm text-slate-300 leading-relaxed">{series.mission}</p>
          </div>

          <div className="rounded-lg border border-amber-500/25 bg-amber-950/15 p-4 text-xs text-slate-200 leading-relaxed">
            <span className="font-mono uppercase text-amber-300 mr-2">Research Positioning:</span>
            {series.positioningNote}
          </div>

          <StatusLifecycleSelector
            label="Series Research & Implementation Status"
            value={currentSeriesStatus}
            saving={saving}
            onChange={(next) => updateStatus('series', series.id, next)}
          />
        </div>

        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="overflow-hidden rounded-lg border border-white/[0.1] sci-panel">
            <ResearchImage
              src={asset.src}
              alt={asset.alt}
              caption={asset.caption}
              aspectClass="aspect-video"
              interactive
            />
          </div>

          <div className="grid grid-cols-3 gap-px overflow-hidden rounded-lg border border-white/[0.08] bg-white/[0.08]">
            <div className="bg-[#0B0E17] p-3.5">
              <p className="font-mono text-xl font-semibold text-white tabular-nums">
                {series.episodeGroups.length}
              </p>
              <p className="text-[11px] text-slate-400">Episode Groups</p>
            </div>
            <div className="bg-[#0B0E17] p-3.5">
              <p className="font-mono text-xl font-semibold text-white tabular-nums">
                {episodes.length}
              </p>
              <p className="text-[11px] text-slate-400">Episodes</p>
            </div>
            <div className="bg-[#0B0E17] p-3.5">
              <p className="font-mono text-xl font-semibold text-white tabular-nums">
                {series.challenges.length}
              </p>
              <p className="text-[11px] text-slate-400">
                {series.challenges.length === 1 ? 'Challenge' : 'Challenges'}
              </p>
            </div>
          </div>

          {series.supportsLIIO && (
            <Link
              to={`/liio?initiative=${series.slug}`}
              className="sci-panel group flex items-center justify-between gap-4 rounded-lg border border-[#38BDF8]/35 bg-[#0D1424] p-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 font-mono text-xs text-[#38BDF8]">
                  <Microscope className="h-4 w-4" />
                  <span>Connected Interpretability Platform</span>
                </div>
                <p className="text-xs text-slate-300">
                  Launch LIIO Observatory with {series.name} instrumentation loaded.
                </p>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-[#38BDF8] transition-transform group-hover:translate-x-1" />
            </Link>
          )}
        </div>
      </header>

      {/* Objectives, Research Areas & Related Systems */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6 rounded-lg border border-white/[0.08] bg-[#0B0E17] p-6 space-y-4">
          <h2 className="font-display text-xl font-bold text-white">Core Research Objectives</h2>
          <ul className="space-y-2.5 text-sm text-slate-300">
            {series.objectives.map((obj) => (
              <li key={obj} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
          <div className="border-t border-white/[0.06] pt-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-2">
              Primary Research Areas
            </p>
            <div className="flex flex-wrap gap-1.5">
              {series.researchAreas.map((area) => (
                <Link
                  key={area}
                  to={`/data-generator?topic=${encodeURIComponent(`${series.name}: ${area}`)}`}
                  className="sci-chip rounded border border-white/[0.08] bg-[#07090E] px-2.5 py-1 text-xs text-slate-300 hover:text-white"
                >
                  {area}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-lg border border-white/[0.08] bg-[#0B0E17] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-white">
              Execution Environments ({seriesEnvironments.length}) &amp; Systems
            </h2>
            <span className="font-mono text-xs text-[#38BDF8]">Series → Episodes → Env</span>
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {seriesEnvironments.map((env) => (
              <Link
                key={env.envSeriesId}
                to={env.route}
                className="sci-panel group flex flex-col justify-between rounded-md border border-[#38BDF8]/25 bg-[#07090E] p-3 space-y-1"
              >
                <p className="font-display text-xs font-semibold text-white group-hover:text-[#38BDF8] transition-colors">
                  {env.name}
                </p>
                <p className="text-[11px] text-slate-400 leading-relaxed">{env.sandboxRole}</p>
              </Link>
            ))}
          </div>
          <div className="border-t border-white/[0.06] pt-3">
            <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-2">
              Connected Shared Infrastructure
            </p>
            <div className="flex flex-wrap gap-2">
              {series.relatedSystems.map((sys) => (
                <Link
                  key={sys.label}
                  to={sys.route}
                  className="sci-chip rounded border border-white/[0.08] bg-[#07090E] px-2.5 py-1 text-xs text-slate-300 hover:text-[#38BDF8]"
                >
                  {sys.label} →
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Episode Groups & Episode Directory */}
      <section id="episodes" className="scroll-mt-20 space-y-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between border-b border-white/[0.08] pb-5">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-[#38BDF8]">
              Structured Capability Curriculum
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-white">
              {series.name} Episodes ({episodes.length}) across {series.episodeGroups.length} Groups
            </h2>
          </div>

          <input
            type="text"
            value={epQuery}
            onChange={(e) => setEpQuery(e.target.value)}
            placeholder={`Filter ${series.name} episodes...`}
            aria-label={`Filter ${series.name} episodes`}
            className="w-full max-w-xs rounded-md border border-white/[0.12] bg-[#0B0E17] px-3 py-2 text-xs text-white placeholder-slate-500 focus:border-[#3B82F6] focus:outline-none"
          />
        </div>

        {/* Interactive Group Tabs */}
        <div className="flex flex-wrap gap-1.5 rounded-lg border border-white/[0.08] bg-[#0B0E17] p-1.5">
          <button
            type="button"
            onClick={() => setSelectedGroupId('all')}
            className={`sci-chip rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
              selectedGroupId === 'all'
                ? 'bg-[#3B82F6] text-white'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            All Groups ({episodes.length})
          </button>
          {series.episodeGroups.map((grp) => (
            <button
              key={grp.id}
              type="button"
              onClick={() => setSelectedGroupId(grp.id)}
              className={`sci-chip rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
                selectedGroupId === grp.id
                  ? 'bg-[#3B82F6] text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {grp.number}. {grp.name} ({grp.episodeIds.length})
            </button>
          ))}
        </div>

        {/* Selected Group Summary Note */}
        {selectedGroupId !== 'all' && (
          <div className="rounded-md border border-white/[0.08] bg-[#0B0E17] px-4 py-3 text-xs text-slate-300">
            {series.episodeGroups.find((g) => g.id === selectedGroupId)?.description}
          </div>
        )}

        {/* Episodes Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredEpisodes.map((ep) => {
            const epStatus = getEpisodeStatus(ep.id, ep.status);
            const epLogCount = state.logs.filter((l) => l.episodeId === ep.id).length;
            const epEnvs = getEnvironmentsForResearchEpisode(ep);
            return (
              <Link
                key={ep.id}
                to={`/series/${series.slug}/${ep.slug}`}
                className="sci-panel group flex flex-col justify-between rounded-lg border border-white/[0.08] bg-[#0B0E17] p-5 space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="text-[#38BDF8]">
                      {ep.code} · Ep {String(ep.number).padStart(2, '0')}
                    </span>
                    <span className="text-amber-300">{epStatus}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white group-hover:text-[#38BDF8] transition-colors">
                    {ep.title}
                  </h3>
                  <p className="text-[11px] font-mono text-slate-400">{ep.groupName}</p>
                  <p className="text-xs text-slate-300 leading-relaxed">{ep.description}</p>
                  <div className="flex flex-wrap gap-1 pt-1">
                    {epEnvs.slice(0, 2).map((env) => (
                      <span
                        key={env.envSeriesId}
                        className="rounded border border-[#38BDF8]/25 bg-[#07090E] px-2 py-0.5 font-mono text-[10px] text-[#38BDF8]"
                      >
                        Env: {env.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="border-t border-white/[0.06] pt-3 flex items-center justify-between font-mono text-[11px] text-slate-400">
                  <span className="capitalize">
                    {ep.difficulty} {epLogCount > 0 ? `· ${epLogCount} logs` : ''}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#38BDF8]">
                    Open Episode <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Flagship Challenges */}
      <section id="challenges" className="scroll-mt-20 space-y-6 border-t border-white/[0.08] pt-10">
        <div>
          <span className="font-mono text-xs uppercase tracking-wider text-[#38BDF8]">
            Comprehensive Series Verification
          </span>
          <h2 className="mt-1 font-display text-2xl font-bold text-white">
            Flagship Evaluation {series.challenges.length === 1 ? 'Challenge' : 'Challenges'}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {series.challenges.map((ch) => {
            const chStatus = getChallengeStatus(ch.id, ch.status);
            return (
              <div
                key={ch.id}
                className="rounded-lg border border-[#38BDF8]/30 bg-[#0B0E17] p-6 space-y-5"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs font-mono">
                    <span className="inline-flex items-center gap-1.5 text-[#38BDF8]">
                      <Trophy className="h-3.5 w-3.5" />
                      <span>Capstone Challenge</span>
                    </span>
                    <span className="text-amber-300">Status: {chStatus}</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white">{ch.name}</h3>
                  <p className="text-xs font-medium text-slate-400">{ch.subtitle}</p>
                  <p className="text-sm text-slate-300 leading-relaxed">{ch.description}</p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 text-xs">
                  <div className="rounded border border-white/[0.06] bg-[#07090E] p-3.5 space-y-2">
                    <p className="font-mono uppercase text-[11px] text-[#38BDF8]">
                      Evaluation Dimensions
                    </p>
                    <ul className="space-y-1 text-slate-300">
                      {ch.evaluationDimensions.map((d) => (
                        <li key={d}>· {d}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded border border-white/[0.06] bg-[#07090E] p-3.5 space-y-2">
                    <p className="font-mono uppercase text-[11px] text-[#38BDF8]">
                      Success Criteria
                    </p>
                    <ul className="space-y-1 text-slate-300">
                      {ch.successCriteria.map((c) => (
                        <li key={c}>· {c}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <StatusLifecycleSelector
                  compact
                  label={`Challenge Status (${ch.name})`}
                  value={chStatus}
                  saving={saving}
                  onChange={(next) => updateStatus('challenge', ch.id, next)}
                />
              </div>
            );
          })}
        </div>
      </section>

      {/* Series Research Notebook */}
      <ResearchNotebookPanel
        seriesId={series.id}
        seriesName={series.name}
        supportsLIIO={series.supportsLIIO}
      />

      {/* Quick Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-white/[0.08] bg-[#0B0E17] p-5">
        <div className="text-xs text-slate-300">
          Synthesize curriculum-aligned JSONL evaluation or fine-tuning batches directly from{' '}
          <strong className="text-white">{series.name}</strong> episodes.
        </div>
        <Link
          to={`/data-generator?series=${series.slug}`}
          className="sci-btn inline-flex items-center gap-2 rounded-md bg-[#3B82F6] px-4 py-2 text-xs font-medium text-white hover:bg-[#2563EB] whitespace-nowrap"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>Open in Data Generator</span>
        </Link>
      </div>
    </div>
  );
}
