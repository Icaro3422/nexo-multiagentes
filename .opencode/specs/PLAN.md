# PLAN.md — Nexo-Multiagentes Implementation Plan

> **Fecha:** 2026-07-14
> **Tech Lead:** Agent
> **Status:** READY FOR PARALLEL DEVELOPMENT
> **Demo Deadline:** 2026-07-15

---

## Overview

Este documento sirve como índice maestro para los 3 tracks de implementación paralela. Cada track es independiente y puede ser ejecutado por un developer diferente en paralelo.

---

## Dependency Graph

```
┌─────────────────────────────────────────────────────────────┐
│                        TRACK A                              │
│                   (Core/Setup - FIRST)                      │
│  • Next.js setup + TypeScript + Tailwind                    │
│  • Types compartidos (TODOS leen de aquí)                   │
│  • Datos hardcoded (architectures, modules, themes)         │
│  • Hooks base (useProgress, useQuiz)                        │
│  • Lib utils + data helpers                                 │
│  • Layout raíz + globals.css                                │
└─────────────────────────────────────────────────────────────┘
                              │
           ┌──────────────────┴──────────────────┐
           ▼                                     ▼
┌─────────────────────┐               ┌─────────────────────┐
│     TRACK B         │               │     TRACK C         │
│   (Features UI)     │               │  (Quiz + Content)   │
│                     │               │                     │
│ • UI components     │               │ • Quiz components   │
│ • Architecture*     │               │ • Quiz page         │
│   pages             │               │ • StudyMaterial     │
│ • Navigation links  │               │ • Content render    │
└─────────────────────┘               └─────────────────────┘
```

---

## Track Summary

| Track | Owner | Depends On | Duration | Deliverable |
|-------|-------|------------|----------|-------------|
| **Track A: Core/Setup** | Dev-A | Nothing | Setup | Proyecto base funcional |
| **Track B: Features UI** | Dev-B | Track A types | Features | UI funcional sin quiz |
| **Track C: Quiz + Content** | Dev-C | Track A types | Quiz flow | Quiz completo + materiales |

---

## Execution Order

### Phase 1: Track A (MUST START FIRST)

Track A establece las bases. Los otros tracks leen types de `src/types/index.ts`.

**Archivos que crea Track A:**
```
src/
├── types/index.ts              ← CONTRATO COMPARTIDO
├── data/
│   ├── architectures.ts
│   ├── modules.ts
│   ├── themes.ts
│   ├── quizzes.ts
│   └── questions.ts
├── hooks/
│   ├── useProgress.ts          ← CONTRATO COMPARTIDO
│   └── useQuiz.ts             ← CONTRATO COMPARTIDO
├── lib/
│   ├── utils.ts
│   └── data.ts
├── app/
│   ├── layout.tsx
│   ├── globals.css
│   └── page.tsx               ← skeleton/placeholder
└── package.json
```

### Phase 2: Tracks B y C (PARALLEL)

Una vez que `src/types/index.ts` existe, Tracks B y C pueden comenzar en paralelo.

**Track B crea:**
```
src/components/ui/
│   ├── card.tsx
│   ├── checkbox.tsx
│   ├── accordion.tsx
│   ├── button.tsx
│   └── progress.tsx
src/components/
├── ArchitectureCard.tsx
├── ArchitectureHeader.tsx
├── ModuleAccordion.tsx
├── ThemeCheckbox.tsx
src/app/
└── architecture/[id]/page.tsx
```

**Track C crea:**
```
src/components/
├── QuizQuestion.tsx
├── QuizOption.tsx
├── QuizProgress.tsx
├── QuizResult.tsx
├── StudyMaterial.tsx
src/app/
└── architecture/[id]/module/[moduleId]/
    ├── page.tsx
    └── quiz/page.tsx
```

---

## Shared Contracts (Interfaces)

### Tipos Compartidos (src/types/index.ts)

```typescript
// TODOS los tracks usan estos tipos
interface Architecture {
  id: string;
  name: string;
  description: string;
  complexity: "easy" | "medium" | "hard";
  modules: Module[];
}

interface Module {
  id: string;
  architectureId: string;
  title: string;
  description: string;
  order: number;
  themes: Theme[];
}

interface Theme {
  id: string;
  moduleId: string;
  title: string;
  content: string;
  order: number;
  hasQuiz: boolean;
}

interface Quiz {
  id: string;
  moduleId: string;
  questions: Question[];
  passingScore: number;
}

interface Question {
  id: string;
  quizId: string;
  text: string;
  options: string[];
  correctIndex: number;
  order: number;
}

interface ProgressStore {
  themes: Record<string, boolean>;
  quizzes: Record<string, QuizAttempt>;
}

interface QuizAttempt {
  score: number;
  passed: boolean;
  date: string;
}
```

### Hooks Contratos

**useProgress:**
```typescript
// Hook signature (Track A implementa, Track B usa)
const { progress, toggleTheme, isThemeCompleted, getModuleProgress } = useProgress();
```

**useQuiz:**
```typescript
// Hook signature (Track A implementa, Track C usa)
const { currentQuestion, selectAnswer, nextQuestion, prevQuestion, submitQuiz, score } = useQuiz(quizId);
```

---

## Integration Checkpoints

Cada track debe pasar estos checks antes de considerarse "done":

### Track A Done ✓
- [ ] `npm run build` pasa sin errores
- [ ] `npm run dev` inicia sin errores
- [ ] Tipos en `src/types/index.ts` están completos
- [ ] Datos en `src/data/` tienen contenido (al menos Clean Architecture)
- [ ] Hooks `useProgress` y `useQuiz` exportan interfaces correctas

### Track B Done ✓
- [ ] Home page muestra lista de arquitecturas
- [ ] Click en arquitectura navega a `/architecture/[id]`
- [ ] Módulos se expanden/colapsan
- [ ] Checkboxes togglean estado y guardan en localStorage
- [ ] Progreso se recalcula al marcar tema

### Track C Done ✓
- [ ] Quiz muestra 5 preguntas una a la vez
- [ ] Navegación entre preguntas funciona
- [ ] Score se calcula correctamente (80% = aprobar)
- [ ] Mensaje de aprobado/reprobado muestra
- [ ] Material de estudio renderiza contenido

### Integration Done ✓
- [ ] Navegación completa: Home → Arquitectura → Módulo → Quiz
- [ ] localStorage persiste entre páginas
- [ ] No hay conflictos de merge
- [ ] Demo funciona end-to-end

---

## Conflict Prevention

Para evitar conflictos de merge:

1. **Track A** crea/sobreescribe solo:
   - `src/types/`
   - `src/data/`
   - `src/hooks/`
   - `src/lib/`
   - `src/app/layout.tsx`
   - `src/app/globals.css`
   - `src/app/page.tsx` (skeleton)

2. **Track B** crea/sobreescribe solo:
   - `src/components/ui/`
   - `src/components/ArchitectureCard.tsx`
   - `src/components/ArchitectureHeader.tsx`
   - `src/components/ModuleAccordion.tsx`
   - `src/components/ThemeCheckbox.tsx`
   - `src/app/architecture/[id]/page.tsx`

3. **Track C** crea/sobreescribe solo:
   - `src/components/QuizQuestion.tsx`
   - `src/components/QuizOption.tsx`
   - `src/components/QuizProgress.tsx`
   - `src/components/QuizResult.tsx`
   - `src/components/StudyMaterial.tsx`
   - `src/app/architecture/[id]/module/[moduleId]/page.tsx`
   - `src/app/architecture/[id]/module/[moduleId]/quiz/page.tsx`

**NO hay overlap de archivos entre tracks.**

---

## File Listing by Track

### Track A: Core/Setup
```
src/types/index.ts
src/data/architectures.ts
src/data/modules.ts
src/data/themes.ts
src/data/quizzes.ts
src/data/questions.ts
src/hooks/useProgress.ts
src/hooks/useQuiz.ts
src/lib/utils.ts
src/lib/data.ts
src/app/layout.tsx
src/app/globals.css
src/app/page.tsx (skeleton)
tailwind.config.ts
tsconfig.json
package.json
```

### Track B: Features UI
```
src/components/ui/card.tsx
src/components/ui/checkbox.tsx
src/components/ui/accordion.tsx
src/components/ui/button.tsx
src/components/ui/progress.tsx
src/components/ArchitectureCard.tsx
src/components/ArchitectureHeader.tsx
src/components/ModuleAccordion.tsx
src/components/ThemeCheckbox.tsx
src/app/architecture/[id]/page.tsx
```

### Track C: Quiz + Content
```
src/components/QuizQuestion.tsx
src/components/QuizOption.tsx
src/components/QuizProgress.tsx
src/components/QuizResult.tsx
src/components/StudyMaterial.tsx
src/app/architecture/[id]/module/[moduleId]/page.tsx
src/app/architecture/[id]/module/[moduleId]/quiz/page.tsx
```

---

## Next Steps

1. **Dev-A** empieza Track A inmediatamente
2. **Dev-B** y **Dev-C** esperan ~30 min o verifican que `src/types/index.ts` existe
3. Mientras esperan, pueden preparar scaffolding de componentes
4. Cuando types existen, comienzan implementación real
5. Al final, integración y smoke test juntos
