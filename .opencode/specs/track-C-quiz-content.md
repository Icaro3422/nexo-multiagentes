# SPEC: Track C — Quiz + Content

> **Track:** C
> **Owner:** Dev-C
> **Dependencies:** Track A (específicamente `src/types/index.ts`, `src/data/`, `src/hooks/useQuiz.ts`)
> **Status:** WAIT FOR TRACK A
> **Demo Deadline:** 2026-07-15

---

## 1. Objetivo del Track

Producir el sistema de Quiz completo y el material de estudio:
- Componentes de Quiz (Question, Option, Progress, Result)
- Página de Quiz funcional (wizard de 5 preguntas)
- Página de Módulo con material de estudio
- Flujo completo: seleccionar respuestas → submit → ver resultado

**Entregable:** Usuario puede hacer quiz de 5 preguntas y ver su score.

---

## 2. Archivos a Crear/Modificar

### 2.1 Componentes de Quiz

**`src/components/QuizOption.tsx`**
```typescript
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
```

**`src/components/QuizQuestion.tsx`**
```typescript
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
```

**`src/components/QuizProgress.tsx`**
```typescript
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
```

**`src/components/QuizResult.tsx`**
```typescript
"use client";

import { QuizAttempt } from "@/types";
import { Button } from "@/components/ui/button";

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

import { cn } from "@/lib/utils";
```

### 2.2 Componente de Material de Estudio

**`src/components/StudyMaterial.tsx`**
```typescript
"use client";

import { Theme } from "@/types";

interface StudyMaterialProps {
  theme: Theme;
}

export function StudyMaterial({ theme }: StudyMaterialProps) {
  // Render HTML content safely
  // In a real app, use a sanitized HTML renderer
  return (
    <div
      className="prose prose-slate max-w-none"
      dangerouslySetInnerHTML={{ __html: theme.content }}
    />
  );
}
```

### 2.3 Páginas

**`src/app/architecture/[id]/module/[moduleId]/page.tsx`**
```typescript
"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StudyMaterial } from "@/components/StudyMaterial";
import { ThemeCheckbox } from "@/components/ThemeCheckbox";
import { getModule, getThemesByModule, getArchitecture } from "@/lib/data";
import { useProgress } from "@/hooks/useProgress";

export default function ModulePage() {
  const params = useParams();
  const { id: architectureId, moduleId } = params as { id: string; moduleId: string };

  const module = getModule(moduleId);
  const themes = getThemesByModule(moduleId);
  const architecture = getArchitecture(architectureId);
  const { isLoaded } = useProgress();

  if (!module || !architecture) {
    return (
      <main className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Módulo no encontrado</h1>
          <Link href="/">
            <Button variant="outline">Volver al inicio</Button>
          </Link>
        </div>
      </main>
    );
  }

  if (!isLoaded) {
    return (
      <main className="container mx-auto px-4 py-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/3" />
          <div className="h-64 bg-gray-200 rounded" />
        </div>
      </main>
    );
  }

  return (
    <main className="container mx-auto px-4 py-8">
      <Link href={`/architecture/${architectureId}`}>
        <Button variant="ghost" className="mb-6 -ml-2">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Volver a {architecture.name}
        </Button>
      </Link>

      <header className="mb-8">
        <h1 className="text-2xl font-bold mb-2">{module.title}</h1>
        <p className="text-gray-600">{module.description}</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Index/Sidebar */}
        <aside className="lg:col-span-1">
          <div className="sticky top-4">
            <h3 className="text-sm font-semibold text-gray-500 uppercase mb-3">
              Temas
            </h3>
            <nav className="space-y-2">
              {themes.map(theme => (
                <a
                  key={theme.id}
                  href={`#${theme.id}`}
                  className="block text-sm text-gray-700 hover:text-blue-600 py-1"
                >
                  {theme.title}
                </a>
              ))}
            </nav>
          </div>
        </aside>

        {/* Content */}
        <div className="lg:col-span-2 space-y-8">
          {themes.map(theme => (
            <section
              key={theme.id}
              id={theme.id}
              className="scroll-mt-8 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">{theme.title}</h2>
                <ThemeCheckbox theme={theme} />
              </div>
              <StudyMaterial theme={theme} />
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
```

**`src/app/architecture/[id]/module/[moduleId]/quiz/page.tsx`**
```typescript
"use client";

import { useState, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { QuizQuestion } from "@/components/QuizQuestion";
import { QuizProgress } from "@/components/QuizProgress";
import { QuizResult } from "@/components/QuizResult";
import { getModule, getQuizByModule, getQuestionsByQuiz } from "@/lib/data";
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

  const [attempt, setAttempt] = useState<QuizAttempt | null>(null);

  const handleComplete = useCallback((result: QuizAttempt) => {
    setAttempt(result);
    // Save to progress
    if (quiz) {
      const { saveQuizAttempt } = useProgress.getState?.() || {};
      // Note: In real implementation, pass saveQuizAttempt via options
    }
  }, [quiz]);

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
    quiz: quiz!,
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

  // Show result if submitted
  if (isSubmitted && attempt) {
    return (
      <main className="container mx-auto px-4 py-8 max-w-2xl">
        <QuizResult
          attempt={attempt}
          passingScore={quiz.passingScore}
          onRetry={() => {
            setAttempt(null);
            // Reset quiz state - the useQuiz hook handles this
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
```

---

## 3. Dependencias de Track A (Required)

Este track DEPENDE de que Track A haya creado:

```typescript
// src/types/index.ts
import { Question, Quiz, QuizAttempt, ... } from "@/types";

// src/data/
import { getQuizByModule, getQuestionsByQuiz, ... } from "@/lib/data";

// src/hooks/
import { useQuiz } from "@/hooks/useQuiz";
```

**Si `src/types/index.ts` y `src/hooks/useQuiz.ts` no existen, este track NO puede compilar.**

---

## 4. Orden de Implementación Interno

### Fase 1: Componentes de Quiz (pueden empezar antes de Track A)
1. Crear `src/components/QuizOption.tsx`
2. Crear `src/components/QuizQuestion.tsx`
3. Crear `src/components/QuizProgress.tsx`
4. Crear `src/components/QuizResult.tsx`

### Fase 2: Esperar/Verificar Track A
5. Verificar que `src/types/index.ts` existe
6. Verificar que `src/hooks/useQuiz.ts` existe
7. Verificar que `src/data/` tiene quizzes y questions

### Fase 3: StudyMaterial
8. Crear `src/components/StudyMaterial.tsx`

### Fase 4: Páginas
9. Crear `src/app/architecture/[id]/module/[moduleId]/page.tsx`
10. Crear `src/app/architecture/[id]/module/[moduleId]/quiz/page.tsx`

### Fase 5: Verificación
11. `npm run build` debe pasar
12. Probar flujo de quiz completo:
    - Navegar a quiz desde módulo
    - Responder 5 preguntas
    - Ver resultado con score

---

## 5. Contratos con Otros Tracks

### Importa de Track A:
- `src/types/index.ts` (LEER)
- `src/data/` functions (LLAMAR)
- `src/hooks/useQuiz.ts` (USAR)

### Compartir con Track B:
- Track B usa `ThemeCheckbox.tsx` que creas en Track B, pero este track usa el mismo
- Ambos usan `useProgress` hook

---

## 6. Criterios de Completitud

### Checkpoints Obligatorios

- [ ] `npm run build` pasa sin errores
- [ ] Navegando a `/architecture/clean/module/clean-1/quiz` muestra quiz
- [ ] Muestra "Pregunta 1 de 5"
- [ ] Click en opción la marca visualmente (borde azul, checkmark)
- [ ] Botón "Siguiente" avanza a pregunta 2
- [ ] Botón "Anterior" vuelve a pregunta 1
- [ ] Click en stepper permite ir a cualquier pregunta
- [ ] Al ser última pregunta, botón dice "Finalizar Quiz"
- [ ] Al finalizar, muestra resultado con:
  - Círculo de score animado
  - Score en porcentaje
  - Mensaje "¡Felicidades!" si >= 80%
  - Mensaje "Sigue intentando" si < 80%
  - Botón "Reintentar" (si falló)
  - Botón "Volver al módulo"

### Integration Test

1. Ir a Clean Architecture → Módulo 1
2. Marcar todos los temas como completados (o modificar localStorage manualmente)
3. Click "Hacer Quiz"
4. Responder las 5 preguntas
5. Ver resultado
6. Si falló: reintentar y ver que funciona
7. Si pasó: volver al módulo

---

## 7. Notas para Dev-C

### Quiz State Management

El hook `useQuiz` maneja todo el estado interno:
- `currentIndex` — qué pregunta estás viendo
- `answers` — tus respuestas { questionId: selectedIndex }
- `isSubmitted` — si ya mandaste el quiz

### Connecting to Progress

Para guardar el quiz en localStorage, necesitas conectar `useQuiz.onComplete` con `useProgress`:

```typescript
// En la página de quiz, puedes hacer:
const { saveQuizAttempt } = useProgress();

// Pass to useQuiz
const quiz = useQuiz({
  quiz: quizData,
  questions: questionsData,
  onComplete: (attempt) => {
    saveQuizAttempt(quiz.id, attempt.score, attempt.passed);
  }
});
```

### Dynamic Import (Optimization)

Para mejorar performance (NFR-01), considera hacer lazy load del quiz:

```typescript
// En src/app/architecture/[id]/module/[moduleId]/quiz/page.tsx
import dynamic from 'next/dynamic';

const QuizPageContent = dynamic(
  () => import('./QuizPageContent'),
  { ssr: false, loading: () => <div>Cargando quiz...</div> }
);
```

### StudyMaterial Rendering

El contenido es HTML básico. Para MVP está bien `dangerouslySetInnerHTML`. Post-demo, considerar sanitización con DOMPurify.

---

## 8. Timeline Sugerido

| Fase | Tiempo | Descripción |
|------|--------|-------------|
| Quiz Components | 25 min | 4 componentes |
| Esperar Track A | Variable | ~30 min typical |
| StudyMaterial | 10 min | Componente simple |
| Quiz Page | 20 min | Página con wizard |
| Module Page | 15 min | Página con sidebar |
| Verification | 15 min | Build + manual test |

**Total estimado: ~85 minutos (incluyendo espera)**
