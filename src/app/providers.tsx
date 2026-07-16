"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { ProgressStore } from "@/types";

const STORAGE_KEY = "nexo_progress";

const defaultProgress: ProgressStore = {
  themes: {},
  quizzes: {}
};

interface ProgressContextValue {
  progress: ProgressStore;
  isLoaded: boolean;
  toggleTheme: (themeId: string) => void;
  isThemeCompleted: (themeId: string) => boolean;
  getModuleProgress: (moduleId: string, themeIds: string[]) => number;
  saveQuizAttempt: (quizId: string, score: number, passed: boolean) => void;
  getQuizAttempt: (quizId: string) => ProgressStore["quizzes"][string] | undefined;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function Providers({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<ProgressStore>(defaultProgress);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setProgress(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Error loading progress:", e);
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (!isLoaded) return;

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {
      console.error("Error saving progress:", e);
    }
  }, [progress, isLoaded]);

  const toggleTheme = useCallback((themeId: string) => {
    setProgress(prev => ({
      ...prev,
      themes: {
        ...prev.themes,
        [themeId]: !prev.themes[themeId]
      }
    }));
  }, []);

  const isThemeCompleted = useCallback((themeId: string): boolean => {
    return progress.themes[themeId] === true;
  }, [progress.themes]);

  const getModuleProgress = useCallback((moduleId: string, themeIds: string[]): number => {
    if (themeIds.length === 0) return 0;
    const completed = themeIds.filter(id => progress.themes[id] === true).length;
    return Math.round((completed / themeIds.length) * 100);
  }, [progress.themes]);

  const saveQuizAttempt = useCallback((quizId: string, score: number, passed: boolean) => {
    setProgress(prev => ({
      ...prev,
      quizzes: {
        ...prev.quizzes,
        [quizId]: { score, passed, date: new Date().toISOString() }
      }
    }));
  }, []);

  const getQuizAttempt = useCallback((quizId: string) => {
    return progress.quizzes[quizId];
  }, [progress.quizzes]);

  return (
    <ProgressContext.Provider
      value={{
        progress,
        isLoaded,
        toggleTheme,
        isThemeCompleted,
        getModuleProgress,
        saveQuizAttempt,
        getQuizAttempt
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgressContext() {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error("useProgress must be used within Providers");
  }
  return context;
}
