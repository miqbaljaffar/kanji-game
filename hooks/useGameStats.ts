"use client";

import { useCallback, useSyncExternalStore } from "react";
import { GameMode, Difficulty, JlptLevel } from "@/types";

export interface GameSession {
  date: string;        // ISO string
  level: JlptLevel;
  mode: GameMode;
  difficulty: Difficulty;
  score: number;
  accuracy: number;
  correct: number;
  total: number;
  maxStreak: number;
  rank: "S" | "A" | "B" | "C";
}

export interface StoredStats {
  highScore: number;
  bestStreak: number;
  totalGamesPlayed: number;
  totalCorrect: number;
  totalQuestions: number;
  recentSessions: GameSession[]; // max 10 entries
  lastPlayedLevel: JlptLevel | null;
  lastPlayedMode: GameMode | null;
  lastPlayedDifficulty: Difficulty | null;
}

const STORAGE_KEY = "kanjimocha_stats_v2";
const CHANGE_EVENT = "kanjimocha-stats-change";
const MAX_SESSIONS = 10;

function getRank(accuracy: number): "S" | "A" | "B" | "C" {
  if (accuracy >= 90) return "S";
  if (accuracy >= 70) return "A";
  if (accuracy >= 50) return "B";
  return "C";
}

const defaultStats: StoredStats = {
  highScore: 0,
  bestStreak: 0,
  totalGamesPlayed: 0,
  totalCorrect: 0,
  totalQuestions: 0,
  recentSessions: [],
  lastPlayedLevel: null,
  lastPlayedMode: null,
  lastPlayedDifficulty: null,
};

let cachedRaw: string | null | undefined;
let cachedStats = defaultStats;
let inMemoryStats: StoredStats | undefined;

function loadFromStorage(): StoredStats {
  if (typeof window === "undefined") return defaultStats;
  if (inMemoryStats) return inMemoryStats;

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedStats;

    cachedRaw = raw;
    if (!raw) {
      cachedStats = defaultStats;
      return cachedStats;
    }

    const parsed = JSON.parse(raw) as Partial<StoredStats>;
    cachedStats = {
      ...defaultStats,
      ...parsed,
      recentSessions: Array.isArray(parsed.recentSessions) ? parsed.recentSessions : [],
    };
  } catch (error) {
    console.error("Gagal membaca statistik permainan:", error);
    cachedRaw = undefined;
    cachedStats = defaultStats;
  }

  return cachedStats;
}

function subscribe(onChange: () => void): () => void {
  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      inMemoryStats = undefined;
      cachedRaw = undefined;
      onChange();
    }
  };

  window.addEventListener("storage", handleStorage);
  window.addEventListener(CHANGE_EVENT, onChange);

  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

function saveToStorage(stats: StoredStats): void {
  inMemoryStats = stats;
  cachedStats = stats;

  try {
    const raw = JSON.stringify(stats);
    localStorage.setItem(STORAGE_KEY, raw);
    cachedRaw = raw;
  } catch (error) {
    console.error("Gagal menyimpan statistik permainan:", error);
  }

  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function useGameStats() {
  const storedStats = useSyncExternalStore(subscribe, loadFromStorage, () => defaultStats);

  /**
   * Call this when a game session ends to persist results.
   */
  const saveSession = useCallback((
    level: JlptLevel,
    mode: GameMode,
    difficulty: Difficulty,
    score: number,
    accuracy: number,
    correct: number,
    total: number,
    maxStreak: number,
  ) => {
    const session: GameSession = {
      date: new Date().toISOString(),
      level,
      mode,
      difficulty,
      score,
      accuracy,
      correct,
      total,
      maxStreak,
      rank: getRank(accuracy),
    };

    const updated: StoredStats = {
      highScore: Math.max(storedStats.highScore, score),
      bestStreak: Math.max(storedStats.bestStreak, maxStreak),
      totalGamesPlayed: storedStats.totalGamesPlayed + 1,
      totalCorrect: storedStats.totalCorrect + correct,
      totalQuestions: storedStats.totalQuestions + total,
      recentSessions: [session, ...storedStats.recentSessions].slice(0, MAX_SESSIONS),
      lastPlayedLevel: level,
      lastPlayedMode: mode,
      lastPlayedDifficulty: difficulty,
    };

    saveToStorage(updated);
  }, [storedStats]);

  /** True if current score beats the stored high score. */
  const isNewHighScore = useCallback(
    (score: number) => score > storedStats.highScore,
    [storedStats.highScore],
  );

  return { storedStats, saveSession, isNewHighScore };
}
