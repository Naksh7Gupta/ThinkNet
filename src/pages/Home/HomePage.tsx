import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { HeroEcosystemCanvas } from '../../components/visualizations/HeroEcosystemCanvas';
import { ResearchImage } from '../../components/shared/ResearchImage';
import { visualAssets } from '../../data/visualAssets';
import {
  allEpisodes,
  allSeries,
  environmentFamilies,
  getFamilyStats,
} from '../../data/environments';
import { researchDivisions } from '../../data/infrastructure/divisions';
import { specializedAgents } from '../../data/agents/researchAgents';
import { liioCapabilities } from '../../data/research/liio';
import { aiDomains, aiSubfields } from '../../data/taxonomy/domainsAndSubfields';
import { workspacePersonas } from '../../data/workspaces/personas';
import { safetySubfields } from '../../data/safety/safetySeries';
import { companySolutionSystems, nicheIndustrySolutions } from '../../data/enterprise/companySolutions';
import {
  allResearchSeriesEpisodes,
  getEnvironmentsForResearchSeries,
  researchSeriesCatalog,
} from '../../data/researchSeries';

const philosophyPillars = [
  {
    title: 'High-quality pretraining data',
    detail: 'Curated, deduplicated, provenance-tracked corpora engineered before a single optimization step begins.',
    route: '/infrastructure/data-engineering',
    cta: 'Inspect Data Engineering',
  },
  {
    title: 'Synthetic data generation',
    detail: 'Generate structured SFT, RLVR, DPO, and reasoning distillation trajectories directly from episode blueprints.',
    route: '/data-generator',
    cta: 'Open Data Generator',
  },
  {
    title: 'Interactive environments (MMTE & MIE)',
    detail: 'Bridge vision, audio, video, 3D geometry, and multilingual reasoning inside deterministic sandboxes.',
    route: '/environments/multimodal-training',
    cta: 'Explore MMTE & MIE',
  },
  {
    title: 'Structured episodes',
    detail: 'Progressive 5-tier curricula turning complex capabilities into measurable, repeatable training experiences.',
    route: '/episodes',
    cta: 'Browse All Episodes',
  },
  {
    title: 'Realistic task execution',
    detail: 'Models operate real repositories, CAD/Blender scenes, APIs, databases, and physical world simulators.',
    route: '/environments/real-world-engineering',
    cta: 'Open Real-World Engineering',
  },
  {
    title: 'AI-agent-assisted training',
    detail: 'Fifteen specialized research agents monitor telemetry, curate edge cases, and propose controlled experiments.',
    route: '/agentic-ai',
    cta: 'Meet the 15 Agents',
  },
  {
    title: 'Automated evaluation',
    detail: 'Verify capabilities across 17 benchmark dimensions and 15 mandatory experiment fields without guesswork.',
    route: '/research/evaluation',
    cta: 'View Evaluation Lab',
  },
  {
    title: 'Safety, alignment & red teaming',
    detail: 'Continuous closed-loop containment across 15 safety disciplines from risk discovery through live rollback.',
    route: '/safety',
    cta: 'Explore Safety & Trust',
  },
  {
    title: 'Distillation and post-training',
    detail: 'Convert validated environment trajectories into SFT, DPO, GRPO, and compact student models.',
    route: '/research/training',
    cta: 'Inspect Training Systems',
  },
  {
    title: 'Computational optimization',
    detail: 'Custom CUDA/Triton kernels, graph compilation, paged KV-caches, and edge NPU quantization.',
    route: '/environments/low-level-engineering',
    cta: 'Enter Silicon Machinery',
  },
];

export function HomePage() {
  const [selectedPillarIdx, setSelectedPillarIdx] = useState(0);
  const [ecosystemTab, setEcosystemTab] = useState<'unified' | 'series' | 'families'>('unified');
  const activePillar = philosophyPillars[selectedPillarIdx];
  const totalUnifiedEpisodes = allEpisodes.length + allResearchSeriesEpisodes.length;

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden border-b border-white/[0.08] bg-[#07090E] bg-lab-grid">
        <HeroEcosystemCanvas />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#07090E] via-[#07090E]/86 to-[#07090E]/50"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#38BDF8]">
                Universal AI Research, Engineering, Innovation &amp; Application Ecosystem
              </p>
              <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl text-balance leading-[1.08]">
                Researching Intelligence.
                <br />
                Engineering the Future.
              </h1>
              <p className="max-w-2xl text-base text-slate-300 sm:text-lg leading-relaxed">
                Pick any entry point—from 10 AI domains and 6 capability environments to LIIO
                observability, 15 research agents, safety assurance, and your own synthetic data
                workflows.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/environments"
                  className="sci-btn inline-flex items-center gap-2 rounded-md bg-[#3B82F6] px-5 py-3 text-sm font-medium text-white hover:bg-[#2563EB] whitespace-nowrap"
                >
                  <span>Explore the Ecosystem</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/domains"
                  className="sci-btn inline-flex items-center gap-2 rounded-md border border-white/[0.14] bg-[#0D111A]/85 px-5 py-3 text-sm font-medium text-slate-200 hover:border-[#38BDF8]/60 hover:text-white whitespace-nowrap"
                >
                  <span>10 Domains &amp; Architecture</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 overflow-hidden rounded-lg border border-white/[0.12] sci-panel">
              <ResearchImage
                src={visualAssets.heroLab.src}
                alt={visualAssets.heroLab.alt}
                caption={visualAssets.heroLab.caption}
                aspectClass="aspect-video lg:h-full"
                interactive
              />
            </div>
          </div>

          {/* Grounded Ecosystem Registry Totals Strip (dynamically calculated) */}
          <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-white/[0.08] bg-white/[0.08] sm:grid-cols-3 lg:grid-cols-6">
            {[
              { label: 'AI Domains', value: aiDomains.length, to: '/domains' },
              {
                label: 'Series & Env Families',
                value: researchSeriesCatalog.length + environmentFamilies.length,
                to: '/environments',
              },
              { label: 'Total Episodes', value: totalUnifiedEpisodes, to: '/environments' },
              { label: 'Safety Subfields', value: safetySubfields.length, to: '/safety' },
              { label: 'Research Agents', value: specializedAgents.length, to: '/agentic-ai' },
              { label: 'Workspaces', value: workspacePersonas.length, to: '/workspaces' },
            ].map((stat) => (
              <Link
                key={stat.label}
                to={stat.to}
                className="group bg-[#0B0E17]/95 p-4 transition-all duration-150 hover:bg-[#11192B]"
              >
                <div className="flex items-baseline justify-between">
                  <p className="font-mono text-2xl font-semibold text-white tabular-nums group-hover:text-[#38BDF8] transition-colors">
                    {stat.value}
                  </p>
                  <ArrowRight className="h-3.5 w-3.5 text-slate-600 opacity-0 -translate-x-1 transition-all duration-150 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-[#38BDF8]" />
                </div>
                <p className="mt-1 text-xs text-slate-400 group-hover:text-slate-200 transition-colors">
                  {stat.label}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Philosophy Section (Interactive Pillar Explorer) */}
      <section className="border-b border-white/[0.08] bg-[#0B0E17]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-5">
              <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                Core Research Philosophy
              </p>
              <h2 className="font-display text-3xl font-bold text-white sm:text-4xl text-balance">
                Intelligence is more than information.
              </h2>
              <p className="text-base font-medium text-[#38BDF8] leading-relaxed">
                Don&apos;t just train models on information. Give them environments in which they
                can develop capabilities.
              </p>
              <p className="text-sm text-slate-300 leading-relaxed">
                ThinkNet invites you to explore intelligence as a living system—where knowledge,
                computation, multimodal interaction, multilingual reasoning, safety assurance, and
                real-world problem solving reinforce one another on a single open foundation.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/data-generator"
                  className="sci-btn inline-flex items-center gap-2 rounded-md border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-4 py-2 text-xs font-medium text-white hover:bg-[#38BDF8]/20"
                >
                  <span>ThinkNet Data Generator</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  to="/workspaces"
                  className="sci-btn inline-flex items-center gap-2 rounded-md border border-white/[0.12] bg-[#07090E] px-4 py-2 text-xs font-medium text-slate-200 hover:border-[#38BDF8]/50 hover:text-white"
                >
                  <span>9 Professional Workspaces</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-lg border border-white/[0.08] bg-[#07090E] p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-sm font-semibold text-white">
                    Ten Interconnected Components of Capability Development
                  </h3>
                  <span className="font-mono text-[11px] text-[#38BDF8]">
                    Select any component to inspect
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {philosophyPillars.map((pillar, idx) => {
                    const active = idx === selectedPillarIdx;
                    return (
                      <button
                        key={pillar.title}
                        type="button"
                        onClick={() => setSelectedPillarIdx(idx)}
                        className={`sci-chip flex items-center gap-3 rounded border px-3.5 py-2.5 text-left text-sm ${
                          active
                            ? 'border-[#38BDF8]/70 bg-[#101A2E] text-white shadow-[0_0_20px_-8px_rgba(56,189,248,0.45)]'
                            : 'border-white/[0.06] bg-[#0D111A] text-slate-300'
                        }`}
                      >
                        <span className="font-mono text-xs text-[#38BDF8] tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="flex-1">{pillar.title}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Live Interactive Pillar Readout */}
                <div className="rounded-md border border-[#38BDF8]/30 bg-[#0B111E] p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-1">
                    <span className="font-mono text-[11px] text-[#38BDF8]">
                      Component {String(selectedPillarIdx + 1).padStart(2, '0')} · {activePillar.title}
                    </span>
                    <p className="text-xs text-slate-200 leading-relaxed">{activePillar.detail}</p>
                  </div>
                  <Link
                    to={activePillar.route}
                    className="sci-btn inline-flex items-center gap-1.5 rounded border border-[#38BDF8]/40 bg-[#3B82F6]/15 px-3 py-2 text-xs font-medium text-white hover:bg-[#3B82F6]/30 whitespace-nowrap shrink-0"
                  >
                    <span>{activePillar.cta}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Formal 10-Domain Taxonomy & 10 Cross-Cutting Subfields */}
      <section className="border-b border-white/[0.08] bg-[#07090E]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                Formal Ecosystem Taxonomy
              </p>
              <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
                10 AI Domains &amp; 10 Cross-Cutting Subfields
              </h2>
              <p className="text-sm text-slate-400 leading-relaxed">
                Explore any discipline directly—from Language, Vision, Video, World Models, 3D, VFX,
                Game AI, and Audio to Real-World Applied AI.
              </p>
            </div>
            <Link
              to="/domains"
              className="sci-chip inline-flex items-center gap-1.5 rounded-md border border-white/[0.1] bg-[#0B0E17] px-3.5 py-2 text-xs font-medium text-[#38BDF8] whitespace-nowrap shrink-0"
            >
              <span>Explore Full Taxonomy &amp; 12 Divisions</span>
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {aiDomains.map((dom) => {
              const domainAsset = visualAssets.domains[dom.id];
              return (
                <Link
                  key={dom.id}
                  to={`/domains#${dom.slug}`}
                  className="sci-panel group overflow-hidden rounded-lg border border-white/[0.08] bg-[#0B0E17]"
                >
                  {domainAsset && (
                    <div className="border-b border-white/[0.06]">
                      <ResearchImage
                        src={domainAsset.src}
                        alt={domainAsset.alt}
                        aspectClass="aspect-[16/9]"
                      />
                    </div>
                  )}
                  <div className="p-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-[#38BDF8]">{dom.number}</span>
                      <ArrowRight className="h-3 w-3 text-slate-500 opacity-0 -translate-x-1 transition-all duration-150 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-[#38BDF8]" />
                    </div>
                    <h3 className="mt-1.5 font-display text-sm font-semibold text-white group-hover:text-[#38BDF8] transition-colors">
                      {dom.name}
                    </h3>
                    <p className="mt-1.5 text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                      {dom.summary}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2 rounded-lg border border-white/[0.08] bg-[#0B0E17] px-4 py-3 text-xs text-slate-300">
            <span className="font-mono text-[#38BDF8] mr-1">10 Cross-Cutting Subfields:</span>
            {aiSubfields.map((s) => (
              <Link
                key={s.id}
                to="/domains#subfields"
                className="sci-chip rounded border border-white/[0.07] bg-[#07090E] px-2.5 py-1 text-[11px] text-slate-300"
              >
                {s.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Merged Ecosystem Showcase: Series -> Episodes -> Environments */}
      <section className="border-b border-white/[0.08] bg-[#0B0E17]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-2 max-w-3xl">
              <p className="font-mono text-xs uppercase tracking-wider text-[#38BDF8]">
                Unified Architecture · Series → Episodes → Environments
              </p>
              <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
                Series, Episodes &amp; Environments
              </h2>
              <p className="text-sm text-slate-400 leading-relaxed">
                Every ThinkNet Research Series organizes structured Episodes that execute inside
                bound Environment Families on the 16-component Universal Episode Engine—spanning{' '}
                {researchSeriesCatalog.length} frontier Research Series,{' '}
                {environmentFamilies.length} Environment Families ({allSeries.length} sub-series),
                and {totalUnifiedEpisodes} total episodes.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <Link
                to="/environments"
                className="sci-btn inline-flex items-center gap-1.5 rounded-md bg-[#3B82F6] px-4 py-2 text-xs font-medium text-white hover:bg-[#2563EB] whitespace-nowrap"
              >
                <span>Open Merged Hub</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                to="/episodes"
                className="sci-chip inline-flex items-center gap-1.5 rounded-md border border-white/[0.1] bg-[#07090E] px-3.5 py-2 text-xs font-medium text-[#38BDF8] whitespace-nowrap"
              >
                <span>Episode Engine</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Interactive Layer Strip + View Switcher */}
          <div className="flex flex-col gap-4 rounded-lg border border-white/[0.08] bg-[#07090E] p-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
              <span className="rounded border border-[#38BDF8]/30 bg-[#0B0E17] px-2.5 py-1 text-white">
                01. Series ({researchSeriesCatalog.length} + {allSeries.length})
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-[#38BDF8]" />
              <span className="rounded border border-[#38BDF8]/30 bg-[#0B0E17] px-2.5 py-1 text-white">
                02. Episodes ({totalUnifiedEpisodes})
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-[#38BDF8]" />
              <span className="rounded border border-[#38BDF8]/30 bg-[#0B0E17] px-2.5 py-1 text-white">
                03. Bound Environments ({environmentFamilies.length} Families)
              </span>
            </div>

            <div className="flex flex-wrap gap-1 rounded-md border border-white/[0.08] bg-[#0B0E17] p-1">
              {[
                { id: 'unified', label: 'Unified View' },
                { id: 'series', label: `Research Series (${researchSeriesCatalog.length})` },
                { id: 'families', label: `Environment Families (${environmentFamilies.length})` },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setEcosystemTab(tab.id as 'unified' | 'series' | 'families')}
                  className={`sci-chip rounded px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
                    ecosystemTab === tab.id
                      ? 'bg-[#3B82F6] text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Research Series Grid (Series -> Episodes -> Bound Environments) */}
          {(ecosystemTab === 'unified' || ecosystemTab === 'series') && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-semibold text-white">
                  Five Specialized Research Series ({allResearchSeriesEpisodes.length} Episodes)
                </h3>
                <Link
                  to="/series"
                  className="font-mono text-xs text-[#38BDF8] hover:text-white transition-colors"
                >
                  Filter Research Series →
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {researchSeriesCatalog.map((series) => {
                  const asset = visualAssets.researchSeries[series.slug];
                  const boundEnvs = getEnvironmentsForResearchSeries(series.slug);
                  return (
                    <div
                      key={series.id}
                      className="sci-panel group flex flex-col justify-between overflow-hidden rounded-lg border border-white/[0.08] bg-[#07090E]"
                    >
                      <div>
                        <Link to={`/series/${series.slug}`} className="block border-b border-white/[0.06]">
                          <ResearchImage
                            src={asset.src}
                            alt={asset.alt}
                            aspectClass="aspect-[16/9]"
                          />
                        </Link>
                        <div className="p-5 space-y-2.5">
                          <div className="flex items-center justify-between text-[11px] font-mono">
                            <span className="text-[#38BDF8]">{series.subfield}</span>
                            <span className="text-slate-400 tabular-nums">
                              {series.episodeIds.length} Episodes → {boundEnvs.length} Env
                            </span>
                          </div>
                          <Link to={`/series/${series.slug}`} className="block">
                            <h4 className="font-display text-lg font-bold text-white group-hover:text-[#38BDF8] transition-colors">
                              {series.name}
                            </h4>
                          </Link>
                          <p className="text-xs font-mono text-slate-400">{series.tagline}</p>
                          <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
                            {series.subtitle}
                          </p>
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {boundEnvs.slice(0, 3).map((env) => (
                              <Link
                                key={env.envSeriesId}
                                to={env.route}
                                className="sci-chip rounded border border-white/[0.08] bg-[#0B0E17] px-2 py-0.5 font-mono text-[10px] text-slate-300 hover:border-[#38BDF8]/50 hover:text-white"
                              >
                                Env: {env.name}
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="mx-5 mb-5 border-t border-white/[0.06] pt-3 flex items-center justify-between text-xs">
                        <span className="font-mono text-[11px] text-slate-500">
                          {series.supportsLIIO ? 'LIIO Connected' : series.domainName}
                        </span>
                        <Link
                          to={`/series/${series.slug}`}
                          className="inline-flex items-center gap-1 text-[#38BDF8] hover:text-white"
                        >
                          Explore <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 6 Environment Families Grid */}
          {(ecosystemTab === 'unified' || ecosystemTab === 'families') && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-lg font-semibold text-white">
                  Six Core Environment Families ({allEpisodes.length} Execution Episodes)
                </h3>
                <Link
                  to="/environments"
                  className="font-mono text-xs text-[#38BDF8] hover:text-white transition-colors"
                >
                  Explore All {allEpisodes.length} Execution Episodes →
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {environmentFamilies.map((fam) => {
                  const stats = getFamilyStats(fam.slug);
                  const asset = visualAssets.families[fam.slug];
                  return (
                    <div
                      key={fam.id}
                      className="sci-panel group flex flex-col justify-between overflow-hidden rounded-lg border border-white/[0.08] bg-[#07090E]"
                    >
                      <div>
                        <Link
                          to={`/environments/${fam.slug}`}
                          className="block border-b border-white/[0.06]"
                        >
                          <ResearchImage
                            src={asset.src}
                            alt={asset.alt}
                            aspectClass="aspect-[16/9]"
                          />
                        </Link>
                        <div className="p-6 space-y-3">
                          <div className="flex items-center justify-between text-xs text-slate-400">
                            <span className="font-mono text-[#38BDF8]">
                              Family {fam.number}
                            </span>
                            <span className="font-mono tabular-nums">
                              {stats.seriesCount} Series · {stats.episodeCount} Episodes
                            </span>
                          </div>
                          <Link to={`/environments/${fam.slug}`} className="block">
                            <h4 className="font-display text-lg font-semibold text-white group-hover:text-[#38BDF8] transition-colors">
                              {fam.name}
                            </h4>
                          </Link>
                          <p className="text-xs text-slate-300 leading-relaxed">
                            {fam.description}
                          </p>
                        </div>
                      </div>

                      <div className="mx-6 mb-6 flex items-center justify-between border-t border-white/[0.06] pt-4">
                        <span className="text-xs text-slate-400 truncate max-w-[65%]">
                          {fam.tagline}
                        </span>
                        <Link
                          to={`/environments/${fam.slug}`}
                          className="sci-btn inline-flex items-center gap-1.5 rounded border border-white/[0.12] bg-[#0B0E17] px-3 py-1.5 text-xs font-medium text-white hover:border-[#38BDF8] hover:bg-[#3B82F6]/20 whitespace-nowrap shrink-0"
                        >
                          <span>Explore</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 5. Safety Series & Company-Specific AI Solutions Dual Spotlight */}
      <section className="border-b border-white/[0.08] bg-[#07090E]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
            {/* Safety & Trust Card */}
            <Link
              to="/safety"
              className="sci-panel group lg:col-span-6 flex flex-col justify-between overflow-hidden rounded-lg border border-white/[0.08] bg-[#0B0E17]"
            >
              <div>
                <div className="border-b border-white/[0.06]">
                  <ResearchImage
                    src={visualAssets.safetyTrust.src}
                    alt={visualAssets.safetyTrust.alt}
                    aspectClass="aspect-video"
                  />
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="font-mono text-[#38BDF8]">Unified Safety Series</span>
                    <span className="font-mono tabular-nums">
                      {safetySubfields.length} Subfields · 10 Lifecycle Stages
                    </span>
                  </div>
                  <h2 className="font-display text-2xl font-bold text-white group-hover:text-[#38BDF8] transition-colors">
                    AI Safety, Alignment, Security &amp; Trust
                  </h2>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    All fifteen safety disciplines—from Value Alignment, Red Teaming, and LIIO
                    Interpretability to Privacy, Governance, and Secure Serving—bound across a
                    unified lifecycle.
                  </p>
                </div>
              </div>
              <div className="mx-6 mb-6 pt-4 border-t border-white/[0.06]">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#38BDF8] group-hover:text-white transition-colors">
                  <span>Explore Safety &amp; Trust Series</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>

            {/* Company-Specific Solutions Card */}
            <Link
              to="/solutions"
              className="sci-panel group lg:col-span-6 flex flex-col justify-between overflow-hidden rounded-lg border border-white/[0.08] bg-[#0B0E17]"
            >
              <div>
                <div className="border-b border-white/[0.06]">
                  <ResearchImage
                    src={visualAssets.enterpriseMesh.src}
                    alt={visualAssets.enterpriseMesh.alt}
                    aspectClass="aspect-video"
                  />
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="font-mono text-[#38BDF8]">Enterprise &amp; Niche AI</span>
                    <span className="font-mono tabular-nums">
                      {companySolutionSystems.length} Systems · {nicheIndustrySolutions.length} Verticals
                    </span>
                  </div>
                  <h2 className="font-display text-2xl font-bold text-white group-hover:text-[#38BDF8] transition-colors">
                    Company-Specific AI Solutions
                  </h2>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Organizations do not receive generic templates. Six interconnected systems
                    deliver Discovery Profiling, Model Fit selection, tenant-isolated adaptation,
                    Enterprise Acceptance testing, and Industry × Company specialization.
                  </p>
                </div>
              </div>
              <div className="mx-6 mb-6 pt-4 border-t border-white/[0.06]">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-[#38BDF8] group-hover:text-white transition-colors">
                  <span>Explore Company AI Solutions</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Research Infrastructure (8 Divisions) */}
      <section className="border-b border-white/[0.08] bg-[#0B0E17]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                Core Technical Architecture
              </p>
              <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
                Research Infrastructure
              </h2>
              <p className="text-sm text-slate-400 leading-relaxed">
                Eight interconnected technical divisions spanning experiment management, custom
                GPU kernels, pretraining, data curation, distillation, architecture design,
                evaluation, and inference serving.
              </p>
            </div>
            <Link
              to="/infrastructure"
              className="sci-chip inline-flex items-center gap-1.5 rounded-md border border-white/[0.1] bg-[#07090E] px-3.5 py-2 text-xs font-medium text-[#38BDF8] whitespace-nowrap shrink-0"
            >
              <span>Inspect System Topology</span>
              <ChevronRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {researchDivisions.map((div) => (
              <Link
                key={div.id}
                to={`/infrastructure/${div.slug}`}
                className="sci-panel group flex flex-col justify-between rounded-lg border border-white/[0.08] bg-[#07090E] p-5"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-mono text-[#38BDF8]">{div.number}</span>
                    <span className="font-mono tabular-nums">{div.features.length} tools</span>
                  </div>
                  <h3 className="mt-2.5 font-display text-base font-semibold text-white group-hover:text-[#38BDF8] transition-colors">
                    {div.name}
                  </h3>
                  <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                    {div.summary}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-[11px] font-mono text-slate-500 group-hover:text-[#38BDF8] transition-colors">
                  Inspect topology <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Agentic Research (15 Agents) & LIIO Asymmetric Split */}
      <section className="border-b border-white/[0.08] bg-[#07090E]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
            {/* Agentic Research Card */}
            <div className="lg:col-span-7 flex flex-col justify-between rounded-lg border border-white/[0.08] bg-[#0B0E17] p-7">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-mono text-[#38BDF8]">
                    Agentic Research &amp; Engineering System
                  </span>
                  <span className="font-mono tabular-nums">
                    {specializedAgents.length} Specialized Agents · 3 Autonomy Levels
                  </span>
                </div>
                <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  Specialized AI Agents
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Fifteen coordinated agents operate under sandboxing, permission boundaries, audit
                  logs, resource limits, and rollback safeguards across research, MMTE/MIE, safety,
                  and enterprise delivery. Click any agent to inspect its scope.
                </p>

                <div className="grid grid-cols-1 gap-2 pt-2 sm:grid-cols-3">
                  {specializedAgents.slice(0, 9).map((agent) => (
                    <Link
                      key={agent.id}
                      to={`/agentic-ai#${agent.slug}`}
                      className="sci-chip group rounded border border-white/[0.06] bg-[#07090E] px-3 py-2.5"
                    >
                      <p className="text-xs font-semibold text-white group-hover:text-[#38BDF8] truncate transition-colors">
                        {agent.code}. {agent.name}
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-400 truncate">
                        {agent.primaryDomain}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-white/[0.06]">
                <Link
                  to="/agentic-ai"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#38BDF8] hover:text-white transition-colors"
                >
                  <span>Explore All {specializedAgents.length} Agents &amp; Governance</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* LIIO Observatory Card */}
            <div className="lg:col-span-5 flex flex-col justify-between overflow-hidden rounded-lg border border-white/[0.08] bg-[#0B0E17]">
              <div>
                <div className="border-b border-white/[0.06]">
                  <ResearchImage
                    src={visualAssets.liioOptics.src}
                    alt={visualAssets.liioOptics.alt}
                    aspectClass="aspect-video"
                    interactive
                  />
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="font-mono text-[#38BDF8]">Interpretability &amp; Safety</span>
                    <span className="font-mono tabular-nums">
                      {liioCapabilities.length} Analytical Instruments
                    </span>
                  </div>
                  <h2 className="font-display text-2xl font-bold text-white">
                    LIIO — LLM Internal Intelligence Observatory
                  </h2>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Inspect, measure, visualize, and experimentally investigate internal transformer
                    computations—linked directly with Architecture, Training, Evaluation, Research
                    Intelligence, and AI Safety.
                  </p>

                  <ul className="space-y-1.5 pt-1 text-xs text-slate-300">
                    {liioCapabilities.slice(0, 4).map((cap) => (
                      <li key={cap.id}>
                        <Link
                          to={`/liio#${cap.id}`}
                          className="sci-chip group flex items-center justify-between rounded border border-white/[0.05] bg-[#07090E] px-3 py-2"
                        >
                          <span>
                            <span className="font-mono text-[#38BDF8] mr-2">{cap.number}</span>
                            <span className="group-hover:text-white">{cap.name}</span>
                          </span>
                          <span className="font-mono text-[11px] text-slate-500 group-hover:text-[#38BDF8]">
                            {cap.category} →
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mx-6 mb-6 pt-4 border-t border-white/[0.06]">
                <Link
                  to="/liio"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#38BDF8] hover:text-white transition-colors"
                >
                  <span>Open LIIO Observatory</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Closing Section */}
      <section className="bg-[#0B0E17]">
        <div className="mx-auto max-w-5xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl text-balance">
            Building the infrastructure for the next generation of intelligence.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-400 leading-relaxed">
            Explore the expanded ThinkNet ecosystem—spanning {totalUnifiedEpisodes} total episodes
            across 5 Research Series and 6 Environment Families, 10 AI domains, 9 workspaces, 15
            safety disciplines, and custom organizational AI engineering.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/environments"
              className="sci-btn inline-flex items-center gap-2 rounded-md bg-[#3B82F6] px-6 py-3 text-sm font-medium text-white hover:bg-[#2563EB]"
            >
              <span>Explore ThinkNet</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/research/roadmap"
              className="sci-btn inline-flex items-center gap-2 rounded-md border border-white/[0.12] bg-[#07090E] px-6 py-3 text-sm font-medium text-slate-200 hover:border-[#38BDF8]/60 hover:text-white"
            >
              <span>Development Roadmap</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
