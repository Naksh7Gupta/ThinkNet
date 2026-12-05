import { SearchRecord } from '../types/thinknet';
import { environmentFamilies, allSeries, allEpisodes } from './environments';
import { researchDivisions } from './infrastructure/divisions';
import { specializedAgents } from './agents/researchAgents';
import { liioCapabilities } from './research/liio';
import { researchQuestions } from './research/register';
import {
  aiDomains,
  aiSubfields,
  commonFoundationComponents,
  strategicProductDivisions,
} from './taxonomy/domainsAndSubfields';
import { workspacePersonas } from './workspaces/personas';
import { companySolutionSystems, nicheIndustrySolutions } from './enterprise/companySolutions';
import { safetySubfields } from './safety/safetySeries';
import {
  allResearchChallenges,
  allResearchSeriesEpisodes,
  researchSeriesCatalog,
} from './researchSeries';

export function buildSearchIndex(): SearchRecord[] {
  const records: SearchRecord[] = [];

  // 0. Research Series (MYTHOR, COMPANIONVERSE, ZERO2SYSTEM, SCALEFORGE, SILICONFORGE)
  for (const rs of researchSeriesCatalog) {
    records.push({
      id: `search-${rs.id}`,
      type: 'Research Series',
      title: `${rs.name} — ${rs.subtitle}`,
      subtitle: `${rs.subfieldPath} · ${rs.tagline}`,
      hierarchy: [rs.domainName, rs.subfield, rs.name],
      route: `/series/${rs.slug}`,
      domain: rs.domainName,
      keywords: [
        rs.name,
        rs.subtitle,
        rs.tagline,
        rs.domainName,
        rs.subfield,
        ...rs.researchAreas,
      ],
    });
  }

  for (const ep of allResearchSeriesEpisodes) {
    const parent = researchSeriesCatalog.find((s) => s.id === ep.seriesId);
    records.push({
      id: `search-${ep.id}`,
      type: 'Series Episode',
      title: `${ep.code}: ${ep.title}`,
      subtitle: ep.description,
      hierarchy: [parent?.name ?? ep.seriesSlug, ep.groupName, ep.title],
      route: `/series/${ep.seriesSlug}/${ep.slug}`,
      domain: parent?.domainName ?? 'Research Series',
      keywords: [
        ep.title,
        ep.code,
        ep.groupName,
        ep.description,
        ...ep.technicalTopics,
        ...ep.taskCategories,
      ],
    });
  }

  for (const ch of allResearchChallenges) {
    const parent = researchSeriesCatalog.find((s) => s.id === ch.seriesId);
    records.push({
      id: `search-${ch.id}`,
      type: 'Challenge',
      title: ch.name,
      subtitle: `${parent?.name ?? ch.seriesSlug} · ${ch.subtitle}`,
      hierarchy: ['Research Series', parent?.name ?? ch.seriesSlug, ch.name],
      route: `/series/${ch.seriesSlug}#challenges`,
      domain: parent?.domainName ?? 'Evaluation',
      keywords: [
        ch.name,
        ch.subtitle,
        ch.description,
        ...ch.evaluationDimensions,
      ],
    });
  }

  // 1. Environment Families (including MMTE & MIE)
  for (const fam of environmentFamilies) {
    records.push({
      id: `search-${fam.id}`,
      type: 'Family',
      title: fam.name,
      subtitle: fam.tagline,
      hierarchy: ['Environments', `Family ${fam.number}`, fam.name],
      route: `/environments/${fam.slug}`,
      domain: fam.name,
      keywords: [fam.name, fam.objective, fam.description, `Family ${fam.number}`],
    });
  }

  // 2. Environment Series
  for (const series of allSeries) {
    const fam = environmentFamilies.find((f) => f.id === series.familyId);
    records.push({
      id: `search-${series.id}`,
      type: 'Series',
      title: series.name,
      subtitle: series.description,
      hierarchy: [fam ? fam.shortName : 'Environments', series.code, series.name],
      route: `/environments/${series.familySlug}#${series.slug}`,
      domain: fam?.shortName ?? 'Environments',
      keywords: [series.name, series.description, series.objective ?? '', ...(series.learningObjectives ?? [])],
    });
  }

  // 3. All Episodes (Families 01-04 + MMTE + MIE)
  for (const ep of allEpisodes) {
    const fam = environmentFamilies.find((f) => f.id === ep.familyId);
    records.push({
      id: `search-${ep.id}`,
      type: 'Episode',
      title: ep.name,
      subtitle: ep.objective,
      hierarchy: [
        fam ? fam.shortName : 'Environments',
        ep.parentSeriesName ? `${ep.seriesName} · ${ep.parentSeriesName}` : ep.seriesName,
        ep.name,
      ],
      route: `/episodes/${ep.slug}`,
      domain: fam?.shortName ?? ep.seriesName,
      keywords: [
        ep.name,
        ep.description,
        ep.objective,
        ...ep.learningObjectives,
        ...ep.technicalCapabilities,
        ep.finalChallenge ?? '',
      ],
    });
  }

  // 4. 10 Top-Level AI Domains
  for (const dom of aiDomains) {
    records.push({
      id: `search-${dom.id}`,
      type: 'Domain',
      title: `${dom.number}. ${dom.name}`,
      subtitle: dom.summary,
      hierarchy: ['AI Taxonomy', 'Top-Level Domain', dom.name],
      route: `/domains#${dom.slug}`,
      domain: dom.name,
      keywords: [dom.name, dom.summary, ...dom.capabilities],
    });
  }

  // 5. 10 Specialized Subfields
  for (const sub of aiSubfields) {
    records.push({
      id: `search-${sub.id}`,
      type: 'Subfield',
      title: sub.name,
      subtitle: sub.description,
      hierarchy: ['AI Taxonomy', 'Specialized Subfield', sub.name],
      route: `/domains#subfields`,
      domain: 'Cross-Cutting Subfields',
      keywords: [sub.name, sub.description],
    });
  }

  // 6. 9 Professional Workspaces
  for (const ws of workspacePersonas) {
    records.push({
      id: `search-${ws.id}`,
      type: 'Workspace',
      title: ws.name,
      subtitle: ws.purpose,
      hierarchy: ['Workspaces', ws.targetUsers.join(', '), ws.name],
      route: `/workspaces#${ws.id}`,
      domain: 'Workspaces',
      keywords: [ws.name, ws.purpose, ...ws.targetUsers, ...ws.primaryWorkflows],
    });
  }

  // 7. Company-Specific AI Solutions & 14 Niche Verticals
  for (const sys of companySolutionSystems) {
    records.push({
      id: `search-${sys.id}`,
      type: 'Enterprise Solution',
      title: `${sys.code} ${sys.name}`,
      subtitle: `Output: ${sys.outputArtifact} — ${sys.summary}`,
      hierarchy: ['Company AI Solutions', sys.code, sys.name],
      route: `/solutions#${sys.id}`,
      domain: 'Enterprise & Applied AI',
      keywords: [sys.name, sys.summary, sys.outputArtifact, ...sys.inputsAnalyzed],
    });
  }

  for (const niche of nicheIndustrySolutions) {
    records.push({
      id: `search-${niche.id}`,
      type: 'Enterprise Solution',
      title: niche.name,
      subtitle: niche.subSectorExample,
      hierarchy: ['Niche Industry Solutions', niche.name],
      route: `/solutions#niche-builder`,
      domain: 'Niche Industry AI',
      keywords: [niche.name, niche.industrySpecialization, niche.companySpecializationExample],
    });
  }

  // 8. AI Safety, Alignment, Security & Trust Series (15 Subfields)
  for (const saf of safetySubfields) {
    records.push({
      id: `search-${saf.id}`,
      type: 'Safety',
      title: `${saf.number}. ${saf.name}`,
      subtitle: saf.description,
      hierarchy: ['Safety & Trust Series', `Subfield ${saf.number}`, saf.name],
      route: `/safety#${saf.id}`,
      domain: 'AI Safety & Trust',
      keywords: [saf.name, saf.description, ...saf.focusAreas, ...saf.connectedSystems],
    });
  }

  // 9. 12 Strategic Product Divisions (A-L) & 20 Common Foundation Modules
  for (const sdiv of strategicProductDivisions) {
    records.push({
      id: `search-${sdiv.id}`,
      type: 'Strategic Division',
      title: `Division ${sdiv.code} — ${sdiv.name}`,
      subtitle: sdiv.scope,
      hierarchy: ['Strategic Architecture', `Division ${sdiv.code}`, sdiv.name],
      route: sdiv.primaryRoute,
      domain: 'Strategic Divisions',
      keywords: [sdiv.name, sdiv.scope, ...sdiv.connectedSystems],
    });
  }

  for (const cf of commonFoundationComponents) {
    records.push({
      id: `search-${cf.id}`,
      type: 'Infrastructure',
      title: cf.name,
      subtitle: `Common Foundation Module ${cf.number} · ${cf.category}`,
      hierarchy: ['Common Foundation', cf.category, cf.name],
      route: cf.route,
      domain: cf.category,
      keywords: [cf.name, cf.category],
    });
  }

  // 10. Infrastructure Divisions & Individual Features
  for (const div of researchDivisions) {
    records.push({
      id: `search-${div.id}`,
      type: 'Infrastructure',
      title: div.name,
      subtitle: div.summary,
      hierarchy: ['Infrastructure', `Division ${div.number}`, div.name],
      route: `/infrastructure/${div.slug}`,
      domain: 'Research Infrastructure',
      keywords: [div.name, div.description, ...div.features],
    });

    div.features.forEach((feat, idx) => {
      records.push({
        id: `search-${div.id}-feat-${idx}`,
        type: 'Feature',
        title: feat,
        subtitle: `Technical capability in ${div.name}`,
        hierarchy: ['Infrastructure', div.name, feat],
        route: `/infrastructure/${div.slug}`,
        domain: div.name,
        keywords: [feat, div.name, div.summary],
      });
    });
  }

  // 11. 15 Specialized Agents
  for (const agent of specializedAgents) {
    records.push({
      id: `search-${agent.id}`,
      type: 'Agent',
      title: agent.name,
      subtitle: agent.summary,
      hierarchy: ['Agentic AI', `Agent ${agent.code}`, agent.name],
      route: `/agentic-ai#${agent.slug}`,
      domain: agent.primaryDomain,
      keywords: [agent.name, agent.primaryDomain, ...agent.responsibilities],
    });
  }

  // 12. LIIO Capabilities
  for (const cap of liioCapabilities) {
    records.push({
      id: `search-${cap.id}`,
      type: 'LIIO',
      title: cap.name,
      subtitle: cap.description,
      hierarchy: ['LIIO', cap.category, cap.name],
      route: `/liio#${cap.id}`,
      domain: 'Interpretability & LIIO',
      keywords: [cap.name, cap.description, cap.researchFocus, ...cap.connectedSystems],
    });
  }

  // 13. Research Questions
  for (const rq of researchQuestions) {
    records.push({
      id: `search-${rq.id}`,
      type: 'Research Question',
      title: rq.question,
      subtitle: `${rq.category} · Status: ${rq.status}`,
      hierarchy: ['Research Register', `Question ${rq.number}`, rq.category],
      route: `/research/register#${rq.id}`,
      domain: rq.category,
      keywords: [rq.question, rq.category, rq.objective, rq.futureExperimentField],
    });
  }

  // 14. ThinkNet Data Generator
  records.push({
    id: 'search-data-generator',
    type: 'Infrastructure',
    title: 'ThinkNet Synthetic Data Generator',
    subtitle: 'Generate curriculum-aligned SFT, RLVR, DPO, and Reasoning Distillation samples per episode',
    hierarchy: ['Data Engineering', 'Training Data Exporter', 'ThinkNet Data Generator'],
    route: '/data-generator',
    domain: 'Data Engineering',
    keywords: ['Data Generator', 'Synthetic Data', 'JSONL', 'SFT', 'RLVR', 'DPO', 'Distillation'],
  });

  return records;
}

export const searchIndex: SearchRecord[] = buildSearchIndex();
