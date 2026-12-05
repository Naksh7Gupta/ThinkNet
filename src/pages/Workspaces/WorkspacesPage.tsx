import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ResearchImage } from '../../components/shared/ResearchImage';
import { visualAssets } from '../../data/visualAssets';
import { targetUserCategories, workspacePersonas } from '../../data/workspaces/personas';
import { aiDomains } from '../../data/taxonomy/domainsAndSubfields';

function resolveModuleRoute(mod: string): string {
  const m = mod.toLowerCase();
  if (m.includes('liio')) return '/liio';
  if (m.includes('mie')) return '/environments/multilingual-intelligence';
  if (m.includes('mmte')) return '/environments/multimodal-training';
  if (m.includes('episode') || m.includes('directory')) return '/episodes';
  if (m.includes('data')) return '/data-generator';
  if (m.includes('safety')) return '/safety';
  if (m.includes('agent')) return '/agentic-ai';
  if (m.includes('eval')) return '/research/evaluation';
  if (m.includes('solution') || m.includes('enterprise') || m.includes('niche')) return '/solutions';
  if (m.includes('kernel') || m.includes('compute') || m.includes('inference')) return '/infrastructure';
  return '/research';
}

export function WorkspacesPage() {
  const [selectedWorkspaceId, setSelectedWorkspaceId] = useState<string>(workspacePersonas[0].id);

  const activeWorkspace =
    workspacePersonas.find((w) => w.id === selectedWorkspaceId) ?? workspacePersonas[0];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="border-b border-white/[0.08] pb-10 grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-center">
          <p className="font-mono text-xs uppercase tracking-wider text-[#38BDF8]">
            19 User Categories · 9 Interconnected Workspaces
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl text-balance">
            Unified ThinkNet Professional Workspaces
          </h1>
          <p className="mt-3 text-sm text-slate-300 sm:text-base leading-relaxed">
            Choose your workspace below—whether you are researching intelligence, engineering
            kernels, directing multimodal creations, teaching students, or building enterprise AI.
            Every surface connects directly to ThinkNet&apos;s shared foundation.
          </p>
        </div>
        <div className="lg:col-span-5 overflow-hidden rounded-lg border border-white/[0.08] sci-panel">
          <ResearchImage
            src={visualAssets.heroLab.src}
            alt={visualAssets.heroLab.alt}
            caption="Shared Foundation · Nine Specialized Workspace Views"
            aspectClass="aspect-video lg:h-full"
            interactive
          />
        </div>
      </header>

      {/* Interactive 9-Workspace Selector & Live Capability View */}
      <section className="py-12 border-b border-white/[0.08]">
        <div className="mb-6">
          <h2 className="font-display text-2xl font-bold text-white">
            Nine Interconnected Workspace Personas
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Select a workspace to inspect its workflows and jump straight into any shared module, domain, or agent.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
          {/* Workspace Selector List */}
          <div className="lg:col-span-4 space-y-1.5">
            {workspacePersonas.map((ws) => {
              const active = ws.id === activeWorkspace.id;
              return (
                <button
                  key={ws.id}
                  type="button"
                  onClick={() => setSelectedWorkspaceId(ws.id)}
                  className={`sci-chip flex w-full items-center justify-between rounded-md border px-4 py-3 text-left ${
                    active
                      ? 'border-[#38BDF8] bg-[#101A2E] text-white shadow-[0_0_20px_-8px_rgba(56,189,248,0.45)]'
                      : 'border-white/[0.08] bg-[#0B0E17] text-slate-300'
                  }`}
                >
                  <div>
                    <span className="font-mono text-[11px] text-[#38BDF8] mr-2">
                      {ws.number}
                    </span>
                    <span className="font-display text-sm font-semibold">{ws.name}</span>
                  </div>
                  <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                    {ws.targetUsers.length} roles
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Workspace Specification Stage */}
          <div
            id={activeWorkspace.id}
            className="lg:col-span-8 rounded-lg border border-white/[0.08] bg-[#0B0E17] p-6 space-y-6"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between border-b border-white/[0.06] pb-5">
              <div>
                <p className="font-mono text-xs text-[#38BDF8]">
                  Workspace {activeWorkspace.number} · Shared Infrastructure Layer
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-white">
                  {activeWorkspace.name}
                </h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  {activeWorkspace.purpose}
                </p>
              </div>
              <Link
                to={activeWorkspace.routeTarget}
                className="sci-btn inline-flex items-center gap-2 rounded-md bg-[#3B82F6] px-4 py-2 text-xs font-medium text-white hover:bg-[#2563EB] whitespace-nowrap shrink-0"
              >
                <span>Open Primary Surface</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="space-y-2.5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Primary Workflows
                </p>
                <ul className="space-y-2">
                  {activeWorkspace.primaryWorkflows.map((wf) => (
                    <li
                      key={wf}
                      className="sci-chip rounded border border-white/[0.06] bg-[#07090E] px-3.5 py-2.5 text-xs text-slate-200 leading-relaxed"
                    >
                      {wf}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-5">
                <div className="space-y-2">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Shared ThinkNet Modules (Click to Launch)
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {activeWorkspace.sharedModules.map((mod) => (
                      <Link
                        key={mod}
                        to={resolveModuleRoute(mod)}
                        className="sci-chip flex items-center justify-between rounded border border-white/[0.06] bg-[#07090E] px-3 py-2 text-xs text-slate-300"
                      >
                        <span className="truncate">{mod}</span>
                        <ArrowRight className="h-3 w-3 shrink-0 text-[#38BDF8] ml-1.5" />
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Served User Categories
                  </p>
                  <p className="text-xs text-slate-300">
                    {activeWorkspace.targetUsers.join(' · ')}
                  </p>
                </div>

                <div className="space-y-2">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Primary Domains &amp; Agents
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {activeWorkspace.connectedDomainIds.map((id) => {
                      const dom = aiDomains.find((d) => d.id === id);
                      if (!dom) return null;
                      return (
                        <Link
                          key={dom.id}
                          to={`/domains#${dom.slug}`}
                          className="sci-chip rounded border border-white/[0.06] bg-[#07090E] px-2.5 py-1 text-[11px] text-[#38BDF8]"
                        >
                          {dom.name}
                        </Link>
                      );
                    })}
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {activeWorkspace.recommendedAgents.map((ag) => (
                      <Link
                        key={ag}
                        to="/agentic-ai"
                        className="sci-chip rounded border border-white/[0.06] bg-[#07090E] px-2.5 py-1 text-[11px] text-slate-300"
                      >
                        {ag} →
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Directory of All 19 Target User Categories */}
      <section className="pt-12">
        <div className="mb-6">
          <h2 className="font-display text-2xl font-bold text-white">
            Nineteen Supported Professional &amp; Institutional Roles
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Click any role below to switch directly to its corresponding ThinkNet Workspace.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {targetUserCategories.map((cat) => {
            const ws = workspacePersonas.find((w) => w.id === cat.workspaceId);
            const isSelected = cat.workspaceId === activeWorkspace.id;
            return (
              <button
                key={cat.number}
                type="button"
                onClick={() => {
                  setSelectedWorkspaceId(cat.workspaceId);
                  window.scrollTo({ top: 380, behavior: 'smooth' });
                }}
                className={`sci-panel rounded-lg border p-4 text-left ${
                  isSelected
                    ? 'border-[#38BDF8]/70 bg-[#101A2E]'
                    : 'border-white/[0.08] bg-[#0B0E17]'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                  <span className="text-[#38BDF8]">{cat.number}</span>
                  <span>{ws?.name.replace(' Workspace', '')}</span>
                </div>
                <p className="mt-2 font-display text-sm font-semibold text-white">
                  {cat.name}
                </p>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
