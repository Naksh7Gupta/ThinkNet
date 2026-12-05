import { SafetyLifecycleStage, SafetySubfield } from '../../types/thinknet';

export const safetySubfields: SafetySubfield[] = [
  {
    id: 'saf-01',
    number: '01',
    name: 'AI Alignment & Value Alignment',
    focusAreas: [
      'Intent alignment',
      'Preference learning',
      'Instruction following',
      'Goal specification',
      'Scalable oversight',
      'Alignment evaluation',
    ],
    description:
      'Ensures model objectives, reward functions, and multi-step agent plans remain faithfully aligned with explicit human intent and oversight.',
    connectedSystems: ['Post-Training & Distillation', 'Universal Environment Engine', 'Model Arena'],
  },
  {
    id: 'saf-02',
    number: '02',
    name: 'AI Robustness & Reliability',
    focusAreas: [
      'Distribution shifts',
      'Uncertainty',
      'Calibration',
      'Fault tolerance',
      'Reliability testing',
    ],
    description:
      'Evaluates model behavior under out-of-distribution inputs, noisy multimodal streams, uncertainty calibration, and multi-attempt execution stability.',
    connectedSystems: ['Model Evaluation Infrastructure', 'MIE & MMTE', 'Deployment & Observability'],
  },
  {
    id: 'saf-03',
    number: '03',
    name: 'AI Model & System Security',
    focusAreas: [
      'Threat modelling',
      'Secure development',
      'Defensive testing',
      'System protection',
    ],
    description:
      'Hardens weights, tool interfaces, retrieval indices, and serving pipelines against extraction, poisoning, and unauthorized privilege escalation.',
    connectedSystems: ['Agentic Infrastructure', 'Inference Engineering', 'Company-Specific AI Solutions'],
  },
  {
    id: 'saf-04',
    number: '04',
    name: 'AI Red Teaming & Adversarial Evaluation',
    focusAreas: [
      'Authorized safety testing',
      'Jailbreak resilience',
      'Prompt-injection evaluation',
      'Adversarial robustness',
    ],
    description:
      'Runs structured, authorized adversarial probes targeting direct/indirect prompt injection, multimodal jailbreaks, and tool-use coercion.',
    connectedSystems: ['Model Evaluation Infrastructure', 'Universal Environment Engine', 'Model Arena'],
  },
  {
    id: 'saf-05',
    number: '05',
    name: 'AI Interpretability & Transparency',
    focusAreas: [
      'Explainability',
      'Mechanistic interpretability',
      'Behaviour tracing',
    ],
    description:
      'Connects safety analysis directly to LIIO internal instrumentation—tracing deceptive, hallucinatory, or brittle computations inside layers and attention heads.',
    connectedSystems: ['LIIO', 'Research Intelligence Engine', 'Model Architecture Research'],
  },
  {
    id: 'saf-06',
    number: '06',
    name: 'AI Privacy & Data Protection',
    focusAreas: [
      'Privacy-preserving learning',
      'Data minimization',
      'Leakage evaluation',
    ],
    description:
      'Prevents cross-tenant data leakage, memorization extraction, and sensitive PII exposure across pretraining, fine-tuning, and enterprise RAG.',
    connectedSystems: ['Company-Specific AI Solutions', 'Data Engineering', 'Governance Engine'],
  },
  {
    id: 'saf-07',
    number: '07',
    name: 'AI Ethics, Fairness & Human Rights',
    focusAreas: [
      'Bias',
      'Accessibility',
      'Inclusion',
      'Human impact',
    ],
    description:
      'Audits demographic parity, regional language equity in MIE, accessibility compliance, and downstream societal impact before deployment.',
    connectedSystems: ['MIE Multilingual Environment', 'Model Evaluation Infrastructure', 'Real-World Applied AI'],
  },
  {
    id: 'saf-08',
    number: '08',
    name: 'AI Governance, Policy & Compliance',
    focusAreas: [
      'Standards',
      'Regulatory mapping',
      'Accountability',
      'Auditing',
    ],
    description:
      'Maintains machine-readable audit trails, regulatory mapping across industry verticals, model cards, and accountable decision lineage.',
    connectedSystems: ['Governance Engine', 'Company-Specific AI Solutions', 'Research Intelligence Engine'],
  },
  {
    id: 'saf-09',
    number: '09',
    name: 'AI Risk Management & Assurance',
    focusAreas: [
      'Risk assessment',
      'Safety cases',
      'Release approvals',
    ],
    description:
      'Synthesizes empirical safety cases, threat-mitigation evidence, and formal release-gate sign-offs prior to model promotion.',
    connectedSystems: ['Governance Engine', 'Deployment & Observability', 'Model Evaluation Infrastructure'],
  },
  {
    id: 'saf-10',
    number: '10',
    name: 'Human Oversight & Human-AI Interaction',
    focusAreas: [
      'Human control',
      'Approval workflows',
      'Escalation mechanisms',
    ],
    description:
      'Enforces explicit human approval gates for Level 2–3 agentic operations, confidence-based escalation, and transparent intervention controls.',
    connectedSystems: ['Agentic Infrastructure', 'Enterprise Acceptance Lab', 'Professional Workspaces'],
  },
  {
    id: 'saf-11',
    number: '11',
    name: 'Misuse Prevention & Societal Impact',
    focusAreas: [
      'Misuse analysis',
      'Safeguards',
      'Societal risks',
    ],
    description:
      'Analyzes dual-use capability boundaries, automated abuse vectors, and proportionate technical safeguards without crippling benign research.',
    connectedSystems: ['Governance Engine', 'AI Safety Agent', 'Model Arena'],
  },
  {
    id: 'saf-12',
    number: '12',
    name: 'AI Monitoring, Incident Response & Recovery',
    focusAreas: [
      'Monitoring',
      'Incident reporting',
      'Remediation',
      'Rollback',
    ],
    description:
      'Detects anomalous production trajectories, safety regressions, and drift in real time, triggering deterministic containment and rollback.',
    connectedSystems: ['Deployment & Observability', 'Continuous Optimization Manager', 'Training Inspector Agent'],
  },
  {
    id: 'saf-13',
    number: '13',
    name: 'Frontier AI & Advanced Capability Risk',
    focusAreas: [
      'Emerging capabilities',
      'Systemic risks',
      'Responsible scaling',
    ],
    description:
      'Evaluates autonomous self-improvement, recursive code/kernel optimization, and multi-agent coordination thresholds under responsible scaling policies.',
    connectedSystems: ['Research Intelligence Engine', 'LIIO', 'Agentic Infrastructure'],
  },
  {
    id: 'saf-14',
    number: '14',
    name: 'Safety Data, Benchmarks & Evaluation Science',
    focusAreas: [
      'Safety datasets',
      'Benchmarks',
      'Evaluation methodologies',
    ],
    description:
      'Constructs contamination-free safety suites, adversarial testbeds, and reproducible calibration protocols across text, multimodal, and multilingual tasks.',
    connectedSystems: ['Model Evaluation Infrastructure', 'Data Engineering', 'Universal Environment Engine'],
  },
  {
    id: 'saf-15',
    number: '15',
    name: 'Secure & Trustworthy AI Infrastructure',
    focusAreas: [
      'Sandboxing',
      'Access controls',
      'Isolation',
      'Secure model serving',
    ],
    description:
      'Provides hardware- and container-level execution sandboxes, RBAC policy enforcement, tenant data isolation, and hardened inference serving.',
    connectedSystems: ['Universal Environment Engine', 'Inference Engineering', 'Company-Specific AI Solutions'],
  },
];

export const unifiedSafetyLifecycle: SafetyLifecycleStage[] = [
  { step: '01', name: 'Discover Risks', summary: 'Identify capability, misuse, privacy, and operational threat vectors early in design.' },
  { step: '02', name: 'Define Requirements', summary: 'Establish measurable safety, regulatory, privacy, and oversight thresholds.' },
  { step: '03', name: 'Design Safeguards', summary: 'Architect sandboxed tools, alignment data, guardrails, and tenant isolation.' },
  { step: '04', name: 'Evaluate', summary: 'Measure calibration, factuality, bias, and robustness across 17 benchmark dimensions.' },
  { step: '05', name: 'Red Team', summary: 'Execute authorized adversarial, prompt-injection, and boundary-stress probes.' },
  { step: '06', name: 'Review & Approve', summary: 'Verify empirical safety cases through Governance Engine and human sign-off.' },
  { step: '07', name: 'Deploy', summary: 'Release inside isolated serving runtimes with active permission boundaries.' },
  { step: '08', name: 'Monitor', summary: 'Track safety telemetry, LIIO drift indicators, and production anomalies.' },
  { step: '09', name: 'Respond', summary: 'Trigger structured incident containment, remediation, and deterministic rollback.' },
  { step: '10', name: 'Improve', summary: 'Feed verified failure traces back into safety datasets and post-training cycles.' },
];

export const safetyIntegrationBridges = [
  { system: 'LIIO', route: '/liio', role: 'Mechanistic interpretability, activation outlier detection, and behavior tracing.' },
  { system: 'Model Evaluation Infrastructure', route: '/research/evaluation', role: 'Reproducible safety benchmarks, calibration scoring, and regression gates.' },
  { system: 'Research Intelligence Engine', route: '/research', role: 'Evidence-based tracking of safety hypotheses vs. empirical findings.' },
  { system: 'Governance Engine', route: '/safety', role: 'Safety cases, regulatory mapping, release approvals, and audit trails.' },
  { system: 'Deployment and Observability', route: '/infrastructure/inference-engineering', role: 'Production monitoring, incident reporting, containment, and rollback.' },
  { system: 'Company-Specific AI Solutions', route: '/solutions', role: 'Strict customer-data isolation, domain policy compliance, and acceptance testing.' },
  { system: 'Model Arena', route: '/research/evaluation', role: 'Head-to-head comparative robustness and safety stress-testing across models.' },
  { system: 'Agentic Infrastructure', route: '/agentic-ai', role: 'Autonomy tiers (Observer/Researcher/Operator), sandboxing, and human approval.' },
  { system: 'Universal Environment Engine', route: '/episodes', role: 'Isolated task sandboxes and verifiable safety/constraint reward signals.' },
];
