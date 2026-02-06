import { useState, useCallback } from "react";
import type { AllProgress, ModuleStep } from "../data/types";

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
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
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
      const next = {
        ...prev,
        [moduleId]: { ...mod, completedSteps: steps, completed },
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
    localStorage.removeItem(STORAGE_KEY);
    setProgress({});
  }, []);

  const completedCount = Object.values(progress).filter(
    (p) => p.completed,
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
