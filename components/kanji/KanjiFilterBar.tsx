"use client";

interface KanjiFilterBarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedLevel: "ALL" | "N5" | "N4" | "N3";
  onLevelChange: (lvl: "ALL" | "N5" | "N4" | "N3") => void;
  selectedType: "ALL" | "SINGLE" | "COMPOUND";
  onTypeChange: (type: "ALL" | "SINGLE" | "COMPOUND") => void;
  totalResults: number;
}

export function KanjiFilterBar({
  searchQuery, onSearchChange,
  selectedLevel, onLevelChange,
  selectedType, onTypeChange,
  totalResults,
}: KanjiFilterBarProps) {
  const hasActiveFilters = searchQuery !== "" || selectedLevel !== "ALL" || selectedType !== "ALL";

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
          placeholder="Cari Kanji, Hiragana, Romaji, atau Arti..."
          aria-label="Cari kanji"
          className="w-full pl-9 pr-10 py-3 text-xs sm:text-sm font-bold transition-all dm-text-primary"
          style={{
            background: "var(--bg-surface2, #f9fafb)",
            border: "2px solid var(--border-base, #e5e7eb)",
            borderRadius: 10,
            minHeight: "44px",
          }}
          onFocus={(e) => (e.currentTarget.style.borderColor = "#6b3f25")}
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
              const accent = accentMap[lvl];
              const bottom = bottomMap[lvl];
              return (
                <button
                  key={lvl}
                  onClick={() => onLevelChange(lvl)}
                  className="px-3 py-2 text-xs font-black transition-all cursor-pointer touch-manipulation min-h-11"
                  style={{
                    background: active ? accent : "var(--bg-surface3, #f3f4f6)",
                    border: `2px solid ${active ? accent : "var(--border-base, #e5e7eb)"}`,
                    borderBottom: `3px solid ${active ? bottom : "var(--border-strong, #d1d5db)"}`,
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

          {/* Type */}
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-xs font-black text-slate-400 uppercase tracking-widest mr-0.5 hidden xs:block">
              TIPE:
            </span>
            {([
              { id: "ALL",      label: "Semua", accent: "#0c638a", bottom: "#08435e" },
              { id: "SINGLE",   label: "1字",   accent: "#7a5a00", bottom: "#5b4100" },
              { id: "COMPOUND", label: "2+字",  accent: "#7132a0", bottom: "#4e2370" },
            ] as const).map((t) => {
              const active = selectedType === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => onTypeChange(t.id)}
                  className="px-3 py-2 text-xs font-black transition-all cursor-pointer touch-manipulation min-h-11"
                  style={{
                    background: active ? t.accent : "var(--bg-surface3, #f3f4f6)",
                    border: `2px solid ${active ? t.accent : "var(--border-base, #e5e7eb)"}`,
                    borderBottom: `3px solid ${active ? t.bottom : "var(--border-strong, #d1d5db)"}`,
                    borderRadius: 8,
                    color: active ? "#ffffff" : "var(--text-secondary, #6b7280)",
                  }}
                >
                  {t.label}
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
            {totalResults} KANJI
          </span>
          {hasActiveFilters && (
            <button
              onClick={() => { onSearchChange(""); onLevelChange("ALL"); onTypeChange("ALL"); }}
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
