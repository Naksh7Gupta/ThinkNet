import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ResearchImage } from '../../components/shared/ResearchImage';
import { visualAssets } from '../../data/visualAssets';
import { environmentFamilies, getFamilyStats } from '../../data/environments';
import { researchDivisions } from '../../data/infrastructure/divisions';
import { strategicProductDivisions } from '../../data/taxonomy/domainsAndSubfields';
import { workspacePersonas } from '../../data/workspaces/personas';

const ecosystemPurposes = [
  { label: 'Research artificial intelligence', to: '/research' },
  { label: 'Develop AI models and architectures', to: '/infrastructure/model-architecture-research' },
  { label: 'Train and fine-tune models', to: '/research/training' },
  { label: 'Understand internal model behaviour', to: '/liio' },
  { label: 'Build multimodal intelligence', to: '/environments/multimodal-training' },
  { label: 'Develop autonomous AI agents', to: '/agentic-ai' },
  { label: 'Create generative AI systems', to: '/environments/agentic-generative' },
  { label: 'Optimize computational infrastructure', to: '/infrastructure/compute-kernel-engineering' },
  { label: 'Build customized AI solutions', to: '/solutions' },
  { label: 'Solve real-world problems', to: '/domains#applied-ai' },
  { label: 'Evaluate AI systems', to: '/research/evaluation' },
  { label: 'Improve AI safety and reliability', to: '/safety' },
  { label: 'Deploy and operate intelligent systems', to: '/infrastructure/inference-engineering' },
];

const underlyingTechnologies = [
  { label: 'Model architectures', to: '/infrastructure/model-architecture-research' },
  { label: 'Training methods', to: '/research/training' },
  { label: 'Data quality', to: '/data-generator' },
  { label: 'Distillation', to: '/infrastructure/post-training-distillation' },
  { label: 'Inference', to: '/infrastructure/inference-engineering' },
  { label: 'GPU kernels', to: '/environments/low-level-engineering' },
  { label: 'Memory efficiency', to: '/episodes/memory-architecture-mastery' },
  { label: 'Distributed computing', to: '/episodes/distributed-model-engineering' },
];

export function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <header className="border-b border-white/[0.08] pb-12 grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-center">
          <p className="font-mono text-xs uppercase tracking-wider text-[#38BDF8]">
            About ThinkNet
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl text-balance">
            Researching Intelligence. Engineering the Future.
          </h1>
          <p className="mt-5 text-base text-slate-300 leading-relaxed">
            ThinkNet is a Universal AI Research, Engineering, Innovation &amp; Application
            Ecosystem built so researchers, engineers, creators, scientists, educators, students,
            and organizations can explore freely on one shared foundation.
          </p>
        </div>
        <div className="lg:col-span-5 overflow-hidden rounded-lg border border-white/[0.08] sci-panel">
          <ResearchImage
            src={visualAssets.heroLab.src}
            alt={visualAssets.heroLab.alt}
            caption={visualAssets.heroLab.caption}
            aspectClass="aspect-video lg:h-full"
            interactive
          />
        </div>
      </header>

      {/* Why ThinkNet Exists & Core Philosophy */}
      <section className="py-12 border-b border-white/[0.08] grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6 space-y-4">
          <h2 className="font-display text-2xl font-bold text-white">
            Why ThinkNet Exists
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Traditional AI training frequently relies on static datasets. True operational
            intelligence requires interactive environments where models act, inspect repositories,
            manipulate 3D/spatial representations, reason across multimodal and multilingual
            streams, optimize GPU kernels, verify safety constraints, and solve real-world
            organizational problems.
          </p>
        </div>

        <div className="sci-panel lg:col-span-6 rounded-lg border border-white/[0.08] bg-[#0B0E17] p-6 space-y-3">
          <p className="font-mono text-xs uppercase tracking-wider text-[#38BDF8]">
            Core Philosophy
          </p>
          <p className="font-display text-xl font-semibold text-white leading-snug">
            &ldquo;Don&apos;t just train models on information. Give them environments in which they
            can develop capabilities.&rdquo;
          </p>
          <p className="text-sm text-slate-400 leading-relaxed">
            Bridging data engineering, interactive episodes, verifiable rewards, LIIO mechanistic
            interpretability, unified safety assurance, and tailored organizational AI delivery.
          </p>
        </div>
      </section>

      {/* 12 Strategic Product Divisions (A-L) */}
      <section className="py-12 border-b border-white/[0.08]">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-white">
              Twelve Strategic Product Divisions (A–L)
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Organizational capabilities built atop ThinkNet&apos;s shared 20-component infrastructure.
            </p>
          </div>
          <Link to="/domains#divisions" className="text-xs text-[#38BDF8] hover:text-white transition-colors">
            Inspect Common Foundation →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {strategicProductDivisions.map((d) => (
            <Link
              key={d.id}
              to={d.primaryRoute}
              className="sci-panel group rounded-lg border border-white/[0.08] bg-[#0B0E17] p-4"
            >
              <span className="font-mono text-xs text-[#38BDF8]">Division {d.code}</span>
              <h3 className="mt-1 font-display text-sm font-semibold text-white group-hover:text-[#38BDF8] transition-colors">
                {d.name}
              </h3>
              <p className="mt-1 text-xs text-slate-400 leading-relaxed">{d.scope}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Infrastructure Divisions & Environment Families */}
      <section className="py-12 border-b border-white/[0.08] grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-white">
              Eight Core Technical Divisions
            </h2>
            <Link to="/infrastructure" className="text-xs text-[#38BDF8] hover:text-white transition-colors">
              View Topology →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {researchDivisions.map((div) => (
              <Link
                key={div.id}
                to={`/infrastructure/${div.slug}`}
                className="sci-chip rounded border border-white/[0.08] bg-[#0B0E17] px-3.5 py-2.5 text-sm text-slate-200"
              >
                <span className="font-mono text-xs text-[#38BDF8] mr-2">{div.number}</span>
                {div.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-white">
              Six Environment Families
            </h2>
            <Link to="/environments" className="text-xs text-[#38BDF8] hover:text-white transition-colors">
              Explore All →
            </Link>
          </div>
          <div className="space-y-2">
            {environmentFamilies.map((fam) => {
              const stats = getFamilyStats(fam.slug);
              return (
                <Link
                  key={fam.id}
                  to={`/environments/${fam.slug}`}
                  className="sci-chip flex items-center justify-between rounded border border-white/[0.08] bg-[#0B0E17] px-4 py-3 text-sm text-slate-200"
                >
                  <span>
                    <span className="font-mono text-xs text-[#38BDF8] mr-2">
                      {fam.number}
                    </span>
                    {fam.name}
                  </span>
                  <span className="font-mono text-xs text-slate-400 tabular-nums">
                    {stats.episodeCount} episodes
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Ecosystem Purpose & Technologies */}
      <section className="py-12 border-b border-white/[0.08] grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-lg border border-white/[0.08] bg-[#0B0E17] p-6 space-y-4">
          <h2 className="font-display text-xl font-bold text-white">
            Thirteen Core Ecosystem Purposes (Click to Explore)
          </h2>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {ecosystemPurposes.map((cap) => (
              <Link
                key={cap.label}
                to={cap.to}
                className="sci-chip rounded border border-white/[0.06] bg-[#07090E] px-3 py-2 text-xs text-slate-200"
              >
                {cap.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-lg border border-white/[0.08] bg-[#0B0E17] p-6 space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <h2 className="font-display text-xl font-bold text-white">
              Underlying Technology Stack
            </h2>
            <div className="grid grid-cols-2 gap-2">
              {underlyingTechnologies.map((tech) => (
                <Link
                  key={tech.label}
                  to={tech.to}
                  className="sci-chip rounded border border-white/[0.06] bg-[#07090E] px-3 py-2 text-xs text-slate-200"
                >
                  {tech.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs">
            <span className="text-slate-400">Supporting {workspacePersonas.length} Unified Workspaces</span>
            <Link to="/workspaces" className="text-[#38BDF8] hover:underline">
              Open Workspaces →
            </Link>
          </div>
        </div>
      </section>

      {/* Concluding Statement */}
      <section className="pt-14 pb-6 text-center space-y-5">
        <p className="mx-auto max-w-3xl font-display text-2xl font-semibold text-white sm:text-3xl text-balance">
          &ldquo;Intelligence should be developed through knowledge, computation, interaction,
          experimentation and experience.&rdquo;
        </p>
        <div className="pt-4 space-y-1">
          <p className="font-display text-sm font-bold tracking-[0.2em] text-[#38BDF8]">
            THINKNET
          </p>
          <p className="text-sm text-slate-300">
            Researching Intelligence. Engineering the Future.
          </p>
        </div>
        <div className="pt-4 flex flex-wrap justify-center gap-3">
          <Link
            to="/environments"
            className="sci-btn inline-flex items-center gap-2 rounded-md bg-[#3B82F6] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#2563EB]"
          >
            <span>Explore Environments</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/solutions"
            className="sci-btn inline-flex items-center gap-2 rounded-md border border-white/[0.12] bg-[#0B0E17] px-5 py-2.5 text-sm font-medium text-slate-200 hover:border-[#38BDF8]/60"
          >
            <span>Enterprise Solutions</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
