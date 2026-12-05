import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

interface GeneratorPayload {
  familyName: string;
  seriesName: string;
  episodeName: string;
  episodeObjective: string;
  learningObjectives: string[];
  difficultyLevel: string;
  trainingFormat: string;
  sampleCount: number;
  customFocus?: string;
}

function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const RESEARCH_STORE_DIR = path.resolve(__dirname, '.thinknet-data');
const RESEARCH_STORE_FILE = path.join(RESEARCH_STORE_DIR, 'research-workspace.json');

const VALID_LIFECYCLE_STATUSES = new Set([
  'Proposed',
  'In Design',
  'Prototyping',
  'Evaluating',
  'Validated',
]);
const VALID_LOG_TYPES = new Set(['Hypothesis', 'Finding', 'Experiment', 'Result']);
const VALID_VERIFICATION_STATUSES = new Set([
  'Proposed',
  'Observed',
  'Verified',
  'Inconclusive',
]);

interface PersistedWorkspaceStore {
  seriesStatuses: Record<string, string>;
  episodeStatuses: Record<string, string>;
  challengeStatuses: Record<string, string>;
  logs: Array<{
    id: string;
    seriesId: string;
    episodeId?: string;
    challengeId?: string;
    entryType: string;
    title: string;
    summary: string;
    metricsOrObservation?: string;
    liioModuleUsed?: string;
    verificationStatus: string;
    createdAt: string;
  }>;
  updatedAt: string;
}

function readResearchStore(): PersistedWorkspaceStore {
  try {
    if (fs.existsSync(RESEARCH_STORE_FILE)) {
      const raw = fs.readFileSync(RESEARCH_STORE_FILE, 'utf-8');
      const parsed = JSON.parse(raw) as Partial<PersistedWorkspaceStore>;
      return {
        seriesStatuses: parsed.seriesStatuses ?? {},
        episodeStatuses: parsed.episodeStatuses ?? {},
        challengeStatuses: parsed.challengeStatuses ?? {},
        logs: Array.isArray(parsed.logs) ? parsed.logs : [],
        updatedAt: parsed.updatedAt ?? new Date().toISOString(),
      };
    }
  } catch {
    // Fall back to empty baseline store if corrupted or unreadable
  }
  return {
    seriesStatuses: {},
    episodeStatuses: {},
    challengeStatuses: {},
    logs: [],
    updatedAt: new Date().toISOString(),
  };
}

function writeResearchStore(store: PersistedWorkspaceStore): void {
  fs.mkdirSync(RESEARCH_STORE_DIR, { recursive: true });
  store.updatedAt = new Date().toISOString();
  fs.writeFileSync(RESEARCH_STORE_FILE, JSON.stringify(store, null, 2), 'utf-8');
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/research-workspace', (_req, res) => {
    const store = readResearchStore();
    res.json(store);
  });

  app.patch('/api/research-workspace/status', (req, res) => {
    const { targetType, targetId, status } = req.body as {
      targetType?: string;
      targetId?: string;
      status?: string;
    };

    if (
      !targetId ||
      typeof targetId !== 'string' ||
      targetId.length > 120 ||
      !status ||
      !VALID_LIFECYCLE_STATUSES.has(status)
    ) {
      res.status(400).json({ error: 'Invalid targetId or lifecycle status.' });
      return;
    }

    const store = readResearchStore();
    if (targetType === 'series') {
      store.seriesStatuses[targetId] = status;
    } else if (targetType === 'episode') {
      store.episodeStatuses[targetId] = status;
    } else if (targetType === 'challenge') {
      store.challengeStatuses[targetId] = status;
    } else {
      res.status(400).json({ error: 'targetType must be series, episode, or challenge.' });
      return;
    }

    writeResearchStore(store);
    res.json(store);
  });

  app.post('/api/research-workspace/logs', (req, res) => {
    const body = req.body as {
      seriesId?: string;
      episodeId?: string;
      challengeId?: string;
      entryType?: string;
      title?: string;
      summary?: string;
      metricsOrObservation?: string;
      liioModuleUsed?: string;
      verificationStatus?: string;
    };

    const title = typeof body.title === 'string' ? body.title.trim() : '';
    const summary = typeof body.summary === 'string' ? body.summary.trim() : '';

    if (
      !body.seriesId ||
      typeof body.seriesId !== 'string' ||
      !body.entryType ||
      !VALID_LOG_TYPES.has(body.entryType) ||
      title.length < 3 ||
      title.length > 160 ||
      summary.length < 10 ||
      summary.length > 2000
    ) {
      res.status(400).json({
        error:
          'Provide valid seriesId, entryType, title (3–160 chars), and summary (10–2000 chars).',
      });
      return;
    }

    const verificationStatus =
      body.verificationStatus && VALID_VERIFICATION_STATUSES.has(body.verificationStatus)
        ? body.verificationStatus
        : 'Proposed';

    const store = readResearchStore();
    const newEntry = {
      id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      seriesId: body.seriesId,
      ...(body.episodeId ? { episodeId: String(body.episodeId).slice(0, 120) } : {}),
      ...(body.challengeId ? { challengeId: String(body.challengeId).slice(0, 120) } : {}),
      entryType: body.entryType,
      title,
      summary,
      ...(body.metricsOrObservation
        ? { metricsOrObservation: String(body.metricsOrObservation).trim().slice(0, 500) }
        : {}),
      ...(body.liioModuleUsed
        ? { liioModuleUsed: String(body.liioModuleUsed).trim().slice(0, 120) }
        : {}),
      verificationStatus,
      createdAt: new Date().toISOString(),
    };

    store.logs.unshift(newEntry);
    writeResearchStore(store);
    res.status(201).json({ entry: newEntry, store });
  });

  app.delete('/api/research-workspace/logs/:id', (req, res) => {
    const id = req.params.id;
    const store = readResearchStore();
    const initialLen = store.logs.length;
    store.logs = store.logs.filter((entry) => entry.id !== id);
    if (store.logs.length === initialLen) {
      res.status(404).json({ error: 'Research log entry not found.' });
      return;
    }
    writeResearchStore(store);
    res.json(store);
  });

  app.post('/api/data-generator', async (req, res) => {
    const body = req.body as Partial<GeneratorPayload>;

    if (
      !body.episodeName ||
      !body.familyName ||
      !body.trainingFormat ||
      !body.difficultyLevel
    ) {
      res.status(400).json({
        error: 'Missing required fields: familyName, episodeName, difficultyLevel, and trainingFormat are required.',
      });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'GEMINI_API_KEY is not configured. Please verify your API key in Settings > Secrets.',
      });
      return;
    }

    const count = Math.min(5, Math.max(1, Number(body.sampleCount) || 3));
    const objectivesList = Array.isArray(body.learningObjectives)
      ? body.learningObjectives.slice(0, 10).join('; ')
      : '';

    const systemInstruction = [
      'You are the ThinkNet Data Research Agent operating inside the ThinkNet Data Engineering & Training Data Exporter pipeline.',
      'Generate rigorous, technically accurate synthetic training samples tailored to the requested ThinkNet Environment Family, Episode, Difficulty Level, and Training Format.',
      'Never include vague filler or generic chatbot banter. Make every task concrete, domain-authentic, and verifiable.',
      'For Verifiable Reward (RLVR) format, include deterministic verification criteria (e.g., unit tests, mathematical checks, geometric constraints, or state invariants).',
      'For Preference Pair (DPO) format, make the primaryOutput the high-rigor chosen trajectory and secondaryOutput the realistic flawed/rejected trajectory with explicit failure diagnostics in verificationNotes.',
      'For SFT Trajectory format, include step-by-step reasoning and tool/environment execution steps in primaryOutput and verification checks in verificationNotes.',
      'For Reasoning Distillation format, provide detailed teacher reasoning in primaryOutput and compact student target output in secondaryOutput.',
    ].join(' ');

    const prompt = [
      `Environment Family: ${body.familyName}`,
      `Series / Domain: ${body.seriesName || 'Core Series'}`,
      `Episode: ${body.episodeName}`,
      `Episode Objective: ${body.episodeObjective || 'Develop domain capability.'}`,
      objectivesList ? `Learning Objectives: ${objectivesList}` : '',
      `Target Difficulty Level: ${body.difficultyLevel}`,
      `Target Training Format: ${body.trainingFormat}`,
      body.customFocus ? `Additional Research Focus: ${body.customFocus}` : '',
      `Generate exactly ${count} distinct, non-overlapping training samples.`,
    ]
      .filter(Boolean)
      .join('\n');

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              curriculumSummary: {
                type: Type.STRING,
                description: 'Brief summary of how these samples target the selected episode and difficulty tier.',
              },
              contaminationSafeguard: {
                type: Type.STRING,
                description: 'Note on avoiding benchmark contamination and ensuring synthetic diversity.',
              },
              samples: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    sampleId: { type: Type.STRING },
                    taskTitle: { type: Type.STRING },
                    inputPrompt: { type: Type.STRING },
                    expectedToolsOrContext: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    primaryOutput: {
                      type: Type.STRING,
                      description: 'Chosen trajectory, SFT response, RLVR reference solution, or teacher trace.',
                    },
                    secondaryOutput: {
                      type: Type.STRING,
                      description: 'Rejected comparison output (DPO), compact student output (Distillation), or edge-case variant.',
                    },
                    verificationCriteria: {
                      type: Type.STRING,
                      description: 'Objective verification method or deterministic reward check.',
                    },
                    verificationNotes: {
                      type: Type.STRING,
                      description: 'Quality scoring criteria and common failure mode notes.',
                    },
                    qualityScoreEstimate: {
                      type: Type.NUMBER,
                      description: 'Estimated synthetic rubric clarity score from 0.0 to 1.0.',
                    },
                  },
                  required: [
                    'sampleId',
                    'taskTitle',
                    'inputPrompt',
                    'expectedToolsOrContext',
                    'primaryOutput',
                    'verificationCriteria',
                    'verificationNotes',
                    'qualityScoreEstimate',
                  ],
                },
              },
            },
            required: ['curriculumSummary', 'contaminationSafeguard', 'samples'],
          },
        },
      });

      const rawText = (response.text ?? '{}').trim();
      const parsed = JSON.parse(rawText);
      res.json({
        generatedAt: new Date().toISOString(),
        model: 'gemini-4-hydrogen',
        metadata: {
          familyName: body.familyName,
          seriesName: body.seriesName || '',
          episodeName: body.episodeName,
          difficultyLevel: body.difficultyLevel,
          trainingFormat: body.trainingFormat,
        },
        ...parsed,
      });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Failed to generate synthetic data samples.';
      const status = message.includes('403') || message.includes('PERMISSION_DENIED')
        ? 403
        : message.includes('429') || message.includes('RESOURCE_EXHAUSTED')
          ? 429
          : 500;
      res.status(status).json({ error: message });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Production build not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ThinkNet server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
