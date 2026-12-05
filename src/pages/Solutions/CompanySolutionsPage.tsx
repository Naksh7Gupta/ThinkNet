import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ResearchImage } from '../../components/shared/ResearchImage';
import { visualAssets } from '../../data/visualAssets';
import {
  companySolutionSystems,
  nicheIndustrySolutions,
} from '../../data/enterprise/companySolutions';

type DeploymentConstraint = 'cloud-api' | 'open-weight-vpc' | 'air-gapped-onprem';
type AdaptationStrategy = 'rag-only' | 'lora-peft' | 'hybrid-agents-distill';

export function CompanySolutionsPage() {
  const [selectedSystemId, setSelectedSystemId] = useState<string>(companySolutionSystems[0].id);
  const [selectedIndustryId, setSelectedIndustryId] = useState<string>(
    nicheIndustrySolutions[8].id
  );
  const [deploymentMode, setDeploymentMode] = useState<DeploymentConstraint>('open-weight-vpc');
  const [adaptationMode, setAdaptationMode] = useState<AdaptationStrategy>('hybrid-agents-distill');

  const selectedIndustry =
    nicheIndustrySolutions.find((n) => n.id === selectedIndustryId) ?? nicheIndustrySolutions[0];

  const fitRecommendation =
    deploymentMode === 'air-gapped-onprem'
      ? 'Distilled Open-Weight Student + Local Quantized PagedAttention Serving + Strict Tenant Vault'
      : adaptationMode === 'rag-only'
        ? 'Hybrid Model Routing + Policy-Filtered Enterprise RAG + Hallucination Acceptance Suite'
        : adaptationMode === 'lora-peft'
          ? 'Domain-Adapted LoRA Weights + Company Knowledge Index + Enterprise Acceptance Lab'
          : 'Open-Weight Base + Domain LoRA + Scoped Tool Agents + Continuous Drift Monitoring';

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="border-b border-white/[0.08] pb-10 grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-center">
          <p className="font-mono text-xs uppercase tracking-wider text-[#38BDF8]">
            Part 5 · Company-Specific &amp; Niche Industry AI Solutions
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl text-balance">
            Tailored AI Architectures for Individual Organizations
          </h1>
          <p className="mt-3 text-base font-medium text-[#38BDF8]">
            Different organizations have different requirements. They should not all receive the same
            generic AI solution.
          </p>
          <p className="mt-3 text-sm text-slate-300 leading-relaxed">
            Configure your own deployment boundary, inspect all six interconnected enterprise
            systems, and explore fourteen specialized industry × company solution blueprints.
          </p>
        </div>
        <div className="lg:col-span-5 overflow-hidden rounded-lg border border-white/[0.08] sci-panel">
          <ResearchImage
            src={visualAssets.enterpriseMesh.src}
            alt={visualAssets.enterpriseMesh.alt}
            caption="Company-Specific AI Solutions · Tenant-Isolated Architecture & Acceptance Lab"
            aspectClass="aspect-video lg:h-full"
            interactive
          />
        </div>
      </header>

      {/* Section 1: The 6 Interconnected Company AI Solution Systems */}
      <section className="py-12 border-b border-white/[0.08]">
        <div className="mb-8">
          <h2 className="font-display text-2xl font-bold text-white">
            Six Interconnected Enterprise Solution Systems
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Click any system card to focus it or explore how its output artifact feeds downstream engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {companySolutionSystems.map((sys) => {
            const focused = selectedSystemId === sys.id;
            return (
              <article
                key={sys.id}
                id={sys.id}
                onClick={() => setSelectedSystemId(sys.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedSystemId(sys.id);
                  }
                }}
                className={`sci-panel cursor-pointer scroll-mt-24 flex flex-col justify-between rounded-lg border bg-[#0B0E17] p-6 space-y-4 ${
                  focused ? 'border-[#38BDF8]/70' : 'border-white/[0.08]'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="font-mono text-[#38BDF8]">System {sys.code}</span>
                    <span className="font-mono text-slate-400">Output: {sys.outputArtifact}</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-white">{sys.name}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{sys.summary}</p>
                  <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 pt-2">
                    {sys.inputsAnalyzed.map((inp) => (
                      <div
                        key={inp}
                        className="sci-chip rounded border border-white/[0.05] bg-[#07090E] px-3 py-1.5 text-xs text-slate-300"
                      >
                        {inp}
                      </div>
                    ))}
                  </div>
                </div>

                {sys.governanceNote && (
                  <div className="border-t border-white/[0.06] pt-3 flex items-center justify-between text-xs text-[#38BDF8]">
                    <span>{sys.governanceNote}</span>
                    <a
                      href="#niche-builder"
                      onClick={(e) => e.stopPropagation()}
                      className="font-mono text-slate-400 hover:text-white whitespace-nowrap ml-3"
                    >
                      Configure ↓
                    </a>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* Section 2: Interactive Two-Level Specialization & Model Fit Preview */}
      <section id="niche-builder" className="scroll-mt-20 py-12 border-b border-white/[0.08]">
        <div className="mb-6">
          <h2 className="font-display text-2xl font-bold text-white">
            Niche &amp; Industry-Specific AI Solution Builder (5.6)
          </h2>
          <p className="mt-1 text-sm text-slate-400 max-w-3xl">
            Combines <strong className="text-white">Industry Specialization</strong> (sector
            terminology, regulations, workflows) with <strong className="text-white">Company Specialization</strong>{' '}
            (private data, software connectors, and policies)—e.g., Healthcare AI → Hospital AI →
            Hospital-Specific AI Solution.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
          {/* 14 Industry Verticals Selector */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {nicheIndustrySolutions.map((niche) => {
              const active = niche.id === selectedIndustry.id;
              return (
                <button
                  key={niche.id}
                  type="button"
                  onClick={() => setSelectedIndustryId(niche.id)}
                  className={`sci-chip rounded-md border px-3.5 py-2.5 text-left text-xs font-medium ${
                    active
                      ? 'border-[#38BDF8] bg-[#101A2E] text-white shadow-[0_0_20px_-8px_rgba(56,189,248,0.45)]'
                      : 'border-white/[0.08] bg-[#0B0E17] text-slate-300'
                  }`}
                >
                  {niche.name}
                </button>
              );
            })}
          </div>

          {/* Interactive Two-Level Blueprint Stage */}
          <div className="lg:col-span-7 rounded-lg border border-white/[0.08] bg-[#0B0E17] p-6 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/[0.06] pb-4">
              <div className="space-y-1">
                <span className="font-mono text-xs text-[#38BDF8]">
                  Two-Level Specialization Chain
                </span>
                <h3 className="font-display text-2xl font-bold text-white">
                  {selectedIndustry.name}
                </h3>
              </div>
              <Link
                to="/data-generator"
                className="sci-btn inline-flex items-center gap-1.5 rounded border border-[#38BDF8]/40 bg-[#3B82F6]/15 px-3 py-1.5 text-xs font-medium text-white hover:bg-[#3B82F6]/30"
              >
                <span>Generate Eval Data</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 text-xs">
              <div className="sci-panel rounded border border-white/[0.08] bg-[#07090E] p-3.5 space-y-1">
                <span className="font-mono text-[11px] text-[#38BDF8]">01. Domain Root</span>
                <p className="font-semibold text-white">{selectedIndustry.name}</p>
                <p className="text-slate-400 leading-relaxed">
                  {selectedIndustry.industrySpecialization}
                </p>
              </div>
              <div className="sci-panel rounded border border-white/[0.08] bg-[#07090E] p-3.5 space-y-1">
                <span className="font-mono text-[11px] text-[#38BDF8]">02. Industry Tier</span>
                <p className="font-semibold text-white">{selectedIndustry.subSectorExample}</p>
                <p className="text-slate-400 leading-relaxed">
                  Domain regulations, terminology, and acceptance rubrics.
                </p>
              </div>
              <div className="sci-panel rounded border border-[#3B82F6]/40 bg-[#07090E] p-3.5 space-y-1">
                <span className="font-mono text-[11px] text-[#38BDF8]">03. Company Layer</span>
                <p className="font-semibold text-white">Company-Specific Solution</p>
                <p className="text-slate-300 leading-relaxed">
                  {selectedIndustry.companySpecializationExample}
                </p>
              </div>
            </div>

            {/* Interactive Model Fit Selector */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 border-t border-white/[0.06] pt-4">
              <div className="space-y-2">
                <span className="block font-mono text-[11px] uppercase text-slate-400">
                  Isolation &amp; Compute Boundary
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: 'cloud-api', label: 'Managed API' },
                    { id: 'open-weight-vpc', label: 'Open-Weight VPC' },
                    { id: 'air-gapped-onprem', label: 'Air-Gapped On-Prem' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setDeploymentMode(opt.id as DeploymentConstraint)}
                      className={`sci-chip rounded border px-2.5 py-1 text-xs ${
                        deploymentMode === opt.id
                          ? 'border-[#38BDF8] bg-[#38BDF8]/15 text-white'
                          : 'border-white/[0.08] bg-[#07090E] text-slate-400'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <span className="block font-mono text-[11px] uppercase text-slate-400">
                  Adaptation Method
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: 'rag-only', label: 'RAG + Guardrails' },
                    { id: 'lora-peft', label: 'LoRA Fine-Tuning' },
                    { id: 'hybrid-agents-distill', label: 'Hybrid + Agents' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setAdaptationMode(opt.id as AdaptationStrategy)}
                      className={`sci-chip rounded border px-2.5 py-1 text-xs ${
                        adaptationMode === opt.id
                          ? 'border-[#38BDF8] bg-[#38BDF8]/15 text-white'
                          : 'border-white/[0.08] bg-[#07090E] text-slate-400'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded border border-[#38BDF8]/30 bg-[#07090E] p-4 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-mono text-[#38BDF8]">
                  Model Fit Engine Recommendation
                </span>
                <span className="font-mono text-slate-400">
                  Constraints: {selectedIndustry.keyConstraints.join(' · ')}
                </span>
              </div>
              <p className="text-sm font-medium text-white">{fitRecommendation}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Integration Callout */}
      <section className="pt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-lg font-semibold text-white">
            Connected to Safety, Acceptance Evaluation &amp; Data Generation
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Every Company-Specific AI Solution runs through ThinkNet&apos;s Safety Series and Enterprise Acceptance Lab before release.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/safety"
            className="sci-btn inline-flex items-center gap-2 rounded-md border border-white/[0.12] bg-[#0B0E17] px-4 py-2 text-xs font-medium text-white hover:border-[#38BDF8]"
          >
            <span>Inspect Safety &amp; Trust Series</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            to="/data-generator"
            className="sci-btn inline-flex items-center gap-2 rounded-md bg-[#3B82F6] px-4 py-2 text-xs font-medium text-white hover:bg-[#2563EB]"
          >
            <span>Open Data Generator</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
