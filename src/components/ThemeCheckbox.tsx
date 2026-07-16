"use client";

import { Theme } from "@/types";
import { useProgress } from "@/hooks/useProgress";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

interface ThemeCheckboxProps {
  theme: Theme;
}

export function ThemeCheckbox({ theme }: ThemeCheckboxProps) {
  const { isThemeCompleted, toggleTheme } = useProgress();
  const isCompleted = isThemeCompleted(theme.id);

  return (
    <button
      type="button"
      onClick={() => toggleTheme(theme.id)}
      className={cn(
        "flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm transition-all",
        isCompleted
          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
          : "border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700"
      )}
    >
      <span
        className={cn(
          "flex h-5 w-5 items-center justify-center rounded-full transition-colors",
          isCompleted ? "bg-emerald-500 text-white" : "bg-slate-100 text-slate-400"
        )}
      >
        <Check className="w-3 h-3" />
      </span>
      <span className={cn(isCompleted && "line-through")}>{isCompleted ? "Completado" : "Marcar como leído"}</span>
    </button>
  );
}
