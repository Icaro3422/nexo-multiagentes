# SPEC: Nexo-Multiagentes — Plataforma Educativa de Arquitecturas de Software

> **Fecha:** 2026-07-14
> **Arquitecto:** Architect Agent
> **Status:** LISTO PARA DEVELOPMENT
> **Demo Deadline:** 2026-07-15

---

## 1. Requerimientos Funcionales (FR)

### FR-01: Lista de Arquitecturas por Complejidad

**Descripción:** Pantalla principal que muestra todas las arquitecturas disponibles categorizadas por nivel de complejidad.

**User Story:**
```
Como usuario, quiero ver una lista de arquitecturas organizadas por
dificultad para saber cuáles puedo empezar a estudiar.
```

**Comportamiento Esperado:**
- Mostrar 4 arquitecturas: Clean Architecture, Hexagonal, CQRS, Monolitos
- Cada arquitectura tiene badge de complejidad: "Fácil", "Media", "Difícil"
- Al hacer clic en una arquitectura, navegar a su vista detalle
- Mostrar progreso general del usuario en cada arquitectura (% completado)

**Inputs:**
- Ninguno (carga directa)

**Outputs:**
- Lista de cards con: nombre, descripción corta, badge complejidad, progreso %
- Estado vacío: mensaje "Cargando arquitecturas..."

**Estados UI:**
- `idle`: Muestra lista de arquitecturas
- `loading`: Skeleton/cards placeholder
- `error`: Mensaje de error con retry

**Archivo:** `src/app/page.tsx`

---

### FR-02: Vista de Arquitectura con Módulos/Temas Chekeables

**Descripción:** Vista detalle de cada arquitectura que muestra módulos y temas chekeables.

**User Story:**
```
Como usuario, quiero ver los módulos y temas de una arquitectura
específica para saber exactamente qué debo estudiar.
```

**Comportamiento Esperado:**
- Header con nombre de arquitectura, descripción, y badge de complejidad
- Lista de módulos colapsables
- Dentro de cada módulo: lista de temas
- Cada tema tiene checkbox para marcar completado
- Al completar un tema, guardar en localStorage
- Mostrar progreso del módulo (X/Y temas completados)

**Inputs:**
- `architectureId` (parámetro de URL: `/architecture/[id]`)

**Outputs:**
- Header con info de arquitectura
- Lista de módulos expandibles
- Lista de temas con checkboxes
- Barra de progreso por módulo
- Botón "Hacer Quiz" habilitado cuando todos los temas están completados

**Estados UI:**
- `idle`: Muestra contenido
- `loading`: Skeleton
- `module-expanded`: Módulo abierto, temas visibles
- `module-collapsed`: Módulo cerrado
- `theme-completed`: Checkbox marcado, texto tachado con opacidad 0.7
- `theme-pending`: Checkbox desmarcado, texto normal

**Archivos:**
- `src/app/architecture/[id]/page.tsx`
- `src/components/ArchitectureHeader.tsx`
- `src/components/ModuleAccordion.tsx`
- `src/components/ThemeCheckbox.tsx`

---

### FR-03: Checkbox de Progreso por Tema

**Descripción:** Checkbox interactivo que permite marcar temas como completados y persiste el estado en localStorage.

**User Story:**
```
Como usuario, quiero marcar los temas como completados para
registrar mi progreso de estudio.
```

**Comportamiento Esperado:**
- Click en checkbox o en el texto del tema para togglear estado
- Al marcar: checkbox visible ✓, texto con strike-through sutil
- Persistir en localStorage con key `nexo_progress`
- Recalcular progreso del módulo y arquitectura al cambiar
- Animación sutil de check (scale 1 → 1.2 → 1)

**Inputs:**
- `themeId`: string
- `isCompleted`: boolean

**Outputs:**
- Estado actualizado en localStorage
- UI actualizada instantáneamente

**Estructura localStorage:**
```typescript
interface ProgressStore {
  themes: Record<string, boolean>; // { "clean-1-1": true, "hex-2-3": false }
  lastUpdated: string; // ISO timestamp
}
```

**Key:** `nexo_progress`

**Archivo:** `src/hooks/useProgress.ts`

---

### FR-04: Quiz de 5 Preguntas

**Descripción:** Quiz de 5 preguntas de opción múltiple al final de cada módulo.

**User Story:**
```
Como usuario, quiero hacer un quiz de 5 preguntas al finalizar
un módulo para verificar que aprendí el contenido.
```

**Comportamiento Esperado:**
- Solo accesible si todos los temas del módulo están completados
- 5 preguntas de opción múltiple (4 opciones, 1 correcta)
- Una pregunta visible a la vez (wizard/stepper)
- Botón "Siguiente" para avanzar
- Botón "Anterior" para retroceder
- Indicador de progreso: "Pregunta 3 de 5"
- Al finalizar: mostrar score y resultado (aprobado/reprobado)
- Score mínimo para aprobar: 80% (4/5 correctas)
- Si reprueba: mensaje de "Revisa el material e intenta de nuevo"
- Si aprueba: marcar módulo como "Completado" y habilitar siguiente módulo

**Inputs:**
- `moduleId`: string

**Outputs:**
- Pregunta actual con 4 opciones
- Contador de progreso
- Resultado final con score

**Estados UI:**
- `quiz-start`: Pantalla inicial con "Comenzar Quiz"
- `quiz-question`: Pregunta con opciones
- `quiz-answer-selected`: Opción seleccionada, sin feedback aún
- `quiz-review`: Resumen de respuestas (post-submit)
- `quiz-passed`: Score >= 80%, mensaje de felicitación
- `quiz-failed`: Score < 80%, mensaje de retry

**Archivos:**
- `src/app/architecture/[id]/module/[moduleId]/quiz/page.tsx`
- `src/components/QuizQuestion.tsx`
- `src/components/QuizOption.tsx`
- `src/components/QuizProgress.tsx`
- `src/components/QuizResult.tsx`

---

### FR-05: Material de Estudio y Visuales

**Descripción:** Contenido educativo (texto + diagramas) para cada tema.

**User Story:**
```
Como usuario, quiero ver el material de estudio con diagramas
para aprender los conceptos de cada arquitectura.
```

**Comportamiento Esperado:**
- Contenido renderizado debajo de cada tema
- Soporte para:
  - Texto formateado (headings, paragraphs, lists, code blocks)
  - Diagramas SVG inline o imágenes
  - Bloques de código con syntax highlighting
- Diseño en 2 columnas en desktop: índice a la izquierda, contenido a la derecha
- En mobile: índice colapsable como drawer

**Inputs:**
- `themeId`: string

**Outputs:**
- Contenido HTML/MDX renderizado
- Índice de navegación lateral

**Archivo:** `src/components/StudyMaterial.tsx`

---

## 2. Requerimientos No Funcionales (NFR)

### NFR-01: Performance

| Métrica | Target | Notas |
|---------|--------|-------|
| First Contentful Paint | < 1.5s | Crítico para demo |
| Time to Interactive | < 3s | - |
| Lighthouse Score | > 90 | Post-demo |
| Bundle size inicial | < 150KB gzipped | - |

**Estrategia:**
- Next.js App Router con Server Components
- Dynamic imports para Quiz (no cargar hasta que usuario lo abra)
- Imágenes optimizadas con next/image

---

### NFR-02: Disponibilidad

- 100% local (sin servidor externo)
- Funciona offline una vez cargada la página
- Sin dependencias de red para contenido

---

### NFR-03: Escalabilidad

**Para Demo:** Arquitectura simple, 4 arquitecturas hardcodeadas.

**Post-Demo (futuro):**
-Contenido externoizado a JSON/MDX
-Plugin system para agregar arquitecturas
-Posible migración a base de datos (SQLite/Postgres)

---

### NFR-04: Mantenibilidad

| Aspecto | Estado | Prioridad |
|---------|--------|-----------|
| TypeScript strict mode | Requerido | Alta |
| ESLint + Prettier | Configurado | Alta |
| Tests unitarios | Prioridad post-demo | Media |
| Storybook | Post-demo | Baja |

---

### NFR-05: Accesibilidad

- Semantic HTML
- ARIA labels en checkboxes
- Keyboard navigation (Tab, Enter, Space)
- Contraste WCAG AA

---

## 3. Arquitectura de Información

### 3.1 Estructura de Datos

```typescript
// === ENTIDADES ===

interface Architecture {
  id: string;              // "clean", "hexagonal", "cqrs", "monolith"
  name: string;             // "Clean Architecture"
  description: string;      // "Separación en capas independientes..."
  complexity: "easy" | "medium" | "hard";
  modules: Module[];
}

interface Module {
  id: string;               // "clean-1", "hexagonal-2"
  architectureId: string;   // FK a Architecture
  title: string;            // "Capa de Entidades"
  description: string;      // "Dominio puro sin dependencias..."
  order: number;            // Para ordenar
  themes: Theme[];
}

interface Theme {
  id: string;               // "clean-1-1", "hexagonal-2-3"
  moduleId: string;         // FK a Module
  title: string;            // "Qué son las entidades"
  content: string;          // Contenido MDX/HTML
  order: number;            // Para ordenar
  hasQuiz: boolean;         // Siempre true por spec
}

interface Quiz {
  id: string;               // "clean-1-quiz"
  moduleId: string;         // FK a Module
  questions: Question[];
  passingScore: number;     // 0.8 (80%)
}

interface Question {
  id: string;               // "clean-1-q1"
  quizId: string;           // FK a Quiz
  text: string;             // "¿Qué característica define..."
  options: string[];        // ["Opción A", "Opción B", "Opción C", "Opción D"]
  correctIndex: number;     // 2
  order: number;            // 1-5
}

interface Progress {
  themes: Record<string, boolean>;  // { "clean-1-1": true }
  quizzes: Record<string, QuizAttempt>; // { "clean-1-quiz": { score: 1, date: "..." } }
}

interface QuizAttempt {
  score: number;           // 0.0 - 1.0
  passed: boolean;
  date: string;             // ISO timestamp
}
```

### 3.2 Relaciones entre Entidades

```
Architecture (1) ──────< (N) Module
Module (1) ──────< (N) Theme
Module (1) ──────< (1) Quiz
Quiz (1) ──────< (5) Question

Progress ────── tracking ──────> Theme (via themeId)
Progress ────── tracking ──────> QuizAttempt (via quizId)
```

### 3.3 Estructura de Navegación

```
/                           → Home (lista de arquitecturas)
/architecture/[id]          → Vista de arquitectura
/architecture/[id]/module/[moduleId]     → Vista de módulo (temas + material)
/architecture/[id]/module/[moduleId]/quiz → Quiz del módulo
```

### 3.4 Navegación Secuencial

```
Architecture A
├── Módulo 1
│   ├── Tema 1-1 → [checkbox]
│   ├── Tema 1-2 → [checkbox]
│   └── Quiz 1   → [desbloqueado si todos 1-* completos]
├── Módulo 2
│   ├── Tema 2-1 → [checkbox]
│   └── Quiz 2   → [desbloqueado si Módulo 1 completo]
└── Módulo 3 (oculto hasta Módulo 2 completo)
```

---

## 4. Modelo de Dominio

### 4.1 Entidades Principales

| Entidad | Responsabilidad | Estados |
|---------|-----------------|---------|
| Architecture | Representa una arquitectura | default |
| Module | Agrupación de temas | locked, unlocked, completed |
| Theme | Unidad de estudio | pending, completed |
| Quiz | Evaluación del módulo | locked, available, passed, failed |
| Progress | Tracking de usuario | - |

### 4.2 Estados y Transiciones

```
Theme:
  pending ──[toggle]──> completed
  completed ──[toggle]──> pending

Module:
  locked ──[all themes completed]──> unlocked
  unlocked ──[quiz passed]──> completed

Quiz:
  locked ──[module unlocked]──> available
  available ──[submit answers]──> passed | failed
  failed ──[retry]──> available
  passed ──[nuevo intento]──> available (mantiene mejor score)
```

### 4.3 Reglas de Negocio

1. **Sequential Module Unlock:** Un módulo solo se desbloquea si el anterior fue completado
2. **All Themes Before Quiz:** El quiz solo está disponible si TODOS los temas del módulo están completados
3. **80% Passing Score:** Se necesita 4/5 correctas para aprobar el quiz
4. **Persistent Progress:** Todo progreso se guarda en localStorage
5. **No Regression:** Completar un módulo superior no afecta módulos anteriores

---

## 5. Stack Técnico Detallado

### 5.1 Dependencias Confirmadas

```json
{
  "dependencies": {
    "next": "^16.0.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  }
}
```

### 5.2 Dependencias MVP (Demo Mañana)

```json
{
  "dependencies": {
    "clsx": "^2.1.0",           // Clases condicionales
    "tailwind-merge": "^2.3.0"   // Merge de clases Tailwind
  },
  "devDependencies": {
    "typescript": "^5.4.0",
    "@types/react": "^19.0.0",
    "@types/node": "^20.0.0",
    "tailwindcss": "^4.0.0",
    "eslint": "^9.0.0"
  }
}
```

### 5.3 Estructura de Carpetas

```
nexo-multiagentes/
├── src/
│   ├── app/                      # Next.js App Router
│   │   ├── layout.tsx            # Root layout
│   │   ├── page.tsx              # Home: lista de arquitecturas
│   │   ├── globals.css           # Tailwind + custom styles
│   │   └── architecture/
│   │       └── [id]/
│   │           ├── page.tsx      # Vista de arquitectura
│   │           └── module/
│   │               └── [moduleId]/
│   │                   ├── page.tsx          # Vista de módulo
│   │                   └── quiz/
│   │                       └── page.tsx      # Quiz
│   │
│   ├── components/              # Componentes React
│   │   ├── ui/                  # Componentes base (shadcn-like)
│   │   │   ├── card.tsx
│   │   │   ├── checkbox.tsx
│   │   │   ├── accordion.tsx
│   │   │   ├── button.tsx
│   │   │   └── progress.tsx
│   │   │
│   │   ├── ArchitectureCard.tsx
│   │   ├── ArchitectureHeader.tsx
│   │   ├── ModuleAccordion.tsx
│   │   ├── ThemeCheckbox.tsx
│   │   ├── StudyMaterial.tsx
│   │   ├── QuizQuestion.tsx
│   │   ├── QuizOption.tsx
│   │   ├── QuizProgress.tsx
│   │   └── QuizResult.tsx
│   │
│   ├── data/                    # Datos hardcodeados (MVP)
│   │   ├── architectures.ts     # Array de Architecture
│   │   ├── modules.ts           # Array de Module
│   │   ├── themes.ts            # Array de Theme
│   │   ├── quizzes.ts           # Array de Quiz
│   │   └── questions.ts         # Array de Question
│   │
│   ├── hooks/                   # Custom hooks
│   │   ├── useProgress.ts       # Hook para localStorage progress
│   │   └── useQuiz.ts           # Hook para lógica de quiz
│   │
│   ├── lib/                     # Utilidades
│   │   ├── utils.ts             # cn(), formatters
│   │   └── types.ts             # Tipos compartidos
│   │
│   └── types/                   # Definiciones de tipos
│       └── index.ts             # Architecture, Module, Theme, etc.
│
├── public/                      # Assets estáticos
│   └── diagrams/                # SVGs de diagramas
│       ├── clean-architecture.svg
│       ├── hexagonal-architecture.svg
│       ├── cqrs-pattern.svg
│       └── monolith.svg
│
├── .next/                       # Build output (gitignore)
├── next.config.ts               # Next.js config
├── tailwind.config.ts           # Tailwind config
├── tsconfig.json                # TypeScript config
├── package.json
└── SPEC.md                      # Este documento
```

### 5.4 Convenciones de Nombrado

| Tipo | Convención | Ejemplo |
|------|------------|---------|
| Archivos componentes | PascalCase | `ArchitectureCard.tsx` |
| Hooks | camelCase con `use` | `useProgress.ts` |
| Utils | camelCase | `utils.ts` |
| Types/Interfaces | PascalCase | `Architecture` |
| Constantes de datos | PascalCase | `architectures.ts` exporta `architectures` |
| IDs | kebab-case | `clean-architecture` |

---

## 6. Diagrama de Arquitectura

### 6.1 Arquitectura de Componentes (MVP)

```
┌─────────────────────────────────────────────────────────────┐
│                        APP (Next.js)                        │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────┐     ┌─────────────┐     ┌─────────────┐  │
│  │    PAGES    │     │ COMPONENTS  │     │    HOOKS    │  │
│  │             │     │             │     │             │  │
│  │ page.tsx    │────▶│ Architecture│────▶│ useProgress │  │
│  │ [id]/page   │     │ Card        │     │ useQuiz     │  │
│  │ [id]/mod/   │     │ Module      │     │             │  │
│  │   quiz/     │     │ Accordion   │     │             │  │
│  │             │     │ ThemeCheck  │     │             │  │
│  └─────────────┘     └─────────────┘     └─────────────┘  │
│         │                   │                   │         │
│         └───────────────────┼───────────────────┘         │
│                             ▼                               │
│                    ┌─────────────────┐                      │
│                    │      DATA      │                      │
│                    │   (hardcoded)   │                      │
│                    │                 │                      │
│                    │ architectures   │                      │
│                    │ modules         │                      │
│                    │ themes          │                      │
│                    │ quizzes         │                      │
│                    └─────────────────┘                      │
│                             │                               │
│                             ▼                               │
│                    ┌─────────────────┐                      │
│                    │  localStorage   │                      │
│                    │  (Progress)     │                      │
│                    └─────────────────┘                      │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### 6.2 Flujo de Datos

```
User Action
    │
    ▼
Component (e.g., ThemeCheckbox)
    │
    ▼
useProgress hook
    │
    ├──▶ setItem in localStorage
    │
    └──▶ Recalculate module progress
            │
            ▼
    Update UI (React state)
            │
            ▼
    Re-render parent components
```

### 6.3 Estructura de Routing

```
/                               → src/app/page.tsx
                                    │
                                    ▼
                         ArchitectureCard × 4

/architecture/clean               → src/app/architecture/[id]/page.tsx
                                        │
                                        ▼
                              ArchitectureHeader (datos de clean)
                              ModuleAccordion × N
                                        │
                                        ▼
                              ThemeCheckbox × M (per module)

/architecture/clean/module/1      → src/app/architecture/[id]/module/[moduleId]/page.tsx
                                        │
                                        ▼
                              StudyMaterial
                              ThemeCheckbox (expandido)

/architecture/clean/module/1/quiz  → src/app/architecture/[id]/module/[moduleId]/quiz/page.tsx
                                        │
                                        ▼
                              QuizWizard
                              ├── QuizProgress (stepper)
                              ├── QuizQuestion (1 of 5)
                              ├── QuizOption × 4
                              └── QuizResult (final)
```

---

## 7. APIs/Rutas

### 7.1 Rutas de Página (Server Components)

| Ruta | Componente | Props | Descripción |
|------|------------|-------|-------------|
| `/` | `page.tsx` | ninguna | Lista de arquitecturas |
| `/architecture/[id]` | `[id]/page.tsx` | `{ params: { id: string } }` | Vista de arquitectura |
| `/architecture/[id]/module/[moduleId]` | `[moduleId]/page.tsx` | `{ params: { id, moduleId } }` | Vista de módulo |
| `/architecture/[id]/module/[moduleId]/quiz` | `quiz/page.tsx` | `{ params: { id, moduleId } }` | Quiz |

### 7.2 Flujo de Datos (SPA approach)

Para el MVP, **NO se usan API Routes**. Toda la data es:

1. **Hardcoded** en `src/data/*.ts`
2. **Accedida directamente** via imports
3. **Persistida** via `localStorage` con hook `useProgress`

```
┌────────────────────────────────────────────────────┐
│  src/data/                                         │
│  ├── architectures.ts  → import { architectures } │
│  ├── modules.ts        → import { modules }       │
│  ├── themes.ts          → import { themes }        │
│  ├── quizzes.ts        → import { quizzes }       │
│  └── questions.ts      → import { questions }     │
└────────────────────────────────────────────────────┘
                        │
                        ▼ (import)
┌────────────────────────────────────────────────────┐
│  React Components (Client)                        │
│  useProgress.ts → useQuiz.ts → Components          │
└────────────────────────────────────────────────────┘
                        │
                        ▼ (setItem)
┌────────────────────────────────────────────────────┐
│  localStorage                                     │
│  Key: "nexo_progress"                             │
│  Value: { themes: {}, quizzes: {} }               │
└────────────────────────────────────────────────────┘
```

### 7.3 Helper Functions para Data Access

```typescript
// src/lib/data.ts

export function getArchitecture(id: string): Architecture | undefined {
  return architectures.find(a => a.id === id);
}

export function getModulesByArchitecture(architectureId: string): Module[] {
  return modules.filter(m => m.architectureId === architectureId);
}

export function getThemesByModule(moduleId: string): Theme[] {
  return themes.filter(t => t.moduleId === moduleId);
}

export function getQuizByModule(moduleId: string): Quiz | undefined {
  return quizzes.find(q => q.moduleId === moduleId);
}

export function getQuestionsByQuiz(quizId: string): Question[] {
  return questions.filter(q => q.quizId === quizId).sort((a, b) => a.order - b.order);
}
```

---

## 8. Criterios de Aceptación

### CA-01: Lista de Arquitecturas

- [ ] Se muestran exactamente 4 arquitecturas
- [ ] Cada arquitectura tiene badge de complejidad visible
- [ ] Click en arquitectura navega a `/architecture/[id]`
- [ ] Progreso se muestra como porcentaje (0-100%)
- [ ] Estado loading muestra skeleton

### CA-02: Vista de Arquitectura

- [ ] Header con nombre, descripción, badge de complejidad
- [ ] Módulos organizados en accordion
- [ ] Cada módulo muestra progreso (X/Y temas)
- [ ] Click en módulo expande/colapsa temas
- [ ] Checkbox visible en cada tema
- [ ] Botón "Hacer Quiz" visible cuando hay quiz disponible

### CA-03: Progreso (Checkbox)

- [ ] Click en checkbox toggles estado
- [ ] Cambio se persiste en localStorage inmediatamente
- [ ] UI actualiza sin reload
- [ ] Tema completado muestra texto con strike-through
- [ ] Progreso del módulo recalcula al cambiar checkbox

### CA-04: Quiz

- [ ] Solo accesible si todos los temas del módulo están completados
- [ ] Muestra 5 preguntas, una a la vez
- [ ] Indicador de progreso muestra "Pregunta X de 5"
- [ ] Seleccionar opción la marca visualmente
- [ ] Botón "Siguiente" avanza a siguiente pregunta
- [ ] Botón "Anterior" vuelve a pregunta anterior
- [ ] Al finalizar, muestra score con porcentaje
- [ ] Score >= 80% = aprobado, muestra mensaje de felicitación
- [ ] Score < 80% = reprobado, muestra mensaje de retry
- [ ] Quiz aprobado marca módulo como completado

### CA-05: Material de Estudio

- [ ] Contenido visible debajo de cada tema
- [ ] Texto formateado correctamente (headings, lists, code)
- [ ] Diagramas SVG se renderizan
- [ ] Código con syntax highlighting (opcional MVP)

### CA-06: Persistencia

- [ ] Al recargar página, progreso se restaura
- [ ] localStorage no supera 1MB
- [ ] Manejo graceful si localStorage no está disponible

---

## 9. Scope MVP para Demo (2026-07-15)

### 9.1 FEATURES MVP (明天必须工作)

| Feature | Prioridad | Notas |
|---------|-----------|-------|
| Lista de arquitecturas | CRÍTICA | Home page funcional |
| Vista de arquitectura | CRÍTICA | Con módulos y temas |
| Checkbox de progreso | CRÍTICA | Con localStorage |
| Persistencia | CRÍTICA | Progress no se pierde |
| Quiz funcional | CRÍTICA | Al menos 1 quiz completo |
| Material de estudio | IMPORTANTE | Contenido básico |
| Navegación | IMPORTANTE | Back/forward entre páginas |

### 9.2 FEATURES DEFERIDAS (Post-Demo)

| Feature | Prioridad | Razón |
|---------|-----------|-------|
| Quiz para TODOS los módulos | Media | Demo con 1 quiz basta |
| Animaciones avanzadas | Baja | Speed over polish |
| Diagramas SVG personalizados | Baja | Contenido texto basta |
| Mobile responsive completo | Media | Desktop-first OK para demo |
| Tests automatizados | Baja | Post-demo |
| Sounds/feedback audio | Baja | No crítico |

### 9.3 Contenido Mínimo Demo

```
Clean Architecture (Demo principal)
├── Módulo 1: Introducción
│   ├── Tema 1-1: ¿Qué es Clean Architecture?
│   ├── Tema 1-2: Capas y dependencias
│   └── Quiz 1 (5 preguntas)
└── Módulo 2: Capas de detalle
    ├── Tema 2-1: Entities
    ├── Tema 2-2: Use Cases
    └── Quiz 2 (5 preguntas)

Total demo: 2 módulos, 4 temas, 2 quizzes
```

### 9.4 Criterio de Éxito Demo

**Demo es EXITOSA si:**
1. Usuario puede ver lista de arquitecturas ✓
2. Usuario puede navegar a Clean Architecture ✓
3. Usuario puede marcar temas como completados ✓
4. Progreso persiste al recargar ✓
5. Usuario puede hacer quiz y ver resultado ✓
6. UI es navegable y no crashea ✓

---

## 10. Recomendaciones

### 10.1 Post-Demo: Mejoras Inmediatas

1. **Contenido:** Agregar las otras 3 arquitecturas completas
2. **UX:** Loading states más elaborado, skeleton screens
3. **Movil:** Diseño responsive para tablet/phone
4. **Quiz:**Feedback inmediato (mostrar correcta/incorrecta por pregunta)
5. **Persistencia:** Export/import de progreso (JSON)

### 10.2 Decisiones Arquitectónicas Futuras

| Decisión | Opción A | Opción B | Recomendación |
|----------|----------|----------|---------------|
| Data storage | Hardcoded JSON | SQLite local | Opción B si crece |
| Content format | MDX files | CMS headless | Opción B para scale |
| Auth | None (actual) | NextAuth + DB | Solo si multi-user |
| Deployment | Local only (actual) | Vercel/Self-hosted | Vercel post-demo |
| State management | React hooks (actual) | Zustand/Jotai | Solo si crece |

### 10.3 Risks y Tradeoffs

| Risk | Impact | Mitigation |
|------|--------|------------|
| localStorage puede llenarse | Bajo | Límite de contenido |
| Hardcoded content = difícil mantenimiento | Medio | Separar en JSON externo |
| Sin tests = regression-prone | Medio | Agregar tests post-demo |
| Mobile UX ignorado | Bajo | Aceptable para demo |

---

## Resumen de Archivos a Crear (MVP)

### Estructura Completa

```
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   └── architecture/
│       └── [id]/
│           ├── page.tsx
│           └── module/
│               └── [moduleId]/
│                   ├── page.tsx
│                   └── quiz/
│                       └── page.tsx
├── components/
│   ├── ui/
│   │   ├── card.tsx
│   │   ├── checkbox.tsx
│   │   ├── accordion.tsx
│   │   ├── button.tsx
│   │   └── progress.tsx
│   ├── ArchitectureCard.tsx
│   ├── ArchitectureHeader.tsx
│   ├── ModuleAccordion.tsx
│   ├── ThemeCheckbox.tsx
│   ├── StudyMaterial.tsx
│   ├── QuizQuestion.tsx
│   ├── QuizOption.tsx
│   ├── QuizProgress.tsx
│   └── QuizResult.tsx
├── data/
│   ├── architectures.ts
│   ├── modules.ts
│   ├── themes.ts
│   ├── quizzes.ts
│   └── questions.ts
├── hooks/
│   ├── useProgress.ts
│   └── useQuiz.ts
├── lib/
│   ├── utils.ts
│   └── data.ts
└── types/
    └── index.ts
```

---

## Checklist de Implementación

- [ ] Setup Next.js 16 con TypeScript
- [ ] Configurar Tailwind CSS
- [ ] Crear tipos (types/index.ts)
- [ ] Crear datos hardcoded (data/)
- [ ] Implementar useProgress hook
- [ ] Implementar useQuiz hook
- [ ] Crear componentes UI base (ui/)
- [ ] Crear componentes de negocio
- [ ] Crear páginas (app/)
- [ ] Integrar todo
- [ ] Probar en browser
- [ ] VERIFICAR localStorage funciona
- [ ] Test quiz completo flow
