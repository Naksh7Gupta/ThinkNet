import { getSeriesById } from '../environments';
import { ResearchEpisode, ResearchSeriesSlug } from '../../types/thinknet';

export interface BoundEnvironmentRef {
  envSeriesId: string;
  name: string;
  familySlug: string;
  familyName: string;
  sandboxRole: string;
  route: string;
}

const ENV_FAMILY_LABELS: Record<string, string> = {
  'intelligence-research': 'Family 01: Intelligence & Research',
  'real-world-engineering': 'Family 02: Real-World Engineering & Not Just Text',
  'low-level-engineering': 'Family 03: Low-Level Model Engineering',
  'agentic-generative': 'Family 04: Agentic & Generative AI',
  'multimodal-training': 'Family 05: MMTE Multimodal',
  'multilingual-intelligence': 'Family 06: MIE Multilingual',
};

function makeRef(envSeriesId: string, sandboxRole: string): BoundEnvironmentRef | null {
  const s = getSeriesById(envSeriesId);
  if (!s) return null;
  return {
    envSeriesId: s.id,
    name: s.name,
    familySlug: s.familySlug,
    familyName: ENV_FAMILY_LABELS[s.familySlug] ?? s.familySlug,
    sandboxRole,
    route: `/environments/${s.familySlug}#${s.slug}`,
  };
}

function buildRefs(specs: Array<[string, string]>): BoundEnvironmentRef[] {
  const out: BoundEnvironmentRef[] = [];
  const seen = new Set<string>();
  for (const [id, role] of specs) {
    if (seen.has(id)) continue;
    const ref = makeRef(id, role);
    if (ref) {
      seen.add(id);
      out.push(ref);
    }
  }
  return out;
}

export function getEnvironmentsForResearchEpisode(episode: ResearchEpisode): BoundEnvironmentRef[] {
  const { seriesSlug, groupId, id } = episode;

  if (seriesSlug === 'mythor') {
    if (groupId === 'mythor-grp-core') {
      return buildRefs([
        ['env-deep-research', 'Multi-source scientific synthesis & claim verification sandbox'],
        ['env-mathematics', 'Formal symbolic proof & deduction verifier'],
        ['env-science', 'Experimental hypothesis & scientific reasoning workbench'],
        ['env-long-context', '100K+ token evidence retrieval & consistency harness'],
      ]);
    }
    if (groupId === 'mythor-grp-eng') {
      return buildRefs([
        ['series-real-world-engineering', 'Full-stack software repository & deterministic CI test suite'],
        ['series-inside-the-machine', 'Hardware-aware profiling, CUDA/Triton & systems optimization lab'],
      ]);
    }
    if (groupId === 'mythor-grp-science') {
      if (id === 'rs-mythor-11') {
        return buildRefs([
          ['env-mathematics', 'Lean-style formal proof synthesis & competition math verifier'],
          ['env-science', 'Applied physics and mathematical modeling environment'],
        ]);
      }
      return buildRefs([
        ['env-science', 'Bioinformatics, molecular & scientific simulation workbench'],
        ['series-real-world-engineering', 'Defensive code audit, vulnerability & sandboxing verifier'],
      ]);
    }
    if (groupId === 'mythor-grp-agentic') {
      return buildRefs([
        ['series-agentic-ai', 'Tool execution, browser/OS action & planning sandbox'],
        ['series-advanced-agentic-research', 'Long-horizon multi-agent autonomous research loop'],
        ['env-deep-research', 'Citation-grounded autonomous literature & evidence synthesizer'],
      ]);
    }
    if (groupId === 'mythor-grp-multimodal') {
      return buildRefs([
        ['ser-mmte-core', 'Unified vision, audio, video & spatial reasoning training ground'],
        ['series-not-just-text', 'Embodied robotics kinematics, CAD & physical simulation sandbox'],
      ]);
    }
    return buildRefs([
      ['series-advanced-agentic-research', 'Bounded self-refinement & verifier-gated iteration loop'],
      ['series-inside-the-machine', 'Pareto FLOP/latency & inference efficiency profiler'],
    ]);
  }

  if (seriesSlug === 'companionverse') {
    if (groupId === 'cv-grp-understanding') {
      return buildRefs([
        ['env-natural-language', 'Contextual nuance, intent resolution & dialogue memory lab'],
        ['ser-mie-core', 'Cross-lingual & script-switching user assistance environment'],
        ['env-writing', 'Structured drafting, technical prose & tone adaptation workspace'],
      ]);
    }
    if (groupId === 'cv-grp-creation') {
      return buildRefs([
        ['series-generative-ai', 'Interactive multimodal drafting & workflow co-creation lab'],
        ['env-writing', 'Structured communication, synthesis & document authoring workbench'],
        ['ser-mmte-core', 'Vision/audio/document-grounded collaborative workspace'],
      ]);
    }
    if (groupId === 'cv-grp-agency') {
      return buildRefs([
        ['series-agentic-ai', 'Workspace tool calling, calendar/code/API execution sandbox'],
        ['series-real-world-engineering', 'Multi-file editing, debugging & structured task completion'],
      ]);
    }
    return buildRefs([
      ['series-advanced-agentic-research', 'Long-horizon user delegation & confirmation-gated execution'],
      ['env-long-context', 'Persistent cross-session memory & preference grounding'],
    ]);
  }

  if (seriesSlug === 'zero2system') {
    if (groupId === 'z2s-grp-data') {
      return buildRefs([
        ['series-real-world-engineering', 'Zero-dependency parser, database & storage engine harness'],
        ['series-inside-the-machine', 'Memory-layout, disk/cache & low-level I/O execution lab'],
      ]);
    }
    if (groupId === 'z2s-grp-lang') {
      return buildRefs([
        ['series-real-world-engineering', 'From-scratch lexer, compiler IR, VM & OS kernel verifier'],
        ['series-inside-the-machine', 'Bare-metal bytecode execution & syscall profiling sandbox'],
      ]);
    }
    if (groupId === 'z2s-grp-ai') {
      return buildRefs([
        ['series-inside-the-machine', 'From-scratch tensor engine, autograd & attention implementation lab'],
        ['env-mathematics', 'Numerical gradient checking & linear algebra verification'],
      ]);
    }
    return buildRefs([
      ['series-real-world-engineering', 'Distributed runtime, networking & inference serving sandbox'],
      ['series-agentic-ai', 'Autonomous tool, test-runner & end-to-end systems verification'],
    ]);
  }

  if (seriesSlug === 'scaleforge') {
    if (groupId === 'sc-grp-resilience') {
      return buildRefs([
        ['series-advanced-agentic-research', 'Chaos fault-injection & automated SRE incident recovery arena'],
        ['series-real-world-engineering', 'Multi-region failover, replication & DR validation simulator'],
      ]);
    }
    return buildRefs([
      ['series-real-world-engineering', 'Multi-region distributed service, replication & failover simulator'],
      ['series-inside-the-machine', 'Throughput, tail-latency & storage/memory bottleneck profiler'],
      ['series-advanced-agentic-research', 'Chaos fault-injection & automated SRE incident recovery arena'],
    ]);
  }

  // siliconforge
  if (groupId === 'sf-grp-cad-mechanics') {
    return buildRefs([
      ['series-not-just-text', '3D CAD assembly, kinematic geometry & mechanical simulation sandbox'],
      ['ser-mmte-core', 'Spatial geometry, schematic & multi-view visual inspection environment'],
    ]);
  }
  return buildRefs([
    ['series-inside-the-machine', 'Digital logic, RTL verification, PPA & hardware timing lab'],
    ['series-not-just-text', '3D CAD assembly, PCB layout & physical engineering sandbox'],
    ['ser-mmte-core', 'Spatial geometry, schematic & multi-view visual inspection environment'],
  ]);
}

export function getEnvironmentsForResearchSeries(seriesSlug: ResearchSeriesSlug): BoundEnvironmentRef[] {
  if (seriesSlug === 'mythor') {
    return buildRefs([
      ['env-deep-research', 'Deep multi-source evidence & autonomous research'],
      ['env-mathematics', 'Formal proofs & competition reasoning'],
      ['env-science', 'Scientific simulation & molecular/physical inquiry'],
      ['series-real-world-engineering', 'Production software architecture & verification'],
      ['series-inside-the-machine', 'Low-level GPU kernels & hardware efficiency'],
      ['series-agentic-ai', 'Digital tool use & autonomous execution'],
      ['ser-mmte-core', 'Multimodal vision, audio & spatial grounding'],
    ]);
  }
  if (seriesSlug === 'companionverse') {
    return buildRefs([
      ['env-natural-language', 'Intent resolution & natural communication'],
      ['env-writing', 'Structured writing & knowledge work'],
      ['series-agentic-ai', 'Workflow tools & confirmation-gated execution'],
      ['series-generative-ai', 'Collaborative multimodal artifact creation'],
      ['ser-mie-core', 'Cross-lingual & cultural assistant adaptation'],
      ['env-long-context', 'Multi-session memory & constraint retention'],
    ]);
  }
  if (seriesSlug === 'zero2system') {
    return buildRefs([
      ['series-inside-the-machine', 'Custom tensor runtimes, kernels & bare-metal systems'],
      ['series-real-world-engineering', 'Compilers, OS kernels, databases & clean test suites'],
      ['env-mathematics', 'Autograd, numerical stability & optimization verification'],
      ['series-agentic-ai', 'Automated benchmarking & differential verification'],
    ]);
  }
  if (seriesSlug === 'scaleforge') {
    return buildRefs([
      ['series-real-world-engineering', 'Distributed cloud architectures & consensus clusters'],
      ['series-inside-the-machine', 'Latency, throughput & storage engine performance'],
      ['series-advanced-agentic-research', 'Fault-injection & autonomous reliability orchestration'],
    ]);
  }
  return buildRefs([
    ['series-not-just-text', '3D CAD assemblies, PCB & mechanical engineering'],
    ['series-inside-the-machine', 'RTL design, timing closure, EDA & PPA optimization'],
    ['ser-mmte-core', 'Spatial geometry, schematic & multi-view inspection'],
  ]);
}
