import { useState, useCallback } from "react";
import type { AllProgress, ModuleStep } from "../data/types";
import { modules } from "../data/modules";

const STORAGE_KEY = "olim-progress";

function loadProgress(): AllProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveProgress(progress: AllProgress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // localStorage full or unavailable — silently ignore
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<AllProgress>(loadProgress);

  const markStep = useCallback((moduleId: string, step: ModuleStep) => {
    setProgress((prev) => {
      const mod = prev[moduleId] || {
        completedSteps: [],
        completed: false,
        scenarioIndex: 0,
      };
      const steps = mod.completedSteps.includes(step)
        ? mod.completedSteps
        : [...mod.completedSteps, step];
      const completed = steps.includes("complete");
      const completedAt =
        completed && !mod.completedAt
          ? new Date().toISOString()
          : mod.completedAt;
      const next = {
        ...prev,
        [moduleId]: { ...mod, completedSteps: steps, completed, completedAt },
      };
      saveProgress(next);
      return next;
    });
  }, []);

  const setScenarioIndex = useCallback((moduleId: string, index: number) => {
    setProgress((prev) => {
      const mod = prev[moduleId] || {
        completedSteps: [],
        completed: false,
        scenarioIndex: 0,
      };
      const next = { ...prev, [moduleId]: { ...mod, scenarioIndex: index } };
      saveProgress(next);
      return next;
    });
  }, []);

  const setQuizScore = useCallback((moduleId: string, score: number) => {
    setProgress((prev) => {
      const mod = prev[moduleId] || {
        completedSteps: [],
        completed: false,
        scenarioIndex: 0,
      };
      const next = { ...prev, [moduleId]: { ...mod, quizScore: score } };
      saveProgress(next);
      return next;
    });
  }, []);

  const resetProgress = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    setProgress({});
  }, []);

  const availableIds = new Set(
    modules.filter((m) => m.available).map((m) => m.id),
  );
  const completedCount = Object.entries(progress).filter(
    ([id, p]) => availableIds.has(id) && p.completed,
  ).length;

  return {
    progress,
    markStep,
    setScenarioIndex,
    setQuizScore,
    resetProgress,
    completedCount,
  };
}
