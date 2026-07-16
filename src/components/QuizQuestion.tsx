"use client";

import { Question } from "@/types";
import { QuizOption } from "./QuizOption";

interface QuizQuestionProps {
  question: Question;
  selectedIndex: number | undefined;
  onSelectOption: (index: number) => void;
  disabled?: boolean;
}

export function QuizQuestion({
  question,
  selectedIndex,
  onSelectOption,
  disabled
}: QuizQuestionProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium text-gray-900">{question.text}</h3>
      <div className="space-y-3">
        {question.options.map((option, index) => (
          <QuizOption
            key={index}
            text={option}
            index={index}
            isSelected={selectedIndex === index}
            onSelect={() => onSelectOption(index)}
            disabled={disabled}
          />
        ))}
      </div>
    </div>
  );
}
