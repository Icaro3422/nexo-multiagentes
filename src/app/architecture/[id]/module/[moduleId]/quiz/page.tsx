"use client";

import { useState, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, LockKeyhole } from "lucide-react";
import { Button } from "@/components/ui/button";
import { QuizQuestion } from "@/components/QuizQuestion";
import { QuizProgress } from "@/components/QuizProgress";
import { QuizResult } from "@/components/QuizResult";
import { getModule, getQuizByModule, getQuestionsByQuiz, getThemesByModule } from "@/lib/data";
import { useQuiz } from "@/hooks/useQuiz";
import { useProgress } from "@/hooks/useProgress";
import { QuizAttempt } from "@/types";

export default function QuizPage() {
  const params = useParams();
  const router = useRouter();
  const { id: architectureId, moduleId } = params as { id: string; moduleId: string };

  const module = getModule(moduleId);
  const quiz = getQuizByModule(moduleId);
  const questions = quiz ? getQuestionsByQuiz(quiz.id) : [];
  const themes = getThemesByModule(moduleId);
  const { saveQuizAttempt, getModuleProgress, isLoaded } = useProgress();
  const moduleProgress = getModuleProgress(moduleId, themes.map(theme => theme.id));
  const canTakeQuiz = isLoaded && moduleProgress === 100;

  const [attempt, setAttempt] = useState<QuizAttempt | null>(null);

  const handleComplete = useCallback((result: QuizAttempt) => {
    setAttempt(result);
    if (quiz) {
      saveQuizAttempt(quiz.id, result.score, result.passed);
    }
  }, [quiz, saveQuizAttempt]);

  const {
    currentQuestion,
    currentIndex,
    totalQuestions,
    isSubmitted,
    isFirstQuestion,
    isLastQuestion,
    selectAnswer,
    nextQuestion,
    prevQuestion,
    goToQuestion,
    submitQuiz,
    getSelectedAnswer
  } = useQuiz({
    quiz: quiz ?? { id: "missing", moduleId, questions: [], passingScore: 0.8 },
    questions,
    onComplete: handleComplete
  });

  if (!module || !quiz) {
    return (
      <main className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Quiz no encontrado</h1>
          <Link href={`/architecture/${architectureId}/module/${moduleId}`}>
            <Button variant="outline">Volver al módulo</Button>
          </Link>
        </div>
      </main>
    );
  }

  if (questions.length === 0) {
    return (
      <main className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Cargando quiz...</h1>
        </div>
      </main>
    );
  }

  if (!canTakeQuiz) {
    return (
      <main className="container mx-auto max-w-2xl px-4 py-8">
        <Link href={`/architecture/${architectureId}/module/${moduleId}`}>
          <Button variant="ghost" className="-ml-2 mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Volver al módulo
          </Button>
        </Link>
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <LockKeyhole className="mx-auto h-10 w-10 text-blue-600" />
          <h1 className="mt-4 text-2xl font-bold text-slate-950">Quiz bloqueado</h1>
          <p className="mt-3 text-slate-600">
            Completa todos los temas del módulo antes de presentar el quiz.
          </p>
          <Link href={`/architecture/${architectureId}/module/${moduleId}`}>
            <Button className="mt-6">Completar temas</Button>
          </Link>
        </div>
      </main>
    );
  }

  // Show result if submitted
  if (isSubmitted && attempt) {
    return (
      <main className="container mx-auto px-4 py-8 max-w-2xl">
        <QuizResult
          attempt={attempt}
          passingScore={quiz.passingScore}
          onRetry={() => {
            setAttempt(null);
            window.location.reload();
          }}
          onBack={() => router.push(`/architecture/${architectureId}/module/${moduleId}`)}
        />
      </main>
    );
  }

  return (
    <main className="container mx-auto px-4 py-8 max-w-2xl">
      {/* Header */}
      <div className="mb-8">
        <Link href={`/architecture/${architectureId}/module/${moduleId}`}>
          <Button variant="ghost" className="-ml-2 mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Volver al módulo
          </Button>
        </Link>
        <h1 className="text-2xl font-bold">Quiz: {module.title}</h1>
      </div>

      {/* Progress */}
      <div className="mb-8">
        <QuizProgress
          current={currentIndex}
          total={totalQuestions}
          onGoTo={goToQuestion}
        />
      </div>

      {/* Question */}
      <div className="bg-white rounded-xl border p-6 shadow-sm">
        <QuizQuestion
          question={currentQuestion}
          selectedIndex={getSelectedAnswer(currentQuestion.id)}
          onSelectOption={(index) => selectAnswer(currentQuestion.id, index)}
        />
      </div>

      {/* Navigation */}
      <div className="flex justify-between mt-6">
        <Button
          variant="outline"
          onClick={prevQuestion}
          disabled={isFirstQuestion}
        >
          Anterior
        </Button>

        {isLastQuestion ? (
          <Button
            variant="primary"
            onClick={submitQuiz}
          >
            Finalizar Quiz
          </Button>
        ) : (
          <Button
            variant="primary"
            onClick={nextQuestion}
          >
            Siguiente
          </Button>
        )}
      </div>
    </main>
  );
}
