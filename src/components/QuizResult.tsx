"use client";

import { QuizAttempt } from "@/types";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface QuizResultProps {
  attempt: QuizAttempt;
  passingScore: number;
  onRetry?: () => void;
  onBack?: () => void;
}

export function QuizResult({ attempt, passingScore, onRetry, onBack }: QuizResultProps) {
  const scorePercent = Math.round(attempt.score * 100);
  const passed = attempt.passed;

  return (
    <div className="text-center space-y-6 py-8">
      {/* Score circle */}
      <div className="relative inline-flex">
        <svg className="w-32 h-32 transform -rotate-90">
          <circle
            cx="64"
            cy="64"
            r="56"
            stroke="currentColor"
            strokeWidth="12"
            fill="none"
            className="text-gray-200"
          />
          <circle
            cx="64"
            cy="64"
            r="56"
            stroke="currentColor"
            strokeWidth="12"
            fill="none"
            strokeDasharray={`${attempt.score * 351.86} 351.86`}
            className={cn(
              "transition-all duration-1000",
              passed ? "text-green-500" : "text-red-500"
            )}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={cn(
            "text-3xl font-bold",
            passed ? "text-green-600" : "text-red-600"
          )}>
            {scorePercent}%
          </span>
        </div>
      </div>

      {/* Message */}
      <div className="space-y-2">
        {passed ? (
          <>
            <h2 className="text-2xl font-bold text-green-600">¡Felicidades!</h2>
            <p className="text-gray-600">
              Has aprobado el quiz con {scorePercent}%.
              <br />
              Estás listo para continuar con el siguiente módulo.
            </p>
          </>
        ) : (
          <>
            <h2 className="text-2xl font-bold text-red-600">Sigue intentando</h2>
            <p className="text-gray-600">
              Obtuviste {scorePercent}%. Necesitas al menos {Math.round(passingScore * 100)}% para aprobar.
              <br />
              Revisa el material e intenta de nuevo.
            </p>
          </>
        )}
      </div>

      {/* Actions */}
      <div className="flex gap-4 justify-center pt-4">
        {onBack && (
          <Button variant="outline" onClick={onBack}>
            Volver al módulo
          </Button>
        )}
        {!passed && onRetry && (
          <Button variant="primary" onClick={onRetry}>
            Reintentar Quiz
          </Button>
        )}
      </div>
    </div>
  );
}
