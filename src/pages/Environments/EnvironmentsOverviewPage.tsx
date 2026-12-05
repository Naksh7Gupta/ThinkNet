import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Box,
  Layers,
  Microscope,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { ResearchImage } from '../../components/shared/ResearchImage';
import { visualAssets } from '../../data/visualAssets';
import {
  allEpisodes,
  allSeries,
  environmentFamilies,
  getEpisodesByFamilySlug,
  getFamilyStats,
  getSeriesByFamilySlug,
  getSeriesById,
} from '../../data/environments';
import {
  allResearchChallenges,
  allResearchSeriesEpisodes,
  getEnvironmentsForResearchEpisode,
  getEnvironmentsForResearchSeries,
  researchSeriesCatalog,
} from '../../data/researchSeries';
import { useResearchWorkspaceStore } from '../../hooks/useResearchWorkspaceStore';
import { RESEARCH_LIFECYCLE_STATUSES } from '../../components/researchSeries/StatusLifecycleSelector';
import {
  FamilySlug,
  ResearchLifecycleStatus,
  ResearchSeries,
  ResearchSeriesSlug,
} from '../../types/thinknet';

export type UnifiedSectionView = 'all' | 'research-series' | 'families' | 'episodes';

interface UnifiedEpisodeCard {
  uid: string;
  source: 'research-series' | 'environment';
  codeOrNumber: string;
  title: string;
  seriesLabel: string;
  seriesRoute: string;
  episodeRoute: string;
  description: string;
  environments: Array<{ name: string; route: string }>;
  metaRight: string;
  searchBlob: string;
  filterKey: string;
}

export function EnvironmentsOverviewPage({
  defaultView = 'all',
}: {
  defaultView?: UnifiedSectionView;
}) {
  const [sectionView, setSectionView] = useState<UnifiedSectionView>(defaultView);
  const [trackFilter, setTrackFilter] = useState<'all' | 'llm' | 'domain-systems'>('all');
  const [statusFilter, setStatusFilter] = useState<'All' | ResearchLifecycleStatus>('All');
  const [episodeFilterKey, setEpisodeFilterKey] = useState<string>('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    setSectionView(defaultView);
  }, [defaultView]);

  const { state, getSeriesStatus, getEpisodeStatus } = useResearchWorkspaceStore();

  const filteredResearchSeries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return researchSeriesCatalog.filter((series) => {
      if (trackFilter === 'llm' && series.subfield !== 'LLM Research') return false;
      if (trackFilter === 'domain-systems' && series.subfield === 'LLM Research') return false;

      const currentStatus = getSeriesStatus(series.id, series.status);
      if (statusFilter !== 'All' && currentStatus !== statusFilter) return false;

      if (!q) return true;
      const inSeries =
        series.name.toLowerCase().includes(q) ||
        series.subtitle.toLowerCase().includes(q) ||
        series.domainName.toLowerCase().includes(q) ||
        series.subfield.toLowerCase().includes(q) ||
        series.researchAreas.some((r) => r.toLowerCase().includes(q));
      const inEpisodes = allResearchSeriesEpisodes
        .filter((e) => e.seriesId === series.id)
        .some(
          (e) =>
            e.title.toLowerCase().includes(q) ||
            e.technicalTopics.some((t) => t.toLowerCase().includes(q))
        );
      return inSeries || inEpisodes;
    });
  }, [trackFilter, statusFilter, query, getSeriesStatus]);

  const unifiedEpisodes = useMemo<UnifiedEpisodeCard[]>(() => {
    const seriesCards: UnifiedEpisodeCard[] = allResearchSeriesEpisodes.map((ep) => {
      const parent = researchSeriesCatalog.find((s) => s.id === ep.seriesId);
      const envs = getEnvironmentsForResearchEpisode(ep);
      const epStatus = getEpisodeStatus(ep.id, ep.status);
      return {
        uid: ep.id,
        source: 'research-series',
        codeOrNumber: ep.code,
        title: ep.title,
        seriesLabel: parent?.name ?? ep.seriesSlug.toUpperCase(),
        seriesRoute: `/series/${ep.seriesSlug}`,
        episodeRoute: `/series/${ep.seriesSlug}/${ep.slug}`,
        description: ep.description,
        environments: envs.map((e) => ({ name: e.name, route: e.route })),
        metaRight: epStatus,
        filterKey: `rs:${ep.seriesSlug}`,
        searchBlob: [
          ep.title,
          ep.code,
          ep.groupName,
          ep.description,
          parent?.name ?? '',
          ...ep.technicalTopics,
          ...envs.map((e) => e.name),
        ]
          .join(' ')
          .toLowerCase(),
      };
    });

    const envCards: UnifiedEpisodeCard[] = allEpisodes.map((ep) => {
      const boundEnvs = ep.relatedEnvironmentIds
        .map((id) => getSeriesById(id))
        .filter((s): s is NonNullable<typeof s> => Boolean(s))
        .map((s) => ({ name: s.name, route: `/environments/${s.familySlug}#${s.slug}` }));
      const primaryEnv = getSeriesById(ep.seriesId);
      const envList =
        boundEnvs.length > 0
          ? boundEnvs
          : primaryEnv
            ? [{ name: primaryEnv.name, route: `/environments/${primaryEnv.familySlug}#${primaryEnv.slug}` }]
            : [];
      return {
        uid: ep.id,
        source: 'environment',
        codeOrNumber: `Ep ${ep.number}`,
        title: ep.name,
        seriesLabel: ep.seriesName,
        seriesRoute: `/environments/${ep.familySlug}#${ep.seriesId}`,
        episodeRoute: `/episodes/${ep.slug}`,
        description: ep.description,
        environments: envList,
        metaRight: `${ep.learningObjectives.length} objectives`,
        filterKey: `fam:${ep.familySlug}`,
        searchBlob: [
          ep.name,
          ep.seriesName,
          ep.description,
          ep.objective,
          ...ep.learningObjectives,
          ...envList.map((e) => e.name),
        ]
          .join(' ')
          .toLowerCase(),
      };
    });

    return [...seriesCards, ...envCards];
  }, [getEpisodeStatus]);

  const filteredUnifiedEpisodes = useMemo(() => {
    const q = query.trim().toLowerCase();
    return unifiedEpisodes.filter((card) => {
      if (episodeFilterKey !== 'all' && card.filterKey !== episodeFilterKey) return false;
      if (!q) return true;
      return card.searchBlob.includes(q);
    });
  }, [unifiedEpisodes, episodeFilterKey, query]);

  const totalEpisodesCount = allResearchSeriesEpisodes.length + allEpisodes.length;

  const renderResearchSeriesCard = (series: ResearchSeries) => {
    const asset = visualAssets.researchSeries[series.slug];
    const currentStatus = getSeriesStatus(series.id, series.status);
    const boundEnvs = getEnvironmentsForResearchSeries(series.slug);
    const seriesLogsCount = state.logs.filter((l) => l.seriesId === series.id).length;

    return (
      <article
        key={series.id}
        className="sci-panel group flex flex-col justify-between overflow-hidden rounded-lg border border-white/[0.08] bg-[#0B0E17]"
      >
        <div>
          <Link to={`/series/${series.slug}`} className="block border-b border-white/[0.06]">
            <ResearchImage src={asset.src} alt={asset.alt} aspectClass="aspect-[16/9]" />
          </Link>
          <div className="p-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-mono text-[#38BDF8]">
                {series.code} · {series.subfield}
              </span>
              <span className="font-mono text-amber-300">Status: {currentStatus}</span>
            </div>

            <div>
              <Link to={`/series/${series.slug}`}>
                <h3 className="font-display text-2xl font-bold text-white group-hover:text-[#38BDF8] transition-colors">
                  {series.name}
                </h3>
              </Link>
              <p className="mt-0.5 text-xs font-medium text-slate-400">{series.subtitle}</p>
            </div>

            <p className="text-xs font-mono text-[#38BDF8]/90">&ldquo;{series.tagline}&rdquo;</p>
            <p className="text-sm text-slate-300 leading-relaxed">{series.description}</p>

            {/* Bound Environments for this Series' Episodes */}
            <div className="space-y-1.5 border-t border-white/[0.06] pt-3">
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                Execution Environments ({boundEnvs.length})
              </p>
              <div className="flex flex-wrap gap-1.5">
                {boundEnvs.slice(0, 4).map((env) => (
                  <Link
                    key={env.envSeriesId}
                    to={env.route}
                    className="sci-chip rounded border border-white/[0.08] bg-[#07090E] px-2.5 py-1 text-[11px] text-slate-300 hover:text-[#38BDF8]"
                  >
                    {env.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mx-6 mb-6 space-y-3 border-t border-white/[0.06] pt-4">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-slate-400 tabular-nums">
            <span>
              {series.episodeGroups.length} Groups · {series.episodeIds.length} Episodes ·{' '}
              {series.challenges.length} {series.challenges.length === 1 ? 'Challenge' : 'Challenges'}
            </span>
            <span>{seriesLogsCount} Notebook Notes</span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            {series.supportsLIIO ? (
              <Link
                to={`/liio?initiative=${series.slug}`}
                className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-300 hover:text-[#38BDF8] transition-colors"
              >
                <Microscope className="h-3.5 w-3.5 text-[#38BDF8]" />
                <span>LIIO Connected →</span>
              </Link>
            ) : (
              <Link
                to="/domains"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400 hover:text-[#38BDF8] transition-colors"
              >
                <Layers className="h-3.5 w-3.5 text-[#38BDF8]" />
                <span>{series.domainName}</span>
              </Link>
            )}

            <Link
              to={`/series/${series.slug}`}
              className="sci-btn inline-flex items-center gap-1.5 rounded-md bg-[#3B82F6] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#2563EB] whitespace-nowrap shrink-0"
            >
              <span>Explore Series &amp; Episodes</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      {/* Unified Header */}
      <header className="border-b border-white/[0.08] pb-10 space-y-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3 max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-wider text-[#38BDF8]">
              Unified ThinkNet Hierarchy · Series → Episodes → Environments
            </p>
            <h1 className="font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl text-balance">
              Research Series, Episodes &amp; Environments
            </h1>
            <p className="text-sm text-slate-300 sm:text-base leading-relaxed">
              In ThinkNet, <strong className="text-white">Series contain Episodes</strong>, and{' '}
              <strong className="text-white">Episodes run inside Environments</strong>. Explore our
              5 long-horizon Research Series and 6 foundational Environment Families—spanning{' '}
              {totalEpisodesCount} structured episodes where models develop real reasoning, coding,
              distributed systems, silicon engineering, multimodal, and multilingual capabilities.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/episodes"
              className="sci-btn inline-flex items-center gap-2 rounded-md border border-white/[0.12] bg-[#0B0E17] px-4 py-2.5 text-xs font-medium text-slate-200 hover:border-[#38BDF8] hover:text-white whitespace-nowrap"
            >
              <Box className="h-3.5 w-3.5 text-[#38BDF8]" />
              <span>Universal Episode Engine</span>
            </Link>
            <Link
              to="/data-generator?source=research-series"
              className="sci-btn inline-flex items-center gap-2 rounded-md bg-[#3B82F6] px-4 py-2.5 text-xs font-medium text-white hover:bg-[#2563EB] whitespace-nowrap"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Data Generator</span>
            </Link>
          </div>
        </div>

        {/* Series -> Episodes -> Environments Visual Architecture Strip */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          <div className="rounded-lg border border-white/[0.08] bg-[#0B0E17] p-4 space-y-1">
            <span className="font-mono text-[11px] uppercase text-[#38BDF8]">01 · Series</span>
            <p className="font-display text-sm font-bold text-white">
              {researchSeriesCatalog.length} Research Series &amp; {environmentFamilies.length} Environment Families
            </p>
            <p className="text-xs text-slate-400">
              Organized missions and capability curricula ({allSeries.length} sub-series across domains).
            </p>
          </div>
          <div className="rounded-lg border border-white/[0.08] bg-[#0B0E17] p-4 space-y-1">
            <span className="font-mono text-[11px] uppercase text-[#38BDF8]">02 · Episodes</span>
            <p className="font-display text-sm font-bold text-white">
              {totalEpisodesCount} Structured Episodes
            </p>
            <p className="text-xs text-slate-400">
              {allResearchSeriesEpisodes.length} Research Series episodes + {allEpisodes.length} Environment episodes.
            </p>
          </div>
          <div className="rounded-lg border border-white/[0.08] bg-[#0B0E17] p-4 space-y-1">
            <span className="font-mono text-[11px] uppercase text-[#38BDF8]">03 · Environments</span>
            <p className="font-display text-sm font-bold text-white">
              Grounded Execution Sandboxes
            </p>
            <p className="text-xs text-slate-400">
              Every episode binds to real software, kernel, CAD/EDA, MMTE, MIE, or research environments.
            </p>
          </div>
        </div>
      </header>

      {/* Unified View & Search Controls */}
      <section className="rounded-lg border border-white/[0.08] bg-[#0B0E17] p-5 space-y-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-1 rounded-md border border-white/[0.08] bg-[#07090E] p-1">
            {[
              { id: 'all' as const, label: 'Unified Ecosystem View' },
              { id: 'research-series' as const, label: `Research Series (${researchSeriesCatalog.length})` },
              { id: 'families' as const, label: `Environment Families (${environmentFamilies.length})` },
              { id: 'episodes' as const, label: `All Episodes (${totalEpisodesCount})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSectionView(tab.id)}
                className={`sci-chip rounded px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
                  sectionView === tab.id
                    ? 'bg-[#3B82F6] text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search series, episodes, or environments..."
              aria-label="Search unified series, episodes, and environments"
              className="w-full rounded-md border border-white/[0.12] bg-[#07090E] py-2 pr-3 pl-9 text-sm text-white placeholder-slate-500 focus:border-[#38BDF8] focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* SECTION A: RESEARCH SERIES (MYTHOR, COMPANIONVERSE, ZERO2SYSTEM, SCALEFORGE, SILICONFORGE) */}
      {(sectionView === 'all' || sectionView === 'research-series') && (
        <section className="space-y-8 border-b border-white/[0.08] pb-12">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-[#38BDF8]">
                Part I · Long-Horizon Research Series ({researchSeriesCatalog.length} Initiatives ·{' '}
                {allResearchSeriesEpisodes.length} Episodes)
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                Research Series &amp; Domain Engineering Initiatives
              </h2>
              <p className="mt-1 text-xs text-slate-400 max-w-3xl">
                Each Research Series organizes progressive Episodes grounded in ThinkNet Execution
                Environments—with LLM initiatives wired directly into the shared LIIO Observatory.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex flex-wrap gap-1 rounded-md border border-white/[0.08] bg-[#0B0E17] p-1">
                {[
                  { id: 'all' as const, label: 'All (5)' },
                  { id: 'llm' as const, label: 'LLM Research (3)' },
                  { id: 'domain-systems' as const, label: 'Scale & Silicon (2)' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setTrackFilter(tab.id)}
                    className={`sci-chip rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap ${
                      trackFilter === tab.id
                        ? 'bg-[#3B82F6] text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <select
                aria-label="Filter series by lifecycle status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as 'All' | ResearchLifecycleStatus)}
                className="rounded-md border border-white/[0.12] bg-[#0B0E17] px-3 py-1.5 text-xs text-white focus:border-[#3B82F6] focus:outline-none"
              >
                <option value="All">All Statuses</option>
                {RESEARCH_LIFECYCLE_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {filteredResearchSeries.length === 0 ? (
            <div className="rounded-lg border border-white/[0.08] bg-[#0B0E17] p-8 text-center text-xs text-slate-400">
              No Research Series match your current filter.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3">
              {filteredResearchSeries.map(renderResearchSeriesCard)}
            </div>
          )}
        </section>
      )}

      {/* SECTION B: SIX ENVIRONMENT FAMILIES & SUB-SERIES */}
      {(sectionView === 'all' || sectionView === 'families') && (
        <section className="space-y-6 border-b border-white/[0.08] pb-12">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-[#38BDF8]">
                Part II · Execution &amp; Training Environments ({environmentFamilies.length} Families ·{' '}
                {allSeries.length} Environment Series)
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                Interactive Environment Families &amp; Suites
              </h2>
              <p className="mt-1 text-xs text-slate-400 max-w-3xl">
                Four foundational engineering &amp; research families paired with MMTE (Multimodal) and
                MIE (Multilingual)—providing the execution environments that power all episodes.
              </p>
            </div>
            <span className="font-mono text-xs text-slate-400">
              {allEpisodes.length} foundational environment episodes
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {environmentFamilies.map((fam) => {
              const stats = getFamilyStats(fam.slug);
              const seriesList = getSeriesByFamilySlug(fam.slug);
              const asset = visualAssets.families[fam.slug];
              return (
                <div
                  key={fam.id}
                  className="sci-panel group flex flex-col justify-between overflow-hidden rounded-lg border border-white/[0.08] bg-[#0B0E17]"
                >
                  <div>
                    <div className="border-b border-white/[0.06]">
                      <ResearchImage src={asset.src} alt={asset.alt} aspectClass="aspect-[16/9]" />
                    </div>
                    <div className="p-6 space-y-4">
                      <div className="flex items-center justify-between text-xs text-slate-400">
                        <span className="font-mono text-[#38BDF8]">Family {fam.number}</span>
                        <span className="font-mono tabular-nums">
                          {stats.seriesCount} Series · {stats.episodeCount} Episodes
                        </span>
                      </div>
                      <h3 className="font-display text-2xl font-bold text-white group-hover:text-[#38BDF8] transition-colors">
                        {fam.name}
                      </h3>
                      <p className="text-sm text-slate-300 leading-relaxed">{fam.objective}</p>

                      <div className="space-y-1.5 border-t border-white/[0.06] pt-4">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                          Included Series &amp; Environments
                        </p>
                        <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                          {seriesList.map((s) => (
                            <Link
                              key={s.id}
                              to={`/environments/${fam.slug}#${s.slug}`}
                              className="sci-chip flex items-center justify-between rounded border border-white/[0.06] bg-[#07090E] px-3 py-2 text-xs text-slate-300"
                            >
                              <span className="truncate">{s.name}</span>
                              <span className="font-mono text-[11px] text-slate-500 ml-2 shrink-0 tabular-nums">
                                {s.episodeIds.length}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mx-6 mb-6 flex items-center justify-between border-t border-white/[0.06] pt-4">
                    <span className="text-xs text-slate-400">
                      {getEpisodesByFamilySlug(fam.slug).length} clickable episode specs
                    </span>
                    <Link
                      to={`/environments/${fam.slug}`}
                      className="sci-btn inline-flex items-center gap-2 rounded-md bg-[#3B82F6] px-4 py-2 text-xs font-medium text-white hover:bg-[#2563EB] whitespace-nowrap shrink-0"
                    >
                      <span>Open Family {fam.number}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* SECTION C: UNIFIED EPISODES → BOUND ENVIRONMENTS EXPLORER */}
      {(sectionView === 'all' || sectionView === 'episodes') && (
        <section className="space-y-6 border-b border-white/[0.08] pb-12">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-[#38BDF8]">
                Part III · Unified Episode Explorer ({filteredUnifiedEpisodes.length} of{' '}
                {totalEpisodesCount})
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold text-white">
                Explore Episodes &amp; Their Bound Environments
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Filter across all Research Series and Environment Families. Every card shows its parent Series, Episode specification, and target execution Environments.
              </p>
            </div>
          </div>

          {/* Combined Series + Family Filter Strip */}
          <div className="flex flex-wrap gap-1.5 rounded-lg border border-white/[0.08] bg-[#0B0E17] p-1.5">
            <button
              type="button"
              onClick={() => setEpisodeFilterKey('all')}
              className={`sci-chip rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
                episodeFilterKey === 'all'
                  ? 'bg-[#3B82F6] text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              All Episodes ({totalEpisodesCount})
            </button>
            {researchSeriesCatalog.map((rs) => (
              <button
                key={rs.id}
                type="button"
                onClick={() => setEpisodeFilterKey(`rs:${rs.slug}`)}
                className={`sci-chip rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
                  episodeFilterKey === `rs:${rs.slug}`
                    ? 'bg-[#3B82F6] text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {rs.name} ({rs.episodeIds.length})
              </button>
            ))}
            {environmentFamilies.map((fam) => {
              const count = getEpisodesByFamilySlug(fam.slug).length;
              return (
                <button
                  key={fam.id}
                  type="button"
                  onClick={() => setEpisodeFilterKey(`fam:${fam.slug}`)}
                  className={`sci-chip rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
                    episodeFilterKey === `fam:${fam.slug}`
                      ? 'bg-[#3B82F6] text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {fam.number}. {fam.shortName} ({count})
                </button>
              );
            })}
          </div>

          {filteredUnifiedEpisodes.length === 0 ? (
            <div className="rounded-lg border border-white/[0.08] bg-[#0B0E17] p-10 text-center">
              <p className="text-sm text-slate-300">No episodes match your current filter.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
              {filteredUnifiedEpisodes.map((card) => (
                <article
                  key={card.uid}
                  className="sci-panel group flex flex-col justify-between rounded-lg border border-white/[0.08] bg-[#0B0E17] p-5 space-y-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                      <div className="flex items-center gap-2 truncate">
                        <span className="font-mono text-[#38BDF8] shrink-0">
                          {card.codeOrNumber}
                        </span>
                        <span aria-hidden="true">·</span>
                        <Link
                          to={card.seriesRoute}
                          className="truncate hover:text-white transition-colors"
                        >
                          {card.seriesLabel}
                        </Link>
                      </div>
                      <span className="font-mono text-[11px] text-slate-500 shrink-0">
                        {card.metaRight}
                      </span>
                    </div>

                    <Link to={card.episodeRoute} className="block">
                      <h3 className="font-display text-base font-semibold text-white group-hover:text-[#38BDF8] transition-colors">
                        {card.title}
                      </h3>
                    </Link>

                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                      {card.description}
                    </p>

                    {card.environments.length > 0 && (
                      <div className="pt-1 flex flex-wrap items-center gap-1.5">
                        <span className="font-mono text-[10px] uppercase text-slate-500 mr-0.5">
                          Env:
                        </span>
                        {card.environments.slice(0, 2).map((env) => (
                          <Link
                            key={env.name}
                            to={env.route}
                            className="sci-chip rounded border border-white/[0.07] bg-[#07090E] px-2 py-0.5 font-mono text-[10px] text-slate-300 hover:text-[#38BDF8]"
                          >
                            {env.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between border-t border-white/[0.06] pt-3 text-xs">
                    <span className="font-mono text-[11px] text-slate-500">
                      {card.source === 'research-series' ? 'Research Series' : 'Environment Family'}
                    </span>
                    <Link
                      to={card.episodeRoute}
                      className="inline-flex items-center gap-1 text-slate-300 hover:text-[#38BDF8] transition-colors"
                    >
                      <span>Open Episode</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {/* SECTION D: FLAGSHIP CHALLENGES & SHARED PLATFORMS */}
      <section className="space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-[#38BDF8]">
              Capstone Evaluation Experiences
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-white">
              Flagship Gauntlets &amp; End-to-End Challenges ({allResearchChallenges.length})
            </h2>
          </div>
          <Link
            to="/research/evaluation"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#38BDF8] hover:text-white"
          >
            <span>17-Dimension Evaluation Standards</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {allResearchChallenges.map((ch) => {
            const parent = researchSeriesCatalog.find((s) => s.id === ch.seriesId);
            return (
              <Link
                key={ch.id}
                to={`/series/${ch.seriesSlug}#challenges`}
                className="sci-panel group flex flex-col justify-between rounded-lg border border-white/[0.08] bg-[#0B0E17] p-5 space-y-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-[#38BDF8]">{parent?.name ?? ch.seriesSlug}</span>
                    <span className="text-amber-300">{ch.status}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white group-hover:text-[#38BDF8] transition-colors">
                    {ch.name}
                  </h3>
                  <p className="text-xs font-medium text-slate-400">{ch.subtitle}</p>
                  <p className="text-xs text-slate-300 leading-relaxed">{ch.description}</p>
                </div>

                <div className="border-t border-white/[0.06] pt-3 flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span>{ch.evaluationDimensions.length} Evaluation Dimensions</span>
                  <span className="text-[#38BDF8] inline-flex items-center gap-1">
                    Open Challenge <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-4 pt-4 md:grid-cols-2">
          <Link
            to="/liio"
            className="sci-panel group rounded-lg border border-white/[0.08] bg-[#0B0E17] p-5 flex items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2 font-mono text-xs text-[#38BDF8]">
                <Microscope className="h-4 w-4" />
                <span>Shared LLM Interpretability Platform</span>
              </div>
              <h3 className="font-display text-base font-bold text-white group-hover:text-[#38BDF8]">
                LIIO — LLM Internal Intelligence Observatory
              </h3>
              <p className="text-xs text-slate-400">
                Inspect layer contributions, attention heads, tokens, and hidden states across MYTHOR, COMPANIONVERSE, and ZERO2SYSTEM.
              </p>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-[#38BDF8]" />
          </Link>

          <Link
            to="/safety"
            className="sci-panel group rounded-lg border border-white/[0.08] bg-[#0B0E17] p-5 flex items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2 font-mono text-xs text-[#38BDF8]">
                <ShieldCheck className="h-4 w-4" />
                <span>Containment &amp; Red Teaming</span>
              </div>
              <h3 className="font-display text-base font-bold text-white group-hover:text-[#38BDF8]">
                AI Safety, Alignment, Security &amp; Trust Series
              </h3>
              <p className="text-xs text-slate-400">
                Fifteen containment, verification, and audit safeguards governing every Series, Episode, and Execution Environment.
              </p>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-[#38BDF8]" />
          </Link>
        </div>
      </section>
    </div>
  );
}
