import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ResearchImage } from '../../components/shared/ResearchImage';
import { visualAssets } from '../../data/visualAssets';
import {
  safetyIntegrationBridges,
  safetySubfields,
  unifiedSafetyLifecycle,
} from '../../data/safety/safetySeries';

function resolveSystemRoute(sys: string): string {
  const lower = sys.toLowerCase();
  if (lower.includes('liio') || lower.includes('interpretability')) return '/liio';
  if (lower.includes('eval') || lower.includes('arena')) return '/research/evaluation';
  if (lower.includes('agent')) return '/agentic-ai';
  if (lower.includes('company') || lower.includes('enterprise')) return '/solutions';
  if (lower.includes('env') || lower.includes('episode')) return '/environments';
  return '/infrastructure';
}

export function SafetyTrustPage() {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [selectedBridge, setSelectedBridge] = useState<string>('All');
  const [selectedSubfieldId, setSelectedSubfieldId] = useState<string>(safetySubfields[0].id);

  const visibleSubfields =
    selectedBridge === 'All'
      ? safetySubfields
      : safetySubfields.filter((s) =>
          s.connectedSystems.some((c) => c.toLowerCase().includes(selectedBridge.toLowerCase()))
        );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="border-b border-white/[0.08] pb-10 grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-center">
          <p className="font-mono text-xs uppercase tracking-wider text-[#38BDF8]">
            Part 8 · Unified Safety, Alignment, Security &amp; Trust Architecture
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl text-balance">
            AI Safety, Alignment, Security &amp; Trust Series
          </h1>
          <p className="mt-3 text-sm text-slate-300 sm:text-base leading-relaxed">
            Safety is woven into every ThinkNet workflow from the very first design step. Explore
            all fifteen safety disciplines, step through the ten-stage Unified Safety Lifecycle, and
            jump directly into live verification surfaces.
          </p>
        </div>
        <div className="lg:col-span-5 overflow-hidden rounded-lg border border-white/[0.08] sci-panel">
          <ResearchImage
            src={visualAssets.safetyTrust.src}
            alt={visualAssets.safetyTrust.alt}
            caption={visualAssets.safetyTrust.caption}
            aspectClass="aspect-video lg:h-full"
            interactive
          />
        </div>
      </header>

      {/* Section 1: 10-Stage Unified Safety Lifecycle */}
      <section className="py-12 border-b border-white/[0.08]">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-white">
              Ten-Stage Unified Safety Lifecycle
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Continuous closed-loop governance connecting all 15 safety subfields from risk discovery through live incident recovery.
            </p>
          </div>
          <span className="font-mono text-xs text-[#38BDF8]">
            Select any stage to inspect gate criteria
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5 lg:grid-cols-10">
          {unifiedSafetyLifecycle.map((stage, idx) => {
            const active = idx === activeStageIdx;
            return (
              <button
                key={stage.step}
                type="button"
                onClick={() => setActiveStageIdx(idx)}
                className={`sci-chip rounded-md border p-3 text-left ${
                  active
                    ? 'border-[#38BDF8] bg-[#101A2E] shadow-[0_0_20px_-8px_rgba(56,189,248,0.45)]'
                    : 'border-white/[0.08] bg-[#0B0E17]'
                }`}
              >
                <span className="font-mono text-[11px] text-[#38BDF8]">{stage.step}</span>
                <p className="mt-1 font-display text-xs font-semibold text-white">
                  {stage.name}
                </p>
              </button>
            );
          })}
        </div>

        <div className="mt-4 rounded-lg border border-[#38BDF8]/30 bg-[#0B0E17] p-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="font-mono text-xs text-[#38BDF8]">
              Stage {unifiedSafetyLifecycle[activeStageIdx].step} — {unifiedSafetyLifecycle[activeStageIdx].name}
            </span>
            <p className="mt-1 text-sm text-slate-200">
              {unifiedSafetyLifecycle[activeStageIdx].summary}
            </p>
          </div>
          <span className="font-mono text-[11px] text-slate-400 whitespace-nowrap shrink-0">
            Mandatory Release Gate
          </span>
        </div>
      </section>

      {/* Section 2: All 15 Unified Safety Subfields */}
      <section className="py-12 border-b border-white/[0.08]">
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-white">
              Fifteen Safety, Alignment, Security &amp; Trust Subfields
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Filter by ecosystem bridge or click any card and connected system to jump straight to verification tools.
            </p>
          </div>

          <div className="flex flex-wrap gap-1 rounded-lg border border-white/[0.08] bg-[#0B0E17] p-1">
            {['All', 'LIIO', 'Evaluation', 'Governance', 'Agentic', 'Company'].map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedBridge(tag)}
                className={`sci-chip rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 ${
                  selectedBridge === tag
                    ? 'bg-[#3B82F6] text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visibleSubfields.map((sub) => {
            const active = selectedSubfieldId === sub.id;
            return (
              <article
                key={sub.id}
                id={sub.id}
                onClick={() => setSelectedSubfieldId(sub.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedSubfieldId(sub.id);
                  }
                }}
                className={`sci-panel cursor-pointer scroll-mt-24 flex flex-col justify-between rounded-lg border bg-[#0B0E17] p-6 space-y-4 ${
                  active ? 'border-[#38BDF8]/70' : 'border-white/[0.08]'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="font-mono text-[#38BDF8]">Subfield {sub.number}</span>
                    <span className="font-mono text-slate-500">
                      {active ? 'Focused' : 'Safety Series'}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">{sub.name}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{sub.description}</p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {sub.focusAreas.map((f) => (
                      <span
                        key={f}
                        className="rounded border border-white/[0.06] bg-[#07090E] px-2.5 py-1 text-[11px] text-slate-300"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="border-t border-white/[0.06] pt-3 flex flex-wrap gap-1.5 text-[11px] font-mono">
                  {sub.connectedSystems.map((sys) => (
                    <Link
                      key={sys}
                      to={resolveSystemRoute(sys)}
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

      {/* Section 3: 9 Core Ecosystem Integration Bridges */}
      <section className="pt-12">
        <div className="mb-6">
          <h2 className="font-display text-2xl font-bold text-white">
            Nine Direct Ecosystem Safety Integrations
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Every critical system in ThinkNet consumes and reports signals into the Safety &amp; Trust Series.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {safetyIntegrationBridges.map((bridge) => (
            <Link
              key={bridge.system}
              to={bridge.route}
              className="sci-panel group flex flex-col justify-between rounded-lg border border-white/[0.08] bg-[#0B0E17] p-5"
            >
              <div className="space-y-2">
                <h3 className="font-display text-base font-bold text-white group-hover:text-[#38BDF8] transition-colors">
                  {bridge.system}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">{bridge.role}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[#38BDF8]">
                <span>Inspect Integration</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
