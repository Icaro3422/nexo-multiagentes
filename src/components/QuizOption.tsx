"use client";

import { cn } from "@/lib/utils";

interface QuizOptionProps {
  text: string;
  index: number;
  isSelected: boolean;
  onSelect: () => void;
  disabled?: boolean;
}

const OPTION_LETTERS = ["A", "B", "C", "D"];

export function QuizOption({ text, index, isSelected, onSelect, disabled }: QuizOptionProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      disabled={disabled}
      className={cn(
        "w-full text-left p-4 rounded-lg border-2 transition-all",
        "flex items-start gap-3",
        isSelected
          ? "border-blue-500 bg-blue-50"
          : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50",
        disabled && "opacity-60 cursor-not-allowed"
      )}
    >
      <span
        className={cn(
          "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium",
          isSelected ? "bg-blue-500 text-white" : "bg-gray-100 text-gray-600"
        )}
      >
        {OPTION_LETTERS[index]}
      </span>
      <span className="flex-1 pt-1">{text}</span>
      {isSelected && (
        <svg
          className="flex-shrink-0 w-5 h-5 text-blue-500 mt-1"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path
            fillRule="evenodd"
            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
            clipRule="evenodd"
          />
        </svg>
      )}
    </button>
  );
}
