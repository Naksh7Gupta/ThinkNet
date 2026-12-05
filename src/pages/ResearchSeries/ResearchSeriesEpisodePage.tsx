import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Microscope,
  Sparkles,
} from 'lucide-react';
import {
  getEnvironmentsForResearchEpisode,
  getResearchEpisodeById,
  getResearchEpisodeBySlug,
  getResearchEpisodesBySeriesSlug,
  getResearchSeriesBySlug,
} from '../../data/researchSeries';
import { StatusLifecycleSelector } from '../../components/researchSeries/StatusLifecycleSelector';
import { ResearchNotebookPanel } from '../../components/researchSeries/ResearchNotebookPanel';
import { useResearchWorkspaceStore } from '../../hooks/useResearchWorkspaceStore';

export function ResearchSeriesEpisodePage() {
  const { seriesSlug, episodeSlug } = useParams<{
    seriesSlug: string;
    episodeSlug: string;
  }>();

  const series = seriesSlug ? getResearchSeriesBySlug(seriesSlug) : undefined;
  const episode =
    seriesSlug && episodeSlug
      ? getResearchEpisodeBySlug(seriesSlug, episodeSlug)
      : undefined;

  const { saving, updateStatus, getEpisodeStatus } = useResearchWorkspaceStore();

  if (!series || !episode) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center space-y-4">
        <p className="font-mono text-xs uppercase tracking-wider text-amber-400">
          Episode Not Found
        </p>
        <h1 className="font-display text-3xl font-bold text-white">
          Requested Research Series Episode Could Not Be Located
        </h1>
        <Link
          to={series ? `/series/${series.slug}` : '/series'}
          className="sci-btn inline-flex items-center gap-2 rounded-md bg-[#3B82F6] px-4 py-2 text-xs font-medium text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{series ? `Return to ${series.name}` : 'Return to Research Series'}</span>
        </Link>
      </div>
    );
  }

  const seriesEpisodes = getResearchEpisodesBySeriesSlug(series.slug);
  const currentIdx = seriesEpisodes.findIndex((e) => e.id === episode.id);
  const prevEp = currentIdx > 0 ? seriesEpisodes[currentIdx - 1] : undefined;
  const nextEp =
    currentIdx >= 0 && currentIdx < seriesEpisodes.length - 1
      ? seriesEpisodes[currentIdx + 1]
      : undefined;

  const currentStatus = getEpisodeStatus(episode.id, episode.status);
  const boundEnvironments = getEnvironmentsForResearchEpisode(episode);
  const relatedEpisodes = episode.relatedEpisodeIds
    .map((id) => getResearchEpisodeById(id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 space-y-10">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
        <Link to="/environments" className="hover:text-white">
          Series &amp; Environments
        </Link>
        <span aria-hidden="true">/</span>
        <Link to={`/series/${series.slug}`} className="hover:text-white">
          {series.name}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="font-mono text-[#38BDF8]">
          {episode.code} · {episode.title}
        </span>
      </nav>

      {/* Episode Header */}
      <header className="rounded-lg border border-white/[0.1] bg-[#0B0E17] p-6 sm:p-8 space-y-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
              <span className="text-[#38BDF8]">{episode.code}</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="text-slate-300">{series.name}</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="text-slate-400">{episode.groupName}</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="capitalize text-slate-300">{episode.difficulty} tier</span>
            </div>

            <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">
              {episode.title}
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {episode.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Link
              to={`/data-generator?series=${series.slug}&seriesEpisode=${episode.slug}&topic=${encodeURIComponent(episode.title)}`}
              className="sci-btn inline-flex items-center gap-2 rounded-md bg-[#3B82F6] px-4 py-2 text-xs font-medium text-white hover:bg-[#2563EB] whitespace-nowrap"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Generate Training Data</span>
            </Link>
            {series.supportsLIIO && (
              <Link
                to={`/liio?initiative=${series.slug}&episode=${episode.slug}`}
                className="sci-btn inline-flex items-center gap-2 rounded-md border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-4 py-2 text-xs font-medium text-white hover:bg-[#38BDF8]/20 whitespace-nowrap"
              >
                <Microscope className="h-3.5 w-3.5 text-[#38BDF8]" />
                <span>Inspect in LIIO</span>
              </Link>
            )}
          </div>
        </div>

        <StatusLifecycleSelector
          label="Episode Research & Implementation Status"
          value={currentStatus}
          saving={saving}
          onChange={(next) => updateStatus('episode', episode.id, next)}
        />
      </header>

      {/* Core Curriculum Details */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <section className="rounded-lg border border-white/[0.08] bg-[#0B0E17] p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-white">Learning Objectives</h2>
          <ul className="space-y-2.5 text-sm text-slate-300">
            {episode.learningObjectives.map((obj) => (
              <li key={obj} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-lg border border-white/[0.08] bg-[#0B0E17] p-6 space-y-4">
          <h2 className="font-display text-lg font-bold text-white">Evaluation Criteria</h2>
          <ul className="space-y-2.5 text-sm text-slate-300">
            {episode.evaluationCriteria.map((crit) => (
              <li key={crit} className="flex items-start gap-2.5">
                <ClipboardCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                <span>{crit}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Technical Topics & Task Categories */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <section className="rounded-lg border border-white/[0.08] bg-[#0B0E17] p-6 space-y-3">
          <h2 className="font-display text-lg font-bold text-white">Technical Topics</h2>
          <p className="text-xs text-slate-400">
            Select any technical topic to pre-fill a targeted Data Generator focus.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {episode.technicalTopics.map((topic) => (
              <Link
                key={topic}
                to={`/data-generator?series=${series.slug}&seriesEpisode=${episode.slug}&topic=${encodeURIComponent(topic)}`}
                className="sci-chip rounded border border-white/[0.08] bg-[#07090E] px-3 py-1.5 text-xs text-slate-200 hover:text-[#38BDF8]"
              >
                {topic}
              </Link>
            ))}
          </div>
        </section>

        <section className="rounded-lg border border-white/[0.08] bg-[#0B0E17] p-6 space-y-3">
          <h2 className="font-display text-lg font-bold text-white">Task Categories &amp; Research Notes</h2>
          <div className="flex flex-wrap gap-2">
            {episode.taskCategories.map((cat) => (
              <span
                key={cat}
                className="rounded border border-white/[0.08] bg-[#07090E] px-2.5 py-1 font-mono text-xs text-slate-300"
              >
                {cat}
              </span>
            ))}
          </div>
          <div className="rounded-md border border-white/[0.06] bg-[#07090E] p-3.5 text-xs text-slate-300 leading-relaxed">
            <span className="font-mono uppercase text-[#38BDF8] mr-1.5">Research Constraint:</span>
            {episode.researchNotes}
          </div>
        </section>
      </div>

      {/* Bound Execution & Training Environments (Series -> Episode -> Environments) */}
      <section className="rounded-lg border border-[#38BDF8]/30 bg-[#0B0E17] p-6 space-y-4">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-[#38BDF8]">
              Series → Episode → Bound Execution Environments
            </span>
            <h2 className="mt-1 font-display text-lg font-bold text-white">
              Environments Where This Episode Executes ({boundEnvironments.length})
            </h2>
          </div>
          <Link
            to="/environments"
            className="font-mono text-xs text-[#38BDF8] hover:text-white"
          >
            All Environments →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {boundEnvironments.map((env) => (
            <Link
              key={env.envSeriesId}
              to={env.route}
              className="sci-panel group flex flex-col justify-between rounded-md border border-white/[0.08] bg-[#07090E] p-4 space-y-2"
            >
              <div className="space-y-1">
                <span className="font-mono text-[11px] text-[#38BDF8]">{env.familyName}</span>
                <p className="font-display text-sm font-semibold text-white group-hover:text-[#38BDF8] transition-colors">
                  {env.name}
                </p>
                <p className="text-xs text-slate-400 leading-relaxed">{env.sandboxRole}</p>
              </div>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#38BDF8]">
                Inspect Environment <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Episode-Scoped Research Notebook */}
      <ResearchNotebookPanel
        seriesId={series.id}
        seriesName={series.name}
        episodeId={episode.id}
        episodeTitle={`${episode.code} — ${episode.title}`}
        supportsLIIO={series.supportsLIIO}
      />

      {/* Related Episodes */}
      {relatedEpisodes.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-display text-xl font-bold text-white">Related Episodes</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {relatedEpisodes.map((rel) => (
              <Link
                key={rel.id}
                to={`/series/${rel.seriesSlug}/${rel.slug}`}
                className="sci-panel group rounded-lg border border-white/[0.08] bg-[#0B0E17] p-4 space-y-2"
              >
                <div className="flex items-center justify-between font-mono text-[11px] text-[#38BDF8]">
                  <span>{rel.code}</span>
                  <span>{rel.seriesSlug.toUpperCase()}</span>
                </div>
                <p className="font-display text-base font-semibold text-white group-hover:text-[#38BDF8]">
                  {rel.title}
                </p>
                <p className="text-xs text-slate-400 line-clamp-2">{rel.description}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Previous / Next Navigation */}
      <div className="flex flex-col gap-3 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between">
        {prevEp ? (
          <Link
            to={`/series/${series.slug}/${prevEp.slug}`}
            className="sci-panel inline-flex items-center gap-3 rounded-lg border border-white/[0.08] bg-[#0B0E17] px-4 py-3 text-xs"
          >
            <ArrowLeft className="h-4 w-4 text-[#38BDF8]" />
            <div>
              <p className="font-mono text-slate-500">Previous ({prevEp.code})</p>
              <p className="font-display font-semibold text-white">{prevEp.title}</p>
            </div>
          </Link>
        ) : (
          <Link
            to={`/series/${series.slug}`}
            className="sci-panel inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#0B0E17] px-4 py-3 text-xs text-slate-300"
          >
            <ArrowLeft className="h-4 w-4 text-[#38BDF8]" />
            <span>Back to {series.name} Overview</span>
          </Link>
        )}

        {nextEp && (
          <Link
            to={`/series/${series.slug}/${nextEp.slug}`}
            className="sci-panel inline-flex items-center gap-3 rounded-lg border border-white/[0.08] bg-[#0B0E17] px-4 py-3 text-xs text-right"
          >
            <div>
              <p className="font-mono text-slate-500">Next ({nextEp.code})</p>
              <p className="font-display font-semibold text-white">{nextEp.title}</p>
            </div>
            <ArrowRight className="h-4 w-4 text-[#38BDF8]" />
          </Link>
        )}
      </div>
    </div>
  );
}
