import {
  ResearchChallenge,
  ResearchEpisode,
  ResearchSeries,
  ResearchSeriesSlug,
} from '../../types/thinknet';
import { mythorChallenges, mythorEpisodes, mythorSeries } from './mythor';
import {
  companionverseChallenges,
  companionverseEpisodes,
  companionverseSeries,
} from './companionverse';
import {
  zero2systemChallenges,
  zero2systemEpisodes,
  zero2systemSeries,
} from './zero2system';
import {
  scaleforgeChallenges,
  scaleforgeEpisodes,
  scaleforgeSeries,
} from './scaleforge';
import {
  siliconforgeChallenges,
  siliconforgeEpisodes,
  siliconforgeSeries,
} from './siliconforge';

export const researchSeriesCatalog: ResearchSeries[] = [
  mythorSeries,
  companionverseSeries,
  zero2systemSeries,
  scaleforgeSeries,
  siliconforgeSeries,
];

export const allResearchSeriesEpisodes: ResearchEpisode[] = [
  ...mythorEpisodes,
  ...companionverseEpisodes,
  ...zero2systemEpisodes,
  ...scaleforgeEpisodes,
  ...siliconforgeEpisodes,
];

export const allResearchChallenges: ResearchChallenge[] = [
  ...mythorChallenges,
  ...companionverseChallenges,
  ...zero2systemChallenges,
  ...scaleforgeChallenges,
  ...siliconforgeChallenges,
];

export function getResearchSeriesBySlug(slug: string): ResearchSeries | undefined {
  return researchSeriesCatalog.find((s) => s.slug === slug);
}

export function getResearchSeriesById(id: string): ResearchSeries | undefined {
  return researchSeriesCatalog.find((s) => s.id === id);
}

export function getResearchEpisodesBySeriesSlug(slug: ResearchSeriesSlug): ResearchEpisode[] {
  return allResearchSeriesEpisodes.filter((e) => e.seriesSlug === slug);
}

export function getResearchEpisodeBySlug(
  seriesSlug: string,
  episodeSlug: string
): ResearchEpisode | undefined {
  return allResearchSeriesEpisodes.find(
    (e) => e.seriesSlug === seriesSlug && e.slug === episodeSlug
  );
}

export function getResearchEpisodeById(id: string): ResearchEpisode | undefined {
  return allResearchSeriesEpisodes.find((e) => e.id === id);
}

export function getLLMResearchSeries(): ResearchSeries[] {
  return researchSeriesCatalog.filter((s) => s.subfield === 'LLM Research');
}

export function getDomainSystemsSeries(): ResearchSeries[] {
  return researchSeriesCatalog.filter((s) => s.subfield !== 'LLM Research');
}

export {
  getEnvironmentsForResearchEpisode,
  getEnvironmentsForResearchSeries,
  type BoundEnvironmentRef,
} from './episodeEnvironments';

