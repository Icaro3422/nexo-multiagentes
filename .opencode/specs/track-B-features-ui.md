# SPEC: Track B — Features UI

> **Track:** B
> **Owner:** Dev-B
> **Dependencies:** Track A (específicamente `src/types/index.ts`, `src/data/`, `src/hooks/`)
> **Status:** WAIT FOR TRACK A TYPES
> **Demo Deadline:** 2026-07-15

---

## 1. Objetivo del Track

Producir toda la UI funcional EXCEPTO el quiz:
- Componentes UI base (card, checkbox, accordion, button, progress)
- Página home (lista de arquitecturas)
- Página de detalle de arquitectura (módulos + temas chekeables)
- Navegación funcional entre páginas
- Integración con `useProgress` hook

**Entregable:** Usuario puede navegar por arquitecturas, ver módulos, y marcar temas como completados.

---

## 2. Archivos a Crear/Modificar

### 2.1 Componentes UI Base

**`src/components/ui/card.tsx`**
```typescript
import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "outlined";
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = "default", ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-lg",
          variant === "default" && "bg-white shadow-sm border border-gray-200",
          variant === "outlined" && "border border-gray-300 bg-transparent",
          className
        )}
        {...props}
      />
    );
  }
);

Card.displayName = "Card";

export const CardHeader = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-4 pb-2", className)} {...props} />
));

CardHeader.displayName = "CardHeader";

export const CardContent = forwardRef<
  HTMLDivElement,
  HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn("p-4 pt-0", className)} {...props} />
));

CardContent.displayName = "CardContent";

export const CardTitle = forwardRef<
  HTMLHeadingElement,
  HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn("text-lg font-semibold leading-none tracking-tight", className)}
    {...props}
  />
));

CardTitle.displayName = "CardTitle";

export const CardDescription = forwardRef<
  HTMLParagraphElement,
  HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p ref={ref} className={cn("text-sm text-gray-500", className)} {...props} />
));

CardDescription.displayName = "CardDescription";
```

**`src/components/ui/checkbox.tsx`**
```typescript
"use client";

import { cn } from "@/lib/utils";
import { HTMLAttributes, forwardRef, InputHTMLAttributes } from "react";

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
  description?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, description, id, ...props }, ref) => {
    const checkboxId = id || `checkbox-${Math.random().toString(36).substr(2, 9)}`;

    return (
      <div className={cn("flex items-start space-x-3", className)}>
        <input
          ref={ref}
          type="checkbox"
          id={checkboxId}
          className="mt-1 h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
          {...props}
        />
        {(label || description) && (
          <div className="flex-1">
            {label && (
              <label
                htmlFor={checkboxId}
                className={cn(
                  "text-sm font-medium cursor-pointer",
                  props.checked && "line-through text-gray-500"
                )}
              >
                {label}
              </label>
            )}
            {description && (
              <p className="text-xs text-gray-500">{description}</p>
            )}
          </div>
        )}
      </div>
    );
  }
);

Checkbox.displayName = "Checkbox";
```

**`src/components/ui/accordion.tsx`**
```typescript
"use client";

import { cn } from "@/lib/utils";
import { createContext, useContext, useState, ReactNode } from "react";

interface AccordionContextValue {
  openItem: string | null;
  setOpenItem: (id: string | null) => void;
}

const AccordionContext = createContext<AccordionContextValue | undefined>(
  undefined
);

interface AccordionProps {
  children: ReactNode;
  type?: "single" | "multiple";
  defaultOpen?: string;
}

export function Accordion({ children, type = "single", defaultOpen }: AccordionProps) {
  const [openItem, setOpenItem] = useState<string | null>(defaultOpen || null);

  return (
    <AccordionContext.Provider value={{ openItem, setOpenItem }}>
      <div className={cn("space-y-2")}>{children}</div>
    </AccordionContext.Provider>
  );
}

interface AccordionItemProps {
  value: string;
  children: ReactNode;
}

export function AccordionItem({ value, children }: AccordionItemProps) {
  const context = useContext(AccordionContext);
  if (!context) throw new Error("AccordionItem must be used within Accordion");

  const isOpen = context.openItem === value;

  return (
    <div className={cn("border rounded-lg", isOpen ? "border-blue-200" : "border-gray-200")}>
      {children}
    </div>
  );
}

interface AccordionTriggerProps {
  value: string;
  children: ReactNode;
  className?: string;
}

export function AccordionTrigger({ value, children, className }: AccordionTriggerProps) {
  const context = useContext(AccordionContext);
  if (!context) throw new Error("AccordionTrigger must be used within Accordion");

  const isOpen = context.openItem === value;

  return (
    <button
      type="button"
      onClick={() => context.setOpenItem(isOpen ? null : value)}
      className={cn(
        "w-full flex items-center justify-between p-4 text-left",
        "hover:bg-gray-50 transition-colors",
        className
      )}
      aria-expanded={isOpen}
    >
      <span className="font-medium">{children}</span>
      <svg
        className={cn(
          "h-5 w-5 text-gray-500 transition-transform duration-200",
          isOpen && "rotate-180"
        )}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    </button>
  );
}

interface AccordionContentProps {
  value: string;
  children: ReactNode;
  className?: string;
}

export function AccordionContent({ value, children, className }: AccordionContentProps) {
  const context = useContext(AccordionContext);
  if (!context) throw new Error("AccordionContent must be used within Accordion");

  const isOpen = context.openItem === value;

  if (!isOpen) return null;

  return (
    <div className={cn("p-4 pt-0 border-t border-gray-100", className)}>
      {children}
    </div>
  );
}
```

**`src/components/ui/button.tsx`**
```typescript
import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost" | "primary";
  size?: "sm" | "md" | "lg";
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-lg font-medium transition-colors",
          "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2",
          "disabled:opacity-50 disabled:pointer-events-none",
          // Variants
          variant === "default" && "bg-gray-100 text-gray-900 hover:bg-gray-200",
          variant === "primary" && "bg-blue-600 text-white hover:bg-blue-700",
          variant === "outline" && "border border-gray-300 bg-transparent hover:bg-gray-50",
          variant === "ghost" && "bg-transparent hover:bg-gray-100",
          // Sizes
          size === "sm" && "px-3 py-1.5 text-sm",
          size === "md" && "px-4 py-2 text-sm",
          size === "lg" && "px-6 py-3 text-base",
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
```

**`src/components/ui/progress.tsx`**
```typescript
import { cn } from "@/lib/utils";

interface ProgressProps {
  value: number; // 0-100
  className?: string;
  showLabel?: boolean;
}

export function Progress({ value, className, showLabel = false }: ProgressProps) {
  const clampedValue = Math.min(100, Math.max(0, value));

  return (
    <div className={cn("space-y-1", className)}>
      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full bg-blue-600 transition-all duration-300 ease-out"
          style={{ width: `${clampedValue}%` }}
        />
      </div>
      {showLabel && (
        <span className="text-xs text-gray-500">{Math.round(clampedValue)}%</span>
      )}
    </div>
  );
}
```

### 2.2 Componentes de Negocio

**`src/components/ArchitectureCard.tsx`**
```typescript
"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Architecture } from "@/types";
import { useProgress } from "@/hooks/useProgress";
import { getModulesByArchitecture, getThemesByModule, getThemeIdsByModule } from "@/lib/data";

interface ArchitectureCardProps {
  architecture: Architecture;
}

const COMPLEXITY_LABELS = {
  easy: "Fácil",
  medium: "Media",
  hard: "Difícil"
};

const COMPLEXITY_COLORS = {
  easy: "bg-green-100 text-green-800",
  medium: "bg-yellow-100 text-yellow-800",
  hard: "bg-red-100 text-red-800"
};

export function ArchitectureCard({ architecture }: ArchitectureCardProps) {
  const { getModuleProgress } = useProgress();

  // Calcular progreso general de la arquitectura
  const modules = getModulesByArchitecture(architecture.id);
  const allThemeIds: string[] = [];
  modules.forEach(m => {
    allThemeIds.push(...getThemeIdsByModule(m.id));
  });
  const overallProgress = getModuleProgress(architecture.id, allThemeIds);

  return (
    <Link href={`/architecture/${architecture.id}`}>
      <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
        <CardHeader>
          <div className="flex items-start justify-between">
            <CardTitle>{architecture.name}</CardTitle>
            <span
              className={cn(
                "text-xs font-medium px-2 py-1 rounded-full",
                COMPLEXITY_COLORS[architecture.complexity]
              )}
            >
              {COMPLEXITY_LABELS[architecture.complexity]}
            </span>
          </div>
          <CardDescription className="line-clamp-2">
            {architecture.description}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Progreso</span>
              <span className="font-medium">{overallProgress}%</span>
            </div>
            <Progress value={overallProgress} />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

// Need to import cn
import { cn } from "@/lib/utils";
```

**`src/components/ArchitectureHeader.tsx`**
```typescript
import { Architecture } from "@/types";

interface ArchitectureHeaderProps {
  architecture: Architecture;
}

const COMPLEXITY_LABELS = {
  easy: "Fácil",
  medium: "Media",
  hard: "Difícil"
};

const COMPLEXITY_COLORS = {
  easy: "bg-green-100 text-green-800",
  medium: "bg-yellow-100 text-yellow-800",
  hard: "bg-red-100 text-red-800"
};

export function ArchitectureHeader({ architecture }: ArchitectureHeaderProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <h1 className="text-3xl font-bold">{architecture.name}</h1>
        <span
          className={cn(
            "text-sm font-medium px-3 py-1 rounded-full",
            COMPLEXITY_COLORS[architecture.complexity]
          )}
        >
          {COMPLEXITY_LABELS[architecture.complexity]}
        </span>
      </div>
      <p className="text-lg text-gray-600">{architecture.description}</p>
    </div>
  );
}

import { cn } from "@/lib/utils";
```

**`src/components/ModuleAccordion.tsx`**
```typescript
"use client";

import { Module } from "@/types";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { ThemeCheckbox } from "@/components/ThemeCheckbox";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useProgress } from "@/hooks/useProgress";
import { getThemesByModule, getQuizByModule } from "@/lib/data";

interface ModuleAccordionProps {
  modules: Module[];
  architectureId: string;
}

export function ModuleAccordion({ modules, architectureId }: ModuleAccordionProps) {
  const { getModuleProgress, isLoaded } = useProgress();

  if (!isLoaded) {
    return <div className="animate-pulse h-32 bg-gray-200 rounded-lg" />;
  }

  return (
    <Accordion type="single" defaultOpen={modules[0]?.id}>
      {modules.map(module => {
        const themes = getThemesByModule(module.id);
        const themeIds = themes.map(t => t.id);
        const progress = getModuleProgress(module.id, themeIds);
        const quiz = getQuizByModule(module.id);
        const allThemesCompleted = themes.every(t => t.hasQuiz === false || true); // TODO: check actual completion
        const quizPath = `/architecture/${architectureId}/module/${module.id}/quiz`;

        return (
          <AccordionItem key={module.id} value={module.id}>
            <AccordionTrigger value={module.id}>
              <div className="flex items-center gap-4">
                <span className="font-medium">{module.title}</span>
                <span className="text-sm text-gray-500">
                  {themes.filter(t => t.hasQuiz).length} temas
                </span>
              </div>
            </AccordionTrigger>
            <AccordionContent value={module.id}>
              <div className="space-y-4">
                <p className="text-sm text-gray-600">{module.description}</p>

                {/* Progress bar */}
                <div className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Progreso del módulo</span>
                    <span className="font-medium">{progress}%</span>
                  </div>
                  <Progress value={progress} />
                </div>

                {/* Themes */}
                <div className="space-y-3 pt-2">
                  {themes.map(theme => (
                    <ThemeCheckbox
                      key={theme.id}
                      theme={theme}
                    />
                  ))}
                </div>

                {/* Quiz button */}
                {quiz && (
                  <div className="pt-4 border-t">
                    <Link href={quizPath}>
                      <Button
                        variant="primary"
                        className="w-full"
                      >
                        Hacer Quiz
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            </AccordionContent>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
}
```

**`src/components/ThemeCheckbox.tsx`**
```typescript
"use client";

import { Theme } from "@/types";
import { Checkbox } from "@/components/ui/checkbox";
import { useProgress } from "@/hooks/useProgress";

interface ThemeCheckboxProps {
  theme: Theme;
}

export function ThemeCheckbox({ theme }: ThemeCheckboxProps) {
  const { toggleTheme, isThemeCompleted } = useProgress();
  const isCompleted = isThemeCompleted(theme.id);

  return (
    <div className="flex items-start gap-3">
      <Checkbox
        checked={isCompleted}
        onChange={() => toggleTheme(theme.id)}
        label={theme.title}
      />
    </div>
  );
}
```

### 2.3 Páginas

**`src/app/page.tsx`** (REEMPLAZAR skeleton de Track A)
```typescript
"use client";

import { ArchitectureCard } from "@/components/ArchitectureCard";
import { getArchitectures } from "@/lib/data";
import { useProgress } from "@/hooks/useProgress";

export default function HomePage() {
  const architectures = getArchitectures();
  const { isLoaded } = useProgress();

  if (!isLoaded) {
    return (
      <main className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Nexo Multiagentes</h1>
          <p className="text-gray-600">
            Aprende arquitecturas de software paso a paso
          </p>
        </header>
        <div className="animate-pulse space-y-4">
          <div className="h-48 bg-gray-200 rounded-lg" />
          <div className="h-48 bg-gray-200 rounded-lg" />
        </div>
      </main>
    );
  }

  return (
    <main className="container mx-auto px-4 py-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Nexo Multiagentes</h1>
        <p className="text-gray-600">
          Aprende arquitecturas de software paso a paso
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {architectures.map(architecture => (
          <ArchitectureCard key={architecture.id} architecture={architecture} />
        ))}
      </div>
    </main>
  );
}
```

**`src/app/architecture/[id]/page.tsx`**
```typescript
"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ArchitectureHeader } from "@/components/ArchitectureHeader";
import { ModuleAccordion } from "@/components/ModuleAccordion";
import { getArchitecture, getModulesByArchitecture } from "@/lib/data";

export default function ArchitecturePage() {
  const params = useParams();
  const id = params.id as string;

  const architecture = getArchitecture(id);
  const modules = getModulesByArchitecture(id);

  if (!architecture) {
    return (
      <main className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Arquitectura no encontrada</h1>
          <Link href="/">
            <Button variant="outline">Volver al inicio</Button>
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="container mx-auto px-4 py-8">
      <Link href="/">
        <Button variant="ghost" className="mb-6 -ml-2">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Volver
        </Button>
      </Link>

      <ArchitectureHeader architecture={architecture} />

      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-4">Módulos</h2>
        <ModuleAccordion modules={modules} architectureId={id} />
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
import { Architecture, Module, Theme, ... } from "@/types";

// src/data/
import { getArchitectures, getModulesByArchitecture, ... } from "@/lib/data";

// src/hooks/
import { useProgress } from "@/hooks/useProgress";
```

**Si `src/types/index.ts` no existe, este track NO puede compilar.**

---

## 4. Orden de Implementación Interno

### Fase 1: UI Components (pueden empezar antes de Track A)
1. Crear `src/components/ui/card.tsx`
2. Crear `src/components/ui/checkbox.tsx`
3. Crear `src/components/ui/accordion.tsx`
4. Crear `src/components/ui/button.tsx`
5. Crear `src/components/ui/progress.tsx`

### Fase 2: Esperar/Verificar Track A
6. Verificar que `src/types/index.ts` existe
7. Verificar que `src/data/` tiene datos
8. Verificar que `src/hooks/useProgress.ts` existe

### Fase 3: Componentes de Negocio
9. Crear `src/components/ArchitectureCard.tsx`
10. Crear `src/components/ArchitectureHeader.tsx`
11. Crear `src/components/ThemeCheckbox.tsx`
12. Crear `src/components/ModuleAccordion.tsx`

### Fase 4: Páginas
13. Reemplazar `src/app/page.tsx` (quitar skeleton)
14. Crear `src/app/architecture/[id]/page.tsx`

### Fase 5: Verificación
15. `npm run build` debe pasar
16. Probar navegación: Home → Arquitectura → Módulos se expanden
17. Probar checkbox: click marca tema, localStorage se actualiza

---

## 5. Contratos con Otros Tracks

### Exporta a Track C:
- Ninguno directo. Track C usa los mismos types de Track A.

### Importa de Track A:
- `src/types/index.ts` (LEER)
- `src/data/` functions (LLAMAR)
- `src/hooks/useProgress.ts` (USAR)

---

## 6. Criterios de Completitud

### Checkpoints Obligatorios

- [ ] `npm run build` pasa sin errores
- [ ] Home muestra lista de arquitecturas (cards)
- [ ] Click en card navega a `/architecture/[id]`
- [ ] Header muestra nombre, descripción, badge de complejidad
- [ ] Módulos se expanden/colapsan con accordion
- [ ] Cada tema tiene checkbox
- [ ] Click en checkbox:
  - Marca visualmente (✓)
  - Texto con strike-through
  - Guarda en localStorage (`nexo_progress`)
- [ ] Progress bar del módulo recalcula al marcar tema
- [ ] Botón "Volver" funciona

### Integration Test

1. Ir a Home → Ver 4 arquitecturas
2. Click en "Clean Architecture" → Ver header + módulos
3. Expandir Módulo 1 → Ver 2 temas con checkboxes
4. Marcar Tema 1-1 como completado → Ver strike-through + localStorage actualizado
5. Recargar página → Progreso restaurado

---

## 7. Notas para Dev-B

- **UI base** (`src/components/ui/`) puede crearse antes de que Track A termine
- **Componentes de negocio** requieren que Track A exista
- **NO crear archivos de Quiz** — eso es Track C
- **Usar `lucide-react`** para iconos si necesitas (o SVG inline)
- **Checkbox animation**: Para la animación sutil de scale, agregar en `ThemeCheckbox`:
  ```typescript
  // Dentro de onChange, agregar className con animation
  "data-checked": isCompleted
  ```
  Y en CSS:
  ```css
  [data-checked="true"] {
    animation: check-pop 0.2s ease-out;
  }
  @keyframes check-pop {
    0% { transform: scale(1); }
    50% { transform: scale(1.2); }
    100% { transform: scale(1); }
  }
  ```

---

## 8. Timeline Sugerido

| Fase | Tiempo | Descripción |
|------|--------|-------------|
| UI Components | 20 min | 5 componentes base |
| Esperar Track A | Variable | ~30 min typical |
| Business Components | 25 min | 4 componentes |
| Pages | 15 min | 2 páginas |
| Verification | 15 min | Build + manual test |

**Total estimado: ~75 minutos (incluyendo espera)**
