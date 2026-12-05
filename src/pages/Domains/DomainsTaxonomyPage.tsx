import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ResearchImage } from '../../components/shared/ResearchImage';
import { visualAssets } from '../../data/visualAssets';
import {
  aiDomains,
  aiSubfields,
  appliedAILifecycle,
  commonFoundationComponents,
  organizationWorkflowSteps,
  researcherWorkflowSteps,
  strategicProductDivisions,
} from '../../data/taxonomy/domainsAndSubfields';
import { allEpisodes, allSeries, getFamilyBySlug } from '../../data/environments';
import { allResearchSeriesEpisodes, researchSeriesCatalog } from '../../data/researchSeries';

export function DomainsTaxonomyPage() {
  const [selectedDomainId, setSelectedDomainId] = useState<string>('all');
  const [activeAppliedStage, setActiveAppliedStage] = useState<number>(0);
  const [selectedSubfieldId, setSelectedSubfieldId] = useState<string | null>(null);
  const [activeWorkflowStep, setActiveWorkflowStep] = useState<number>(0);
  const [workflowTab, setWorkflowTab] = useState<'organization' | 'researcher'>('organization');

  const filteredSubfields = useMemo(() => {
    if (selectedDomainId === 'all') return aiSubfields;
    return aiSubfields.filter((s) => s.connectedDomainIds.includes(selectedDomainId));
  }, [selectedDomainId]);

  const activeWorkflow =
    workflowTab === 'organization' ? organizationWorkflowSteps : researcherWorkflowSteps;

  const currentStage = appliedAILifecycle[activeAppliedStage] ?? appliedAILifecycle[0];
  const currentWf = activeWorkflow[activeWorkflowStep] ?? activeWorkflow[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="border-b border-white/[0.08] pb-10 grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-center">
          <p className="font-mono text-xs uppercase tracking-wider text-[#38BDF8]">
            ThinkNet Ecosystem Taxonomy &amp; Common Architecture
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl text-balance">
            Ten AI Domains, Ten Subfields &amp; Unified Product Architecture
          </h1>
          <p className="mt-3 text-sm text-slate-300 sm:text-base leading-relaxed">
            Explore every discipline with total freedom—from ten strict top-level AI domains and
            ten specialized subfields to a 20-component Common Foundation and twelve strategic
            divisions (A–L).
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href="#domains"
              className="sci-btn rounded-md bg-[#3B82F6] px-4 py-2 text-xs font-medium text-white hover:bg-[#2563EB] whitespace-nowrap"
            >
              10 AI Domains
            </a>
            <a
              href="#subfields"
              className="sci-btn rounded-md border border-white/[0.12] bg-[#0B0E17] px-4 py-2 text-xs font-medium text-slate-200 hover:border-[#38BDF8]/50 hover:text-white whitespace-nowrap"
            >
              10 Subfields
            </a>
            <a
              href="#common-foundation"
              className="sci-btn rounded-md border border-white/[0.12] bg-[#0B0E17] px-4 py-2 text-xs font-medium text-slate-200 hover:border-[#38BDF8]/50 hover:text-white whitespace-nowrap"
            >
              20 Foundation Pillars
            </a>
            <a
              href="#divisions"
              className="sci-btn rounded-md border border-white/[0.12] bg-[#0B0E17] px-4 py-2 text-xs font-medium text-slate-200 hover:border-[#38BDF8]/50 hover:text-white whitespace-nowrap"
            >
              12 Strategic Divisions
            </a>
          </div>
        </div>
        <div className="lg:col-span-5 overflow-hidden rounded-lg border border-white/[0.08] sci-panel">
          <ResearchImage
            src={visualAssets.multimodalMie.src}
            alt={visualAssets.multimodalMie.alt}
            caption="Unified Multi-Domain Research & Engineering Topology"
            aspectClass="aspect-video lg:h-full"
            interactive
          />
        </div>
      </header>

      {/* ThinkNet Structural Hierarchy Band */}
      <section className="py-10 border-b border-white/[0.08] space-y-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-[#38BDF8]">
              Canonical Classification Model
            </span>
            <h2 className="mt-1 font-display text-xl font-bold text-white">
              ThinkNet Structural Hierarchy (Domains → Platforms → Series → Episodes → Environments)
            </h2>
          </div>
          <Link
            to="/environments"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#38BDF8] hover:text-white"
          >
            <span>Open Merged Series &amp; Env Hub</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {[
            {
              tier: 'Tier 01',
              title: 'AI Domains (10)',
              detail: 'Top-level scientific & applied disciplines including Text & Language AI, World Models, and Applied AI.',
              to: '#domains',
            },
            {
              tier: 'Tier 02',
              title: 'Subfields (10)',
              detail: 'Specialized sub-tracks such as LLM Research, AI Hardware & Systems, and Distributed AI.',
              to: '#subfields',
            },
            {
              tier: 'Tier 03',
              title: `Research Series (${researchSeriesCatalog.length} + ${allSeries.length})`,
              detail: `${researchSeriesCatalog.length} flagship Research Series + ${allSeries.length} Environment Series organizing capability curricula.`,
              to: '/environments',
            },
            {
              tier: 'Tier 04',
              title: `Episodes (${allResearchSeriesEpisodes.length + allEpisodes.length})`,
              detail: `${allResearchSeriesEpisodes.length} Series Episodes & ${allEpisodes.length} Execution Episodes structured across groups and difficulty tiers.`,
              to: '/episodes',
            },
            {
              tier: 'Tier 05',
              title: 'Bound Environments (6)',
              detail: 'Interactive deterministic sandboxes & simulators where every episode executes.',
              to: '/environments/intelligence-research',
            },
            {
              tier: 'Tier 06',
              title: 'Challenges & LIIO',
              detail: '6 flagship capstones plus live transformer interpretability and safety telemetry.',
              to: '/liio',
            },
          ].map((item) =>
            item.to.startsWith('#') ? (
              <a
                key={item.tier}
                href={item.to}
                className="sci-panel rounded-lg border border-white/[0.08] bg-[#0B0E17] p-4 space-y-1.5"
              >
                <span className="font-mono text-[11px] text-[#38BDF8]">{item.tier}</span>
                <h3 className="font-display text-sm font-bold text-white">{item.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{item.detail}</p>
              </a>
            ) : (
              <Link
                key={item.tier}
                to={item.to}
                className="sci-panel rounded-lg border border-white/[0.08] bg-[#0B0E17] p-4 space-y-1.5"
              >
                <span className="font-mono text-[11px] text-[#38BDF8]">{item.tier}</span>
                <h3 className="font-display text-sm font-bold text-white">{item.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{item.detail}</p>
              </Link>
            )
          )}
        </div>
      </section>

      {/* Section 1: 10 Top-Level AI Domains */}
      <section id="domains" className="scroll-mt-20 py-12 border-b border-white/[0.08]">
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-white">
              Ten Top-Level AI Domains
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Click any domain capability to filter cross-cutting subfields, or jump straight into connected training environments.
            </p>
          </div>
          <span className="font-mono text-xs text-[#38BDF8]">
            10 Canonical Domains
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {aiDomains.map((dom) => {
            const domainAsset = visualAssets.domains[dom.id];
            const isDomainFocused = selectedDomainId === dom.id;
            return (
              <article
                key={dom.id}
                id={dom.slug}
                className={`sci-panel group scroll-mt-24 flex flex-col justify-between overflow-hidden rounded-lg border bg-[#0B0E17] ${
                  isDomainFocused ? 'border-[#38BDF8]/70' : 'border-white/[0.08]'
                }`}
              >
                <div>
                  {domainAsset && (
                    <div className="border-b border-white/[0.06]">
                      <ResearchImage
                        src={domainAsset.src}
                        alt={domainAsset.alt}
                        aspectClass="aspect-[16/9]"
                        interactive
                      />
                    </div>
                  )}
                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span className="font-mono text-[#38BDF8]">Domain {dom.number}</span>
                      <a
                        href="#subfields"
                        onClick={() => setSelectedDomainId(dom.id)}
                        className="font-mono text-slate-400 hover:text-[#38BDF8] transition-colors"
                      >
                        Divisions {dom.relatedDivisionCodes.join(', ')} · Filter Subfields →
                      </a>
                    </div>
                    <h3 className="font-display text-xl font-bold text-white group-hover:text-[#38BDF8] transition-colors">
                      {dom.name}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">{dom.summary}</p>
                    <div className="grid grid-cols-2 gap-1.5 pt-2 sm:grid-cols-3">
                      {dom.capabilities.map((cap) => (
                        <Link
                          key={cap}
                          to={`/data-generator?topic=${encodeURIComponent(cap)}`}
                          title={`Explore ${cap} inside ThinkNet Data Generator`}
                          className="sci-chip rounded border border-white/[0.06] bg-[#07090E] px-2.5 py-1.5 text-xs text-slate-300 truncate"
                        >
                          {cap}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mx-6 mb-6 space-y-3 border-t border-white/[0.06] pt-4 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-slate-500">Connected Environments:</span>
                    <div className="flex flex-wrap gap-3">
                      {dom.relatedEnvironmentSlugs.map((slug) => {
                        const fam = getFamilyBySlug(slug);
                        if (!fam) return null;
                        return (
                          <Link
                            key={slug}
                            to={`/environments/${slug}`}
                            className="text-[#38BDF8] hover:text-white transition-colors"
                          >
                            {fam.shortName} →
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                  {researchSeriesCatalog.some((s) => s.domainId === dom.id) && (
                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.05] pt-3">
                      <span className="font-mono text-slate-500">Research Series:</span>
                      <div className="flex flex-wrap gap-2">
                        {researchSeriesCatalog
                          .filter((s) => s.domainId === dom.id)
                          .map((s) => (
                            <Link
                              key={s.id}
                              to={`/series/${s.slug}`}
                              className="sci-chip rounded border border-[#38BDF8]/30 bg-[#07090E] px-2.5 py-0.5 font-mono text-[11px] text-[#38BDF8] hover:text-white"
                            >
                              {s.name} ({s.episodeIds.length})
                            </Link>
                          ))}
                      </div>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Section 2: Real-World Problems & Applied AI Lifecycle (Domain 10) */}
      <section id="applied-ai" className="scroll-mt-20 py-12 border-b border-white/[0.08]">
        <div className="rounded-lg border border-[#38BDF8]/30 bg-[#0B0E17] p-6 space-y-6">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-[#38BDF8]">
                Domain 10 · Interactive Impact Pipeline
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold text-white">
                Real-World Problems &amp; Applied AI Pipeline
              </h2>
              <p className="mt-2 max-w-3xl text-sm text-slate-300 leading-relaxed">
                Applies AI research across healthcare, education, agriculture, food security, climate,
                energy, water, transportation, manufacturing, disaster response, and accessibility.
                Select any stage below to inspect its workflow gate.
              </p>
            </div>
            <Link
              to="/solutions"
              className="sci-btn inline-flex items-center gap-2 rounded-md bg-[#3B82F6] px-4 py-2 text-xs font-medium text-white hover:bg-[#2563EB] whitespace-nowrap shrink-0"
            >
              <span>Explore Applied &amp; Enterprise Solutions</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:grid-cols-9">
            {appliedAILifecycle.map((stage, idx) => {
              const active = idx === activeAppliedStage;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveAppliedStage(idx)}
                  className={`sci-chip rounded border p-3.5 text-left space-y-1.5 ${
                    active
                      ? 'border-[#38BDF8] bg-[#101A2E] shadow-[0_0_20px_-8px_rgba(56,189,248,0.45)]'
                      : 'border-white/[0.08] bg-[#07090E]'
                  }`}
                >
                  <span className="font-mono text-[11px] text-[#38BDF8]">{stage.step}</span>
                  <p className="font-display text-xs font-semibold text-white">{stage.name}</p>
                </button>
              );
            })}
          </div>

          <div className="rounded-md border border-white/[0.08] bg-[#07090E] p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="font-mono text-xs text-[#38BDF8]">
                Stage {currentStage.step} · {currentStage.name}
              </span>
              <p className="mt-1 text-sm text-slate-200">{currentStage.description}</p>
            </div>
            <Link
              to="/solutions#niche-builder"
              className="sci-btn inline-flex items-center gap-1.5 rounded border border-white/[0.12] bg-[#0B0E17] px-3 py-2 text-xs text-slate-200 hover:border-[#38BDF8] hover:text-white whitespace-nowrap shrink-0"
            >
              <span>Configure Industry Stack</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 3: 10 Specialized Cross-Cutting AI Subfields */}
      <section id="subfields" className="scroll-mt-20 py-12 border-b border-white/[0.08]">
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-white">
              Ten Specialized Cross-Cutting AI Subfields
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Filter by domain or click any subfield card to inspect its cross-domain bridges.
            </p>
          </div>
        </div>

        <div className="mb-6 flex flex-wrap gap-1.5 rounded-lg border border-white/[0.08] bg-[#0B0E17] p-1.5">
          <button
            type="button"
            onClick={() => setSelectedDomainId('all')}
            className={`sci-chip rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 ${
              selectedDomainId === 'all'
                ? 'bg-[#3B82F6] text-white'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            All Subfields ({aiSubfields.length})
          </button>
          {aiDomains.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => setSelectedDomainId(d.id)}
              className={`sci-chip rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 ${
                selectedDomainId === d.id
                  ? 'bg-[#3B82F6] text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {d.number}. {d.name.split(' ')[0]}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredSubfields.map((sub) => {
            const isExpanded = selectedSubfieldId === sub.id;
            return (
              <div
                key={sub.id}
                onClick={() => setSelectedSubfieldId(isExpanded ? null : sub.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedSubfieldId(isExpanded ? null : sub.id);
                  }
                }}
                className={`sci-panel cursor-pointer rounded-lg border bg-[#0B0E17] p-5 space-y-3 ${
                  isExpanded ? 'border-[#38BDF8]/70' : 'border-white/[0.08]'
                }`}
              >
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-mono text-[#38BDF8]">Subfield {sub.number}</span>
                  <span className="font-mono tabular-nums text-slate-400">
                    {sub.connectedDomainIds.length} domain links
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-white">{sub.name}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{sub.description}</p>
                <div className="flex flex-wrap gap-2 border-t border-white/[0.06] pt-3 text-xs text-slate-400">
                  {sub.connectedDomainIds.map((domId) => {
                    const dom = aiDomains.find((d) => d.id === domId);
                    if (!dom) return null;
                    return (
                      <a
                        key={domId}
                        href={`#${dom.slug}`}
                        onClick={(e) => e.stopPropagation()}
                        className="sci-chip rounded border border-white/[0.08] bg-[#07090E] px-2.5 py-1 text-[11px] text-slate-300"
                      >
                        {dom.number}. {dom.name}
                      </a>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 4: 20-Component Common Foundation & Canonical End-to-End Workflows */}
      <section id="common-foundation" className="scroll-mt-20 py-12 border-b border-white/[0.08] space-y-10">
        <div>
          <h2 className="font-display text-2xl font-bold text-white">
            The Common Technical Foundation (20 Shared Pillars)
          </h2>
          <p className="mt-1 text-sm text-slate-400 max-w-3xl">
            Click any pillar below to launch straight into its live surface—every workspace, safety
            control, and enterprise workflow connects through one interoperable backbone.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5">
            {commonFoundationComponents.map((comp) => (
              <Link
                key={comp.id}
                to={comp.route}
                className="sci-panel group rounded-lg border border-white/[0.08] bg-[#0B0E17] p-4"
              >
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-500">
                  <span className="text-[#38BDF8]">{comp.number}</span>
                  <span>{comp.category.split(' ')[0]}</span>
                </div>
                <p className="mt-2 font-display text-sm font-semibold text-white group-hover:text-[#38BDF8] transition-colors">
                  {comp.name}
                </p>
              </Link>
            ))}
          </div>
        </div>

        {/* Interactive End-to-End Workflows */}
        <div className="rounded-lg border border-white/[0.08] bg-[#0B0E17] p-6 space-y-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-display text-xl font-bold text-white">
                End-to-End Shared Infrastructure Workflows
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Switch perspectives and click any step to inspect its underlying system handoff.
              </p>
            </div>
            <div className="flex gap-1 rounded-lg border border-white/[0.08] bg-[#07090E] p-1">
              <button
                type="button"
                onClick={() => {
                  setWorkflowTab('organization');
                  setActiveWorkflowStep(0);
                }}
                className={`sci-chip rounded px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
                  workflowTab === 'organization'
                    ? 'bg-[#3B82F6] text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Organization Solution Flow (10 Steps)
              </button>
              <button
                type="button"
                onClick={() => {
                  setWorkflowTab('researcher');
                  setActiveWorkflowStep(0);
                }}
                className={`sci-chip rounded px-3 py-1.5 text-xs font-medium whitespace-nowrap ${
                  workflowTab === 'researcher'
                    ? 'bg-[#3B82F6] text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Researcher Investigation Flow (9 Steps)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {activeWorkflow.map((w, idx) => {
              const active = idx === activeWorkflowStep;
              return (
                <button
                  key={w.step}
                  type="button"
                  onClick={() => setActiveWorkflowStep(idx)}
                  className={`sci-chip rounded border p-4 text-left space-y-2 ${
                    active
                      ? 'border-[#38BDF8] bg-[#101A2E] shadow-[0_0_20px_-8px_rgba(56,189,248,0.45)]'
                      : 'border-white/[0.08] bg-[#07090E]'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-[#38BDF8]">Step {w.step}</span>
                    <span className="text-slate-500">{w.system}</span>
                  </div>
                  <p className="font-display text-sm font-semibold text-white">{w.title}</p>
                  <p className="text-xs text-slate-400 leading-relaxed">{w.detail}</p>
                </button>
              );
            })}
          </div>

          <div className="rounded border border-white/[0.08] bg-[#07090E] p-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs">
            <div>
              <span className="font-mono text-[#38BDF8]">
                Active Handoff · Step {currentWf.step} ({currentWf.system})
              </span>
              <p className="mt-0.5 text-slate-200">{currentWf.detail}</p>
            </div>
            <Link
              to={workflowTab === 'organization' ? '/solutions' : '/research'}
              className="sci-btn inline-flex items-center gap-1.5 rounded border border-white/[0.12] bg-[#0B0E17] px-3 py-1.5 text-white hover:border-[#38BDF8] whitespace-nowrap shrink-0"
            >
              <span>Open {workflowTab === 'organization' ? 'Solutions' : 'Research'} Surface</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 5: 12 Strategic Product Divisions (A–L) */}
      <section id="divisions" className="scroll-mt-20 pt-12">
        <div className="mb-8">
          <h2 className="font-display text-2xl font-bold text-white">
            Twelve Strategic Product Architecture Divisions (A–L)
          </h2>
          <p className="mt-1 text-sm text-slate-400 max-w-3xl">
            Hover and click any division to navigate directly to its live infrastructure, agents, or environment tools.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {strategicProductDivisions.map((div) => (
            <Link
              key={div.id}
              to={div.primaryRoute}
              className="sci-panel group flex flex-col justify-between rounded-lg border border-white/[0.08] bg-[#0B0E17] p-5"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-mono text-[#38BDF8]">Division {div.code}</span>
                  <span className="font-mono text-slate-500 group-hover:text-slate-300 transition-colors">
                    Shared Architecture
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-white group-hover:text-[#38BDF8] transition-colors">
                  {div.name}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">{div.scope}</p>
              </div>

              <div className="mt-4 border-t border-white/[0.06] pt-3 flex items-center justify-between text-xs text-slate-400">
                <span className="truncate max-w-[80%]">
                  {div.connectedSystems.join(' · ')}
                </span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform duration-150 group-hover:translate-x-1 group-hover:text-[#38BDF8]" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
