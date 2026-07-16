"use client";

import { cn } from "@/lib/utils";

interface QuizProgressProps {
  current: number; // 0-indexed
  total: number;
  onGoTo?: (index: number) => void;
}

export function QuizProgress({ current, total, onGoTo }: QuizProgressProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-500">Pregunta {current + 1} de {total}</span>
        <span className="font-medium">{Math.round(((current + 1) / total) * 100)}%</span>
      </div>
      <div className="flex gap-2">
        {Array.from({ length: total }).map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => onGoTo?.(index)}
            className={cn(
              "flex-1 h-2 rounded-full transition-colors",
              index === current
                ? "bg-blue-600"
                : index < current
                ? "bg-blue-300"
                : "bg-gray-200",
              onGoTo ? "cursor-pointer hover:bg-blue-400" : "cursor-default"
            )}
          />
        ))}
      </div>
    </div>
  );
}
