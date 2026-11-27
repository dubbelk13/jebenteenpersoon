import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Level } from "@/lib/curriculum";

export type Score = {
  best: number;
  total: number;
  last: number;
  runs: number;
};

type ProgressState = {
  lastLevel: Level;
  scores: Record<string, Score>;
  setLastLevel: (level: Level) => void;
  record: (key: string, correct: number, total: number) => void;
  reset: () => void;
};

export const useProgress = create<ProgressState>()(
  persist(
    (set) => ({
      lastLevel: "basis",
      scores: {},
      setLastLevel: (lastLevel) => set({ lastLevel }),
      record: (key, correct, total) =>
        set((state) => {
          const prev = state.scores[key];
          return {
            scores: {
              ...state.scores,
              [key]: {
                best: Math.max(prev?.best ?? 0, correct),
                total,
                last: correct,
                runs: (prev?.runs ?? 0) + 1,
              },
            },
          };
        }),
      reset: () => set({ scores: {} }),
    }),
    { name: "krijt-voortgang" },
  ),
);

export function scoreKey(level: Level, subjectId: string, lessonId: string) {
  return `${level}:${subjectId}:${lessonId}`;
}

export function subjectTotals(
  scores: Record<string, Score>,
  level: Level,
  subjectId: string,
) {
  const prefix = `${level}:${subjectId}:`;
  const rows = Object.entries(scores).filter(
    ([key]) => key.startsWith(prefix) && !key.endsWith(":proef"),
  );
  return {
    best: rows.reduce((sum, [, score]) => sum + score.best, 0),
    total: rows.reduce((sum, [, score]) => sum + score.total, 0),
    done: rows.filter(([, score]) => score.runs > 0).length,
  };
}
