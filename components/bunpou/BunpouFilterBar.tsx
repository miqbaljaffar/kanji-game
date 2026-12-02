"use client";

import { BunpouCategory } from "@/types";

interface BunpouFilterBarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedLevel: "ALL" | "N5" | "N4" | "N3";
  onLevelChange: (lvl: "ALL" | "N5" | "N4" | "N3") => void;
  selectedCategory: "ALL" | BunpouCategory;
  onCategoryChange: (cat: "ALL" | BunpouCategory) => void;
  totalResults: number;
}

const CATEGORY_LABELS: Record<string, string> = {
  "ALL":                   "Semua",
  "Partikel":              "Partikel",
  "Bentuk Kata Kerja":     "Kata Kerja",
  "Ungkapan & Keinginan":  "Ungkapan",
  "Syarat & Perbandingan": "Syarat",
  "Sopan & Kehormatan":    "Sopan",
};

const CATEGORIES: ("ALL" | BunpouCategory)[] = [
  "ALL", "Partikel", "Bentuk Kata Kerja", "Ungkapan & Keinginan",
  "Syarat & Perbandingan", "Sopan & Kehormatan",
];

const CAT_ACCENT: Record<string, { accent: string; bottom: string }> = {
  ALL:                   { accent: "#0c638a", bottom: "#08435e" },
  Partikel:              { accent: "#3c741e", bottom: "#285014" },
  "Bentuk Kata Kerja":   { accent: "#814000", bottom: "#5b2c00" },
  "Ungkapan & Keinginan":{ accent: "#7132a0", bottom: "#4e2370" },
  "Syarat & Perbandingan":{ accent: "#7a5a00", bottom: "#5b4100" },
  "Sopan & Kehormatan":  { accent: "#9f3b2e", bottom: "#67261f" },
};

export function BunpouFilterBar({
  searchQuery, onSearchChange,
  selectedLevel, onLevelChange,
  selectedCategory, onCategoryChange,
  totalResults,
}: BunpouFilterBarProps) {
  const hasActiveFilters = searchQuery !== "" || selectedLevel !== "ALL" || selectedCategory !== "ALL";

  return (
    <div
      className="dm-panel relative p-3.5 sm:p-5 mb-4 sm:mb-6 space-y-3"
      style={{ borderRadius: 16, border: "2px solid", borderBottom: "4px solid" }}
    >
      {/* Search */}
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-base dm-text-muted pointer-events-none" aria-hidden="true">🔍</span>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Cari Tata Bahasa, Rumus, Fungsi (cth: ～てください)..."
          aria-label="Cari pola bunpou"
          className="w-full pl-9 pr-10 py-3 text-xs sm:text-sm font-bold transition-all dm-text-primary"
          style={{
            background: "var(--bg-surface2, #f9fafb)",
            border: "2px solid var(--border-base, #e5e7eb)",
            borderRadius: 10,
            minHeight: "44px",
          }}
          onFocus={(e) => (e.currentTarget.style.borderColor = "#2f6b57")}
          onBlur={(e)  => (e.currentTarget.style.borderColor = "var(--border-base, #e5e7eb)")}
        />
        {searchQuery && (
          <button
            onClick={() => onSearchChange("")}
            type="button"
            aria-label="Hapus pencarian"
            className="absolute right-2 top-1/2 -translate-y-1/2 min-w-11 min-h-11 flex items-center justify-center text-slate-400 hover:text-slate-600 cursor-pointer touch-manipulation transition-colors"
            style={{
              background: "var(--bg-surface3)",
              border: "1px solid var(--border-base)",
              borderRadius: 8,
            }}
          >
            ✕
          </button>
        )}
      </div>

      {/* Filters row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3 pt-0.5">
        <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto no-scrollbar touch-pan-x pb-1 sm:pb-0">

          {/* Level */}
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-xs font-black text-slate-400 uppercase tracking-widest mr-0.5 hidden xs:block">
              LV:
            </span>
            {(["ALL", "N5", "N4", "N3"] as const).map((lvl) => {
              const active = selectedLevel === lvl;
              const accentMap = { ALL: "#0c638a", N5: "#3c741e", N4: "#0c638a", N3: "#7132a0" };
              const bottomMap = { ALL: "#08435e", N5: "#285014", N4: "#08435e", N3: "#4e2370" };
              return (
                <button
                  key={lvl}
                  onClick={() => onLevelChange(lvl)}
                  className="px-3 py-2 text-xs font-black transition-all cursor-pointer touch-manipulation min-h-11"
                  style={{
                    background: active ? accentMap[lvl] : "var(--bg-surface3, #f3f4f6)",
                    border: `2px solid ${active ? accentMap[lvl] : "var(--border-base, #e5e7eb)"}`,
                    borderBottom: `3px solid ${active ? bottomMap[lvl] : "var(--border-strong, #d1d5db)"}`,
                    borderRadius: 8,
                    color: active ? "#ffffff" : "var(--text-secondary, #6b7280)",
                  }}
                >
                  {lvl}
                </button>
              );
            })}
          </div>

          <div className="h-5 w-px bg-gray-200 shrink-0 hidden sm:block" />

          {/* Category */}
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-xs font-black text-slate-400 uppercase tracking-widest mr-0.5 hidden xs:block">
              KAT:
            </span>
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              const { accent, bottom } = CAT_ACCENT[cat] ?? { accent: "#0c638a", bottom: "#08435e" };
              return (
                <button
                  key={cat}
                  onClick={() => onCategoryChange(cat)}
                  className="px-3 py-2 text-xs font-black transition-all cursor-pointer shrink-0 touch-manipulation min-h-11"
                  style={{
                    background: active ? accent : "var(--bg-surface3, #f3f4f6)",
                    border: `2px solid ${active ? accent : "var(--border-base, #e5e7eb)"}`,
                    borderBottom: `3px solid ${active ? bottom : "var(--border-strong, #d1d5db)"}`,
                    borderRadius: 8,
                    color: active ? "#ffffff" : "var(--text-secondary, #6b7280)",
                  }}
                >
                  {CATEGORY_LABELS[cat] ?? cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Counter & Reset */}
        <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0 border-t sm:border-t-0 border-gray-100 pt-2 sm:pt-0">
          <span
            className="text-xs font-black px-3 py-1.5 rounded-full"
            style={{ background: "#d7ffb8", color: "#2a7000", border: "1px solid #58cc02" }}
          >
            {totalResults} POLA
          </span>
          {hasActiveFilters && (
            <button
              onClick={() => { onSearchChange(""); onLevelChange("ALL"); onCategoryChange("ALL"); }}
              className="rpg-btn-red px-3 py-2 text-xs touch-manipulation min-h-11 font-black"
            >
              RESET
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
