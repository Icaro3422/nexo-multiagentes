# SPEC: Track A — Core/Setup

> **Track:** A
> **Owner:** Dev-A
> **Dependencies:** Ninguna (DEBE COMPLETARSE PRIMERO)
> **Status:** READY TO START
> **Demo Deadline:** 2026-07-15

---

## 1. Objetivo del Track

Producir la base del proyecto:
- Next.js 16 + TypeScript + Tailwind configurados
- Tipos TypeScript compartidos (contrato para Tracks B y C)
- Datos hardcoded (architectures, modules, themes, quizzes, questions)
- Hooks base (`useProgress`, `useQuiz`) con interfaces definidas
- Layout raíz y estilos globales
- Helper functions en `lib/`

**Entregable:** Proyecto base que compila (`npm run build`) y tiene datos mínimos.

---

## 2. Archivos a Crear/Modificar

### 2.1 Tipos Compartidos (CONTRATO)

**`src/types/index.ts`** — Este archivo es LEÍDO por Track B y C. No modificar después de crear.

```typescript
// === ENTIDADES ===

export type Complexity = "easy" | "medium" | "hard";

export interface Architecture {
  id: string;
  name: string;
  description: string;
  complexity: Complexity;
  modules: Module[];
}

export interface Module {
  id: string;
  architectureId: string;
  title: string;
  description: string;
  order: number;
  themes: Theme[];
}

export interface Theme {
  id: string;
  moduleId: string;
  title: string;
  content: string;
  order: number;
  hasQuiz: boolean;
}

export interface Quiz {
  id: string;
  moduleId: string;
  questions: Question[];
  passingScore: number; // 0.8
}

export interface Question {
  id: string;
  quizId: string;
  text: string;
  options: string[];
  correctIndex: number;
  order: number;
}

export interface ProgressStore {
  themes: Record<string, boolean>;
  quizzes: Record<string, QuizAttempt>;
}

export interface QuizAttempt {
  score: number; // 0.0 - 1.0
  passed: boolean;
  date: string; // ISO timestamp
}
```

### 2.2 Datos Hardcoded (MVP Content)

**`src/data/architectures.ts`**
```typescript
import { Architecture } from "@/types";

export const architectures: Architecture[] = [
  {
    id: "clean",
    name: "Clean Architecture",
    description: "Separación en capas independientes con dependencias apuntando hacia el centro.",
    complexity: "medium",
    modules: [] // se llena desde modules.ts
  }
  // Las otras 3 arquitecturas se agregan post-demo
];
```

**`src/data/modules.ts`**
```typescript
import { Module } from "@/types";

export const modules: Module[] = [
  {
    id: "clean-1",
    architectureId: "clean",
    title: "Introducción a Clean Architecture",
    description: "Conceptos básicos y estructura de capas.",
    order: 1,
    themes: []
  },
  {
    id: "clean-2",
    architectureId: "clean",
    title: "Capas de Detalle",
    description: "Entities, Use Cases, y detalles de implementación.",
    order: 2,
    themes: []
  }
];
```

**`src/data/themes.ts`**
```typescript
import { Theme } from "@/types";

export const themes: Theme[] = [
  {
    id: "clean-1-1",
    moduleId: "clean-1",
    title: "¿Qué es Clean Architecture?",
    content: "<p>Clean Architecture es...</p>", // HTML básico
    order: 1,
    hasQuiz: true
  },
  {
    id: "clean-1-2",
    moduleId: "clean-1",
    title: "Capas y dependencias",
    content: "<p>Las capas son...</p>",
    order: 2,
    hasQuiz: true
  },
  {
    id: "clean-2-1",
    moduleId: "clean-2",
    title: "Entities",
    content: "<p>Las entities son...</p>",
    order: 1,
    hasQuiz: true
  },
  {
    id: "clean-2-2",
    moduleId: "clean-2",
    title: "Use Cases",
    content: "<p>Los use cases son...</p>",
    order: 2,
    hasQuiz: true
  }
];
```

**`src/data/quizzes.ts`**
```typescript
import { Quiz } from "@/types";

export const quizzes: Quiz[] = [
  {
    id: "clean-1-quiz",
    moduleId: "clean-1",
    questions: [], // se llena desde questions.ts
    passingScore: 0.8
  },
  {
    id: "clean-2-quiz",
    moduleId: "clean-2",
    questions: [],
    passingScore: 0.8
  }
];
```

**`src/data/questions.ts`**
```typescript
import { Question } from "@/types";

export const questions: Question[] = [
  // Quiz clean-1
  {
    id: "clean-1-q1",
    quizId: "clean-1-quiz",
    text: "¿Cuál es el objetivo principal de Clean Architecture?",
    options: [
      "Aumentar la velocidad de compilación",
      "Separar responsabilidades en capas independientes",
      "Reducir el número de archivos",
      "Evitar usar interfaces"
    ],
    correctIndex: 1,
    order: 1
  },
  {
    id: "clean-1-q2",
    quizId: "clean-1-quiz",
    text: "¿Hacia dónde apuntan las dependencias en Clean Architecture?",
    options: [
      "Hacia afuera",
      "Hacia la capa de datos",
      "Hacia el centro (capas internas)",
      "Hacia cualquier capa"
    ],
    correctIndex: 2,
    order: 2
  },
  {
    id: "clean-1-q3",
    quizId: "clean-1-quiz",
    text: "¿Cuántas capas principales tiene Clean Architecture?",
    options: [
      "2",
      "3",
      "4 o más",
      "1 sola"
    ],
    correctIndex: 2,
    order: 3
  },
  {
    id: "clean-1-q4",
    quizId: "clean-1-quiz",
    text: "¿Qué capa contiene las reglas de negocio puras?",
    options: [
      "Frameworks & Drivers",
      "Interface Adapters",
      "Application Business Rules",
      "Entities"
    ],
    correctIndex: 3,
    order: 4
  },
  {
    id: "clean-1-q5",
    quizId: "clean-1-quiz",
    text: "¿Cuál es una ventaja de Clean Architecture?",
    options: [
      "Código más difícil de testear",
      "Alta cohesión y bajo acoplamiento",
      "Todo en un solo archivo",
      "No necesita pruebas"
    ],
    correctIndex: 1,
    order: 5
  },
  // Quiz clean-2
  {
    id: "clean-2-q1",
    quizId: "clean-2-quiz",
    text: "¿Qué son las Entities en Clean Architecture?",
    options: [
      "Clases de base de datos",
      "Objetos que contienen reglas de negocio críticas",
      "Controladores de UI",
      "Funciones auxiliares"
    ],
    correctIndex: 1,
    order: 1
  },
  {
    id: "clean-2-q2",
    quizId: "clean-2-quiz",
    text: "¿Qué son los Use Cases?",
    options: [
      "Representaciones de la base de datos",
      "Casos de prueba automatizados",
      "Aplicadores de reglas de negocio específicas",
      "Componentes visuales"
    ],
    correctIndex: 2,
    order: 2
  },
  {
    id: "clean-2-q3",
    quizId: "clean-2-quiz",
    text: "¿Por qué las entities no deben depender de frameworks?",
    options: [
      "Porque son muy grandes",
      "Porque deben ser reemplazables",
      "Porque los frameworks son más importantes",
      "No hay razón técnica"
    ],
    correctIndex: 1,
    order: 3
  },
  {
    id: "clean-2-q4",
    quizId: "clean-2-quiz",
    text: "¿Cuál es la responsabilidad del Repository?",
    options: [
      "Ejecutar reglas de negocio",
      "Definir la base de datos",
      "Abstraer el acceso a datos",
      "Renderizar componentes"
    ],
    correctIndex: 2,
    order: 4
  },
  {
    id: "clean-2-q5",
    quizId: "clean-2-quiz",
    text: "¿Cómo se logra la independencia de la UI?",
    options: [
      "Usando muchos eventos",
      "Creando capas muy gruesas",
      "Separando la UI en una capa exterior",
      "Eliminando las interfaces"
    ],
    correctIndex: 2,
    order: 5
  }
];
```

### 2.3 Hooks

**`src/hooks/useProgress.ts`**
```typescript
"use client";

import { useState, useEffect, useCallback } from "react";
import { ProgressStore } from "@/types";

const STORAGE_KEY = "nexo_progress";

const defaultProgress: ProgressStore = {
  themes: {},
  quizzes: {}
};

export function useProgress() {
  const [progress, setProgress] = useState<ProgressStore>(defaultProgress);
  const [isLoaded, setIsLoaded] = useState(false);

  // Cargar desde localStorage al iniciar
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setProgress(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Error loading progress:", e);
    }
    setIsLoaded(true);
  }, []);

  // Guardar en localStorage cada vez que cambia
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
      } catch (e) {
        console.error("Error saving progress:", e);
      }
    }
  }, [progress, isLoaded]);

  const toggleTheme = useCallback((themeId: string) => {
    setProgress(prev => ({
      ...prev,
      themes: {
        ...prev.themes,
        [themeId]: !prev.themes[themeId]
      }
    }));
  }, []);

  const isThemeCompleted = useCallback((themeId: string): boolean => {
    return progress.themes[themeId] === true;
  }, [progress.themes]);

  const getModuleProgress = useCallback((moduleId: string, themeIds: string[]): number => {
    if (themeIds.length === 0) return 0;
    const completed = themeIds.filter(id => progress.themes[id] === true).length;
    return Math.round((completed / themeIds.length) * 100);
  }, [progress.themes]);

  const saveQuizAttempt = useCallback((quizId: string, score: number, passed: boolean) => {
    setProgress(prev => ({
      ...prev,
      quizzes: {
        ...prev.quizzes,
        [quizId]: { score, passed, date: new Date().toISOString() }
      }
    }));
  }, []);

  const getQuizAttempt = useCallback((quizId: string): ProgressStore["quizzes"][string] | undefined => {
    return progress.quizzes[quizId];
  }, [progress.quizzes]);

  return {
    progress,
    isLoaded,
    toggleTheme,
    isThemeCompleted,
    getModuleProgress,
    saveQuizAttempt,
    getQuizAttempt
  };
}
```

**`src/hooks/useQuiz.ts`**
```typescript
"use client";

import { useState, useCallback, useMemo } from "react";
import { Quiz, Question, QuizAttempt } from "@/types";

interface UseQuizOptions {
  quiz: Quiz;
  questions: Question[];
  onComplete?: (attempt: QuizAttempt) => void;
}

export function useQuiz({ quiz, questions, onComplete }: UseQuizOptions) {
  const sortedQuestions = useMemo(
    () => [...questions].sort((a, b) => a.order - b.order),
    [questions]
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const currentQuestion = sortedQuestions[currentIndex];
  const totalQuestions = sortedQuestions.length;
  const isLastQuestion = currentIndex === totalQuestions - 1;
  const isFirstQuestion = currentIndex === 0;

  const selectAnswer = useCallback((questionId: string, optionIndex: number) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: optionIndex
    }));
  }, []);

  const nextQuestion = useCallback(() => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  }, [currentIndex, totalQuestions]);

  const prevQuestion = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  }, [currentIndex]);

  const goToQuestion = useCallback((index: number) => {
    if (index >= 0 && index < totalQuestions) {
      setCurrentIndex(index);
    }
  }, [totalQuestions]);

  const calculateScore = useCallback((): number => {
    let correct = 0;
    sortedQuestions.forEach(q => {
      if (answers[q.id] === q.correctIndex) {
        correct++;
      }
    });
    return correct / totalQuestions;
  }, [answers, sortedQuestions, totalQuestions]);

  const submitQuiz = useCallback(() => {
    const score = calculateScore();
    const passed = score >= quiz.passingScore;
    const attempt: QuizAttempt = {
      score,
      passed,
      date: new Date().toISOString()
    };
    setIsSubmitted(true);
    onComplete?.(attempt);
    return attempt;
  }, [calculateScore, quiz.passingScore, onComplete]);

  const isAnswerSelected = useCallback((questionId: string): boolean => {
    return answers[questionId] !== undefined;
  }, [answers]);

  const getSelectedAnswer = useCallback((questionId: string): number | undefined => {
    return answers[questionId];
  }, [answers]);

  return {
    currentQuestion,
    currentIndex,
    totalQuestions,
    answers,
    isSubmitted,
    isFirstQuestion,
    isLastQuestion,
    selectAnswer,
    nextQuestion,
    prevQuestion,
    goToQuestion,
    submitQuiz,
    calculateScore,
    isAnswerSelected,
    getSelectedAnswer
  };
}
```

### 2.4 Utils y Data Helpers

**`src/lib/utils.ts`**
```typescript
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPercentage(value: number): string {
  return `${Math.round(value)}%`;
}
```

**`src/lib/data.ts`**
```typescript
import { Architecture, Module, Theme, Quiz, Question } from "@/types";
import { architectures } from "@/data/architectures";
import { modules } from "@/data/modules";
import { themes } from "@/data/themes";
import { quizzes } from "@/data/quizzes";
import { questions } from "@/data/questions";

export function getArchitecture(id: string): Architecture | undefined {
  return architectures.find(a => a.id === id);
}

export function getArchitectures(): Architecture[] {
  return architectures;
}

export function getModulesByArchitecture(architectureId: string): Module[] {
  return modules
    .filter(m => m.architectureId === architectureId)
    .sort((a, b) => a.order - b.order);
}

export function getModule(id: string): Module | undefined {
  return modules.find(m => m.id === id);
}

export function getThemesByModule(moduleId: string): Theme[] {
  return themes
    .filter(t => t.moduleId === moduleId)
    .sort((a, b) => a.order - b.order);
}

export function getTheme(id: string): Theme | undefined {
  return themes.find(t => t.id === id);
}

export function getQuizByModule(moduleId: string): Quiz | undefined {
  return quizzes.find(q => q.moduleId === moduleId);
}

export function getQuestionsByQuiz(quizId: string): Question[] {
  return questions
    .filter(q => q.quizId === quizId)
    .sort((a, b) => a.order - b.order);
}

export function getThemeIdsByModule(moduleId: string): string[] {
  return getThemesByModule(moduleId).map(t => t.id);
}
```

### 2.5 App Shell

**`src/app/layout.tsx`**
```typescript
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nexo Multiagentes - Arquitecturas de Software",
  description: "Plataforma educativa para aprender arquitecturas de software",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-gray-50">{children}</body>
    </html>
  );
}
```

**`src/app/globals.css`**
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --foreground-rgb: 0, 0, 0;
  --background-start-rgb: 249, 250, 251;
  --background-end-rgb: 255, 255, 255;
}

body {
  color: rgb(var(--foreground-rgb));
  background: linear-gradient(
      to bottom,
      transparent,
      rgb(var(--background-end-rgb))
    )
    rgb(var(--background-start-rgb));
}
```

**`src/app/page.tsx`** — Skeleton placeholder (Track B reemplazará)
```typescript
export default function HomePage() {
  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-4">Nexo Multiagentes</h1>
      <p className="text-gray-600">Cargando arquitecturas...</p>
      {/* Track B reemplazará este contenido */}
    </main>
  );
}
```

### 2.6 Config Files

**`package.json`** (verificar que existe con dependencias correctas)
```json
{
  "name": "nexo-multiagentes",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "next": "^16.0.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "clsx": "^2.1.0",
    "tailwind-merge": "^2.3.0"
  },
  "devDependencies": {
    "typescript": "^5.4.0",
    "@types/react": "^19.0.0",
    "@types/node": "^20.0.0",
    "tailwindcss": "^4.0.0",
    "eslint": "^9.0.0",
    "@eslint/eslintrc": "^3.0.0"
  }
}
```

**`tsconfig.json`**
```json
{
  "compilerOptions": {
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

**`tailwind.config.ts`**
```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};

export default config;
```

**`next.config.ts`**
```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
};

export default nextConfig;
```

---

## 3. Orden de Implementación Interno

1. **Crear estructura de carpetas** (`mkdir -p src/{types,data,hooks,lib,app}`)
2. **Crear `src/types/index.ts`** (contrato primero)
3. **Crear datos en `src/data/`** (5 archivos)
4. **Crear `src/lib/utils.ts`** y `src/lib/data.ts`
5. **Crear hooks: `useProgress.ts`** y `useQuiz.ts`
6. **Crear `src/app/layout.tsx`**, `globals.css`, `page.tsx`
7. **Verificar/crear config files** (`package.json`, `tsconfig.json`, `tailwind.config.ts`, `next.config.ts`)
8. **Ejecutar `npm install`**
9. **Ejecutar `npm run build`** — debe pasar sin errores
10. **Ejecutar `npm run dev`** — debe iniciar sin errores

---

## 4. Criterios de Completitud

### Checkpoints Obligatorios

- [ ] `src/types/index.ts` existe y exporta todos los tipos
- [ ] `src/data/` tiene 5 archivos con datos mínimos (al menos Clean Architecture con 2 módulos y 4 temas)
- [ ] `src/hooks/useProgress.ts` exporta `useProgress()` con todas las funciones
- [ ] `src/hooks/useQuiz.ts` exporta `useQuiz()` con todas las funciones
- [ ] `src/lib/data.ts` exporta helper functions (`getArchitecture`, `getModulesByArchitecture`, etc.)
- [ ] `npm install` ejecuta sin errores
- [ ] `npm run build` pasa sin errores TypeScript
- [ ] `npm run dev` inicia y la página carga en `localhost:3000`

### Smoke Test Manual

1. Abrir `localhost:3000`
2. Verificar que no hay errores en consola
3. Verificar que muestra "Cargando arquitecturas..." o similar

---

## 5. Notas para Dev-A

- **NO crear componentes de UI** (van en Track B)
- **NO crear páginas de quiz** (van en Track C)
- **SÍ incluir 10 preguntas** (5 por quiz) — son contenido de demo
- **Mantener tipos simples** — Track B y C dependen de ellos
- **Usar `@/` path alias** — ya configurado en tsconfig

---

## 6. Timeline Sugerido

| Fase | Tiempo | Descripción |
|------|--------|-------------|
| Setup | 10 min | Crear carpetas, configs, npm install |
| Types + Data | 15 min | Tipos, 5 archivos de datos, lib |
| Hooks | 15 min | useProgress, useQuiz |
| App Shell | 10 min | layout, globals, page skeleton |
| Verification | 10 min | Build, dev server, smoke test |

**Total estimado: ~60 minutos**
