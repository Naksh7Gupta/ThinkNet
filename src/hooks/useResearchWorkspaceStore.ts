import { useCallback, useEffect, useState } from 'react';
import {
  ResearchLifecycleStatus,
  ResearchLogEntry,
  ResearchLogEntryType,
  ResearchLogVerificationStatus,
  ResearchWorkspaceState,
} from '../types/thinknet';

const LOCAL_CACHE_KEY = 'thinknet_research_workspace_v1';

const defaultState: ResearchWorkspaceState = {
  seriesStatuses: {},
  episodeStatuses: {},
  challengeStatuses: {},
  logs: [],
  updatedAt: new Date().toISOString(),
};

let sharedState: ResearchWorkspaceState = loadCachedState();
const listeners = new Set<(state: ResearchWorkspaceState) => void>();
let hasHydratedFromServer = false;

function loadCachedState(): ResearchWorkspaceState {
  try {
    const raw = window.localStorage.getItem(LOCAL_CACHE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<ResearchWorkspaceState>;
      return {
        seriesStatuses: parsed.seriesStatuses ?? {},
        episodeStatuses: parsed.episodeStatuses ?? {},
        challengeStatuses: parsed.challengeStatuses ?? {},
        logs: Array.isArray(parsed.logs) ? parsed.logs : [],
        updatedAt: parsed.updatedAt ?? new Date().toISOString(),
      };
    }
  } catch {
    // Ignore storage quota or SSR access errors
  }
  return defaultState;
}

function broadcastState(next: ResearchWorkspaceState) {
  sharedState = next;
  try {
    window.localStorage.setItem(LOCAL_CACHE_KEY, JSON.stringify(next));
  } catch {
    // Ignore localStorage quota failures
  }
  listeners.forEach((cb) => cb(next));
}

export interface CreateResearchLogInput {
  seriesId: string;
  episodeId?: string;
  challengeId?: string;
  entryType: ResearchLogEntryType;
  title: string;
  summary: string;
  metricsOrObservation?: string;
  liioModuleUsed?: string;
  verificationStatus: ResearchLogVerificationStatus;
}

export function useResearchWorkspaceStore() {
  const [state, setState] = useState<ResearchWorkspaceState>(sharedState);
  const [loading, setLoading] = useState<boolean>(!hasHydratedFromServer);
  const [saving, setSaving] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const listener = (next: ResearchWorkspaceState) => setState(next);
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  const fetchFromServer = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/research-workspace');
      if (!res.ok) {
        throw new Error(`Research workspace API returned ${res.status}`);
      }
      const data = (await res.json()) as ResearchWorkspaceState;
      hasHydratedFromServer = true;
      broadcastState(data);
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to reach Research Workspace persistence service.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!hasHydratedFromServer) {
      fetchFromServer();
    }
  }, [fetchFromServer]);

  const updateStatus = useCallback(
    async (
      targetType: 'series' | 'episode' | 'challenge',
      targetId: string,
      status: ResearchLifecycleStatus
    ) => {
      setSaving(true);
      setError(null);

      // Optimistic update
      const prev = sharedState;
      const optimistic: ResearchWorkspaceState = {
        ...prev,
        seriesStatuses:
          targetType === 'series'
            ? { ...prev.seriesStatuses, [targetId]: status }
            : prev.seriesStatuses,
        episodeStatuses:
          targetType === 'episode'
            ? { ...prev.episodeStatuses, [targetId]: status }
            : prev.episodeStatuses,
        challengeStatuses:
          targetType === 'challenge'
            ? { ...prev.challengeStatuses, [targetId]: status }
            : prev.challengeStatuses,
        updatedAt: new Date().toISOString(),
      };
      broadcastState(optimistic);

      try {
        const res = await fetch('/api/research-workspace/status', {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ targetType, targetId, status }),
        });
        if (!res.ok) {
          const payload = (await res.json().catch(() => ({}))) as { error?: string };
          throw new Error(payload.error || `Failed to save status (${res.status})`);
        }
        const persisted = (await res.json()) as ResearchWorkspaceState;
        broadcastState(persisted);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Status saved locally; server sync failed.');
      } finally {
        setSaving(false);
      }
    },
    []
  );

  const addLogEntry = useCallback(async (input: CreateResearchLogInput): Promise<boolean> => {
    setSaving(true);
    setError(null);
    try {
      const res = await fetch('/api/research-workspace/logs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      });
      const payload = (await res.json()) as {
        entry?: ResearchLogEntry;
        store?: ResearchWorkspaceState;
        error?: string;
      };
      if (!res.ok) {
        throw new Error(payload.error || `Failed to save research log (${res.status})`);
      }
      if (payload.store) {
        broadcastState(payload.store);
      }
      return true;
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to save research record.');
      return false;
    } finally {
      setSaving(false);
    }
  }, []);

  const deleteLogEntry = useCallback(async (id: string) => {
    setSaving(true);
    setError(null);
    try {
      const res = await fetch(`/api/research-workspace/logs/${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      if (!res.ok) {
        const payload = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(payload.error || `Failed to delete record (${res.status})`);
      }
      const persisted = (await res.json()) as ResearchWorkspaceState;
      broadcastState(persisted);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to delete research record.');
    } finally {
      setSaving(false);
    }
  }, []);

  const getSeriesStatus = useCallback(
    (seriesId: string, fallback: ResearchLifecycleStatus): ResearchLifecycleStatus =>
      state.seriesStatuses[seriesId] ?? fallback,
    [state.seriesStatuses]
  );

  const getEpisodeStatus = useCallback(
    (episodeId: string, fallback: ResearchLifecycleStatus): ResearchLifecycleStatus =>
      state.episodeStatuses[episodeId] ?? fallback,
    [state.episodeStatuses]
  );

  const getChallengeStatus = useCallback(
    (challengeId: string, fallback: ResearchLifecycleStatus): ResearchLifecycleStatus =>
      state.challengeStatuses[challengeId] ?? fallback,
    [state.challengeStatuses]
  );

  return {
    state,
    loading,
    saving,
    error,
    retryLoad: fetchFromServer,
    updateStatus,
    addLogEntry,
    deleteLogEntry,
    getSeriesStatus,
    getEpisodeStatus,
    getChallengeStatus,
  };
}
