export type FamilySlug =
  | 'intelligence-research'
  | 'real-world-engineering'
  | 'low-level-engineering'
  | 'agentic-generative'
  | 'multimodal-training'
  | 'multilingual-intelligence';

export type DifficultyLevelId =
  | 'foundation'
  | 'intermediate'
  | 'advanced'
  | 'professional'
  | 'research';

export interface DifficultyLevel {
  level: number;
  id: DifficultyLevelId;
  name: string;
  description: string;
}

export interface EnvironmentFamily {
  id: string;
  number: string;
  slug: FamilySlug;
  name: string;
  shortName: string;
  tagline: string;
  objective: string;
  description: string;
  seriesIds: string[];
  accentColor: string;
  badgeNote?: string;
}

export interface EnvironmentSeries {
  id: string;
  slug: string;
  code: string;
  name: string;
  familyId: string;
  familySlug: FamilySlug;
  parentSeriesName?: string;
  description: string;
  objective?: string;
  researchNote?: string;
  learningObjectives?: string[];
  episodeIds: string[];
}

export interface Episode {
  id: string;
  slug: string;
  number: string;
  name: string;
  familyId: string;
  familySlug: FamilySlug;
  seriesId: string;
  seriesName: string;
  parentSeriesName?: string;
  description: string;
  objective: string;
  learningObjectives: string[];
  technicalCapabilities: string[];
  expectedCompetencies: string[];
  inputModalities?: string[];
  expectedOutputs?: string[];
  constraints?: string[];
  rewardSignals?: string[];
  finalChallenge?: string;
  specialNotes?: string[];
  relatedEpisodeIds: string[];
  relatedEnvironmentIds: string[];
  isSpecialEpisode?: boolean;
  isCrossEnvironment?: boolean;
  crossEnvironmentSteps?: string[];
  crossEnvironmentResearchObjective?: string;
  simulatedCompanyRoles?: string[];
  auditMetricsExample?: {
    note: string;
    dimensions: string[];
  };
  inspirationNote?: string;
}

export interface ResearchDivision {
  id: string;
  slug: string;
  number: string;
  name: string;
  summary: string;
  description: string;
  features: string[];
  upstreamIds: string[];
  downstreamIds: string[];
  relatedAgentIds: string[];
}

export interface Agent {
  id: string;
  slug: string;
  code: string;
  name: string;
  primaryDomain: string;
  summary: string;
  responsibilities: string[];
  relatedInfrastructureIds: string[];
  connectedAgentIds: string[];
  autonomyScope: string;
}

export interface AutonomyLevel {
  level: number;
  name: string;
  summary: string;
  permissions: string[];
  safeguards: string[];
}

export interface LoopStage {
  id: string;
  stage: string;
  timing: string;
  actions: string[];
}

export interface LIIOCapability {
  id: string;
  number: string;
  name: string;
  category: 'Structural' | 'Attention & MLP' | 'Representational' | 'Experimental';
  description: string;
  researchFocus: string;
  connectedSystems: string[];
}

export interface ResearchQuestion {
  id: string;
  number: string;
  question: string;
  category: string;
  objective: string;
  status: 'Proposed';
  futureExperimentField: string;
  relatedDivisionIds: string[];
  relatedFamilySlugs: FamilySlug[];
}

export interface EngineComponent {
  number: string;
  id: string;
  name: string;
  layer: 'Definition' | 'Generation' | 'Execution' | 'Measurement' | 'Integration';
  description: string;
}

export interface TrainingMechanism {
  id: string;
  number: string;
  name: string;
  summary: string;
  mechanismDetail: string;
  examples?: string[];
}

export interface DevelopmentPhase {
  phase: string;
  title: string;
  status?: 'Foundation' | 'Active Architecture' | 'Coming Soon';
  items: string[];
}

export interface EngineeringPrinciple {
  number: string;
  title: string;
  description: string;
}

export interface AIDomain {
  id: string;
  number: string;
  slug: string;
  name: string;
  summary: string;
  capabilities: string[];
  relatedEnvironmentSlugs: FamilySlug[];
  relatedDivisionCodes: string[];
}

export interface AISubfield {
  id: string;
  number: string;
  name: string;
  description: string;
  connectedDomainIds: string[];
}

export interface AppliedAILifecycleStage {
  step: string;
  name: string;
  description: string;
}

export interface TargetUserCategory {
  number: string;
  name: string;
  workspaceId: string;
}

export interface WorkspacePersona {
  id: string;
  number: string;
  name: string;
  targetUsers: string[];
  purpose: string;
  primaryWorkflows: string[];
  sharedModules: string[];
  connectedDomainIds: string[];
  recommendedAgents: string[];
  routeTarget: string;
}

export interface CompanySolutionSystem {
  id: string;
  code: string;
  name: string;
  summary: string;
  inputsAnalyzed: string[];
  outputArtifact: string;
  governanceNote?: string;
}

export interface NicheIndustrySolution {
  id: string;
  name: string;
  industrySpecialization: string;
  subSectorExample: string;
  companySpecializationExample: string;
  keyConstraints: string[];
}

export interface SafetySubfield {
  id: string;
  number: string;
  name: string;
  focusAreas: string[];
  description: string;
  connectedSystems: string[];
}

export interface SafetyLifecycleStage {
  step: string;
  name: string;
  summary: string;
}

export interface StrategicProductDivision {
  code: string;
  id: string;
  name: string;
  scope: string;
  primaryRoute: string;
  connectedSystems: string[];
}

export interface CommonFoundationComponent {
  number: string;
  id: string;
  name: string;
  category: 'Core Intelligence' | 'Training & Environments' | 'Safety & Inspection' | 'Delivery & Applications';
  route: string;
}

export interface WorkflowStep {
  step: string;
  title: string;
  detail: string;
  system: string;
}

export interface MIEEvaluationDimension {
  number: string;
  name: string;
  focus: string;
}

export type SearchItemType =
  | 'Family'
  | 'Series'
  | 'Episode'
  | 'Research Series'
  | 'Series Episode'
  | 'Challenge'
  | 'Infrastructure'
  | 'Feature'
  | 'Agent'
  | 'LIIO'
  | 'Research Question'
  | 'Domain'
  | 'Subfield'
  | 'Workspace'
  | 'Safety'
  | 'Enterprise Solution'
  | 'Strategic Division';

export interface SearchRecord {
  id: string;
  type: SearchItemType;
  title: string;
  subtitle: string;
  hierarchy: string[];
  route: string;
  domain: string;
  keywords: string[];
}

export type ResearchLifecycleStatus =
  | 'Proposed'
  | 'In Design'
  | 'Prototyping'
  | 'Evaluating'
  | 'Validated';

export type ResearchSeriesSlug =
  | 'mythor'
  | 'companionverse'
  | 'zero2system'
  | 'scaleforge'
  | 'siliconforge';

export interface ResearchEpisodeGroup {
  id: string;
  number: string;
  name: string;
  description: string;
  episodeIds: string[];
}

export interface ResearchChallenge {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  seriesId: string;
  seriesSlug: ResearchSeriesSlug;
  description: string;
  evaluationDimensions: string[];
  successCriteria: string[];
  status: ResearchLifecycleStatus;
}

export interface ResearchEpisode {
  id: string;
  slug: string;
  number: number;
  code: string;
  title: string;
  seriesId: string;
  seriesSlug: ResearchSeriesSlug;
  groupId: string;
  groupName: string;
  description: string;
  learningObjectives: string[];
  technicalTopics: string[];
  taskCategories: string[];
  evaluationCriteria: string[];
  difficulty: DifficultyLevelId;
  status: ResearchLifecycleStatus;
  researchNotes: string;
  relatedEpisodeIds: string[];
}

export interface ResearchRelatedSystemLink {
  label: string;
  role: string;
  route: string;
}

export interface ResearchSeries {
  id: string;
  slug: ResearchSeriesSlug;
  code: string;
  name: string;
  subtitle: string;
  tagline: string;
  description: string;
  mission: string;
  positioningNote: string;
  domainId: string;
  domainName: string;
  secondaryDomains?: string[];
  subfield: string;
  subfieldPath: string;
  researchCategory: string;
  accentColor: string;
  episodeGroups: ResearchEpisodeGroup[];
  episodeIds: string[];
  challenges: ResearchChallenge[];
  objectives: string[];
  researchAreas: string[];
  status: ResearchLifecycleStatus;
  supportsLIIO: boolean;
  relatedSystems: ResearchRelatedSystemLink[];
}

export type ResearchLogEntryType = 'Hypothesis' | 'Finding' | 'Experiment' | 'Result';
export type ResearchLogVerificationStatus = 'Proposed' | 'Observed' | 'Verified' | 'Inconclusive';

export interface ResearchLogEntry {
  id: string;
  seriesId: string;
  episodeId?: string;
  challengeId?: string;
  entryType: ResearchLogEntryType;
  title: string;
  summary: string;
  metricsOrObservation?: string;
  liioModuleUsed?: string;
  verificationStatus: ResearchLogVerificationStatus;
  createdAt: string;
}

export interface ResearchWorkspaceState {
  seriesStatuses: Record<string, ResearchLifecycleStatus>;
  episodeStatuses: Record<string, ResearchLifecycleStatus>;
  challengeStatuses: Record<string, ResearchLifecycleStatus>;
  logs: ResearchLogEntry[];
  updatedAt: string;
}

