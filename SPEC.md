# SPEC.md - Track B: UI Completa de Nexo Multiagentes

## 1. Concept & Vision

**Nexo Multiagentes** es una plataforma educativa para aprender arquitecturas de software. El diseño evoca la sensación de un **centro de conocimiento premium** — organizado, progresivo, y satisfactorio de completar. Cada interacción refuerza el sentido de avance y dominio. La estética es **"书院 digital"** — un espacio de aprendizaje serio pero accesible, con detalles que hacen que el progreso sea tangible y motivador.

---

## 2. Design Language

### Aesthetic Direction
Inspiración: **Notion meets Coursera** — la estructura clara y el minimalismo productivo de Notion combinado con la progresión visual y badges de Coursera. Elementos de UI que se sienten como "logros por desbloquear".

### Color Palette
```
Primary:        #2563EB  (Blue 600 - confianza, aprendizaje)
Primary Dark:   #1D4ED8  (Blue 700 - hover states)
Secondary:      #0F172A  (Slate 900 - texto principal)
Accent Success: #10B981  (Emerald 500 - completado, éxito)
Accent Warning: #F59E0B  (Amber 500 - en progreso)
Accent Error:   #EF4444  (Red 500 - error en quiz)

Background:     #F8FAFC  (Slate 50 - fondo general)
Surface:        #FFFFFF  (White - cards, panels)
Surface Alt:    #F1F5F9  (Slate 100 - secciones alternas)
Border:         #E2E8F0  (Slate 200 - bordes sutiles)

Text Primary:   #0F172A  (Slate 900)
Text Secondary: #64748B  (Slate 500)
Text Muted:    #94A3B8  (Slate 400)
```

### Typography
```
Display/Headings: "Plus Jakarta Sans" (700, 600) - moderna, profesional
Body:             "Inter" (400, 500) - legibilidad óptima
Mono/Code:         "JetBrains Mono" (para código en contenido)

Scale:
- H1: 2.25rem / 36px (page titles)
- H2: 1.5rem / 24px (section titles)
- H3: 1.25rem / 20px (card titles)
- Body: 1rem / 16px
- Small: 0.875rem / 14px (captions, metadata)
- XS: 0.75rem / 12px (badges)
```

### Spacing System (8px base)
```
space-1:  0.25rem  (4px)
space-2:  0.5rem   (8px)
space-3:  0.75rem  (12px)
space-4:  1rem     (16px)
space-5:  1.25rem  (20px)
space-6:  1.5rem   (24px)
space-8:  2rem     (32px)
space-10: 2.5rem   (40px)
space-12: 3rem     (48px)
space-16: 4rem     (64px)
```

### Motion Philosophy
- **Transiciones de estado:** 150ms ease-out (hover, focus)
- **Aparición de elementos:** 200ms ease-out con fade + translate-y de 8px
- **Progreso:** 300ms ease-in-out para animaciones de barra de progreso
- **Quiz feedback:** 200ms scale(1.02) para feedback táctil
- **Sidebar mobile:** 250ms ease-out para slide-in

### Visual Assets
- **Icons:** Lucide React (línea, 24px default)
- **Progress indicators:** Custom SVG circular progress + linear bars
- **Badges:** Pill-shaped con fondo colored + texto white
- **Decorative:** Gradientes sutiles en headers de sección

---

## 3. Layout & Structure

### Overall Layout
```
┌─────────────────────────────────────────────────────────────┐
│ [Sidebar 260px]  │  [Main Content - fluid]                 │
│                  │                                          │
│ Logo             │ ┌─ Breadcrumbs ─────────────────────┐   │
│ ─────────────    │ │ Home / Arquitectura / Módulo       │   │
│ Navigation       │ └────────────────────────────────────┘   │
│  • Home          │                                          │
│  • Arquitecturas │ ┌─ Page Header ──────────────────────┐   │
│  • Progreso      │ │ Title                    [Progress]│   │
│  • Configuración │ │ Subtitle/description               │   │
│                  │ └────────────────────────────────────┘   │
│ ─────────────    │                                          │
│ User Profile     │ ┌─ Content Area ──────────────────────┐  │
│ (avatar + name)  │ │                                     │  │
│                  │ │                                     │
└─────────────────────────────────────────────────────────────┘
```

### Responsive Strategy
- **Desktop (≥1024px):** Sidebar fija, contenido fluido
- **Tablet (768-1023px):** Sidebar colapsable a icons-only (64px)
- **Mobile (<768px):** Sidebar como drawer overlay, hamburger menu

### Page Structure
1. **Home:** Grid de cards de arquitecturas (2-3 columnas)
2. **Architecture Detail:** Lista de módulos como cards con progreso
3. **Module Detail:** Lista de temas como lista expandible
4. **Theme View:** Contenido del tema + botón "Marcar como completado"
5. **Quiz:** Pregunta actual + navegación + resultados finales

---

## 4. Features & Interactions

### 4.1 Sidebar Navigation
**Componente:** `Sidebar`
**Estados:**
- Expanded (260px) - desktop
- Collapsed (64px) - tablet icons-only
- Hidden/Drawer - mobile

**Items:**
- Logo + nombre "Nexo" (collapsed: solo logo)
- Nav items con icon + label
- Active state: bg-primary/10, text-primary, border-left-primary
- Hover: bg-slate-100
- User profile card al final

### 4.2 Breadcrumbs
**Componente:** `Breadcrumbs`
**Estructura:** Home / [Arquitectura] / [Módulo] / [Tema]
**Interacción:** Cada segmento es clickeable excepto el último
**Estilo:** Text-sm, text-secondary, "/" como separador con text-muted

### 4.3 Architecture Card
**Componente:** `ArchitectureCard`
**Props:** `id, name, description, complexity, modules[], progress?`

**Visual:**
```
┌─────────────────────────────────────────┐
│ [Complexity Badge]           [▶ Ver →] │
│                                         │
│ Clean Architecture                      │
│ Descripción de la arquitectura...      │
│                                         │
│ ████████░░░░░░░░  2/5 módulos          │
└─────────────────────────────────────────┘
```

**Estados:**
- Default: border-slate-200, shadow-sm
- Hover: shadow-md, border-primary/30, scale(1.01)
- Completed: border-success, badge "Completado"

**Complexity Badge:**
- easy: bg-emerald-100 text-emerald-700
- medium: bg-amber-100 text-amber-700
- hard: bg-red-100 text-red-700

### 4.4 Module Card
**Componente:** `ModuleCard`
**Props:** `id, architectureId, title, description, themeCount, progress, isLocked?`

**Visual:**
```
┌─────────────────────────────────────────┐
│ Módulo 1: Introducción                  │
│ ████████████░░░░░░░░░░░  2/4 temas    │
│                                         │
│ [Continuar →] si hay progreso           │
│ [Comenzar →] si es primer módulo       │
└─────────────────────────────────────────┘
```

**Estados:**
- Unlocked: bg-white, interactive
- Locked: bg-slate-50, opacity-60, badge "Completado"
- In Progress: border-l-4 border-primary
- Completed: border-l-4 border-success, checkmark badge

### 4.5 Theme List Item
**Componente:** `ThemeListItem`
**Props:** `id, title, hasQuiz, isCompleted, isExpanded, onToggle`

**Visual (collapsed):**
```
┌─────────────────────────────────────────┐
│ 📄 ¿Qué es Clean Architecture?    ✓/○  │
└─────────────────────────────────────────┘
```

**Visual (expanded):**
```
┌─────────────────────────────────────────┐
│ ▼ ¿Qué es Clean Architecture?     ✓   │
├─────────────────────────────────────────┤
│                                         │
│ <Contenido HTML del tema>               │
│                                         │
│ [Marcar como completado]                │
│ [Ir al Quiz →] (si hasQuiz)             │
└─────────────────────────────────────────┘
```

**Estados:**
- Default: expandible con chevron-down
- Expanded: chevron-up, contenido visible, bg-slate-50
- Completed: checkmark verde, título con line-through sutil
- Has Quiz: badge "Quiz" al final

### 4.6 Progress Bar
**Componente:** `ProgressBar`
**Props:** `value, max, showLabel, size`

**Variants:**
- sm: h-1, sin label
- md: h-2, label "X/Y"
- lg: h-3, label "XX%"

### 4.7 Quiz Flow
**Componente:** `QuizView`
**Sub-componentes:**
- `QuizProgress` - barra superior con pregunta actual
- `QuizQuestion` - pregunta con opciones
- `QuizOption` - opción individual (radio-style)
- `QuizNavigation` - prev/next/Submit
- `QuizResults` - pantalla de resultados

**Quiz Progress Bar:**
```
Pregunta 3 de 5
[████████░░░░░░░░░░░░░░░░] 60%
```

**Quiz Option States:**
- Default: border-slate-200, bg-white
- Hover: border-primary/30, bg-primary/5
- Selected: border-primary, bg-primary/10, ring-2 ring-primary/20
- Correct (after submit): border-success, bg-success/10
- Incorrect (after submit): border-error, bg-error/10

**Quiz Results:**
```
┌─────────────────────────────────────────┐
│           🎉 ¡Felicidades!              │
│                                         │
│        ████████ 80%                    │
│                                         │
│  Respondiste 4 de 5 correctamente        │
│  Has aprobado el quiz                  │
│                                         │
│  [Revisar respuestas]                   │
│  [Volver al módulo]                     │
└─────────────────────────────────────────┘
```

**Estados del Quiz:**
- In Progress: respondiendo preguntas
- Submitted: mostrando correctas/incorrectas
- Passed: resultados con celebración (badge success)
- Failed: resultados con motivación (badge error, "Intenta de nuevo")

### 4.8 Empty States
**Architecture sin módulos:**
"No hay módulos disponibles para esta arquitectura todavía."

**Module sin temas:**
"Este módulo aún no tiene contenido."

**Quiz sin preguntas:**
"El quiz está siendo preparado."

### 4.9 Loading States
- Skeleton cards con pulse animation
- Spinner para acciones (submit quiz)
- Progress bar animada para carga de contenido

### 4.10 Error States
**404 Page:**
```
┌─────────────────────────────────────────┐
│         404 - No encontrado             │
│                                         │
│  La página que buscas no existe         │
│                                         │
│  [Volver al inicio]                     │
└─────────────────────────────────────────┘
```

---

## 5. Component Inventory

### Layout Components
| Componente | Descripción | Estados |
|------------|-------------|---------|
| `Sidebar` | Navegación lateral persistente | expanded, collapsed, hidden |
| `Breadcrumbs` | Ruta de navegación | default |
| `PageHeader` | Header de página con título y progreso | default |
| `MobileMenu` | Drawer para mobile | open, closed |

### Card Components
| Componente | Descripción | Estados |
|------------|-------------|---------|
| `ArchitectureCard` | Card de arquitectura | default, hover, completed |
| `ModuleCard` | Card de módulo | unlocked, locked, in-progress, completed |

### List Components
| Componente | Descripción | Estados |
|------------|-------------|---------|
| `ThemeListItem` | Tema expandible | default, expanded, completed |
| `QuizOption` | Opción de quiz | default, hover, selected, correct, incorrect |

### Progress Components
| Componente | Descripción | Estados |
|------------|-------------|---------|
| `ProgressBar` | Barra de progreso | sm, md, lg |
| `CircularProgress` | Progress circular | default |
| `QuizProgress` | Progress de quiz | default |

### Feedback Components
| Componente | Descripción | Estados |
|------------|-------------|---------|
| `Badge` | Etiqueta colored | success, warning, error, info |
| `Toast` | Notificación | success, error, info |
| `QuizResults` | Resultados del quiz | passed, failed |

### Form Components
| Componente | Descripción | Estados |
|------------|-------------|---------|
| `Button` | Botón CTA | primary, secondary, ghost, disabled, loading |

---

## 6. Technical Approach

### Stack
- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **State:** React hooks (useState, useCallback)
- **Data:** Props + existing data layer en `/src/lib/data.ts`

### File Structure
```
src/
├── app/
│   ├── layout.tsx              # Root layout con Sidebar
│   ├── page.tsx                # Home - lista de arquitecturas
│   ├── architecture/
│   │   └── [id]/
│   │       ├── page.tsx        # Detail de arquitectura
│   │       └── module/
│   │           └── [moduleId]/
│   │               ├── page.tsx        # Detail de módulo
│   │               └── quiz/
│   │                   └── page.tsx    # Quiz flow
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx
│   │   ├── Breadcrumbs.tsx
│   │   ├── MobileMenu.tsx
│   │   └── PageHeader.tsx
│   ├── cards/
│   │   ├── ArchitectureCard.tsx
│   │   └── ModuleCard.tsx
│   ├── theme/
│   │   └── ThemeListItem.tsx
│   ├── quiz/
│   │   ├── QuizView.tsx
│   │   ├── QuizProgress.tsx
│   │   ├── QuizQuestion.tsx
│   │   ├── QuizOption.tsx
│   │   └── QuizResults.tsx
│   └── ui/
│       ├── ProgressBar.tsx
│       ├── Badge.tsx
│       ├── Button.tsx
│       └── Skeleton.tsx
└── hooks/
    └── useProgress.ts          # Existing - verificar integración
```

### Data Flow
1. Server Components para fetch inicial de datos (via `lib/data.ts`)
2. Client Components para interactividad (quiz, expand/collapse, progress)
3. Progress persistido en localStorage via `useProgress` hook

### API/Routes
No se requieren nuevas APIs - usando datos estáticos existentes.
- `getArchitectures()` → Home
- `getModulesByArchitecture(id)` → Architecture detail
- `getThemesByModule(moduleId)` → Module detail
- `getQuizByModule(moduleId)` + `getQuestionsByQuiz(quizId)` → Quiz

---

## 7. User Flows

### Flow 1: Completar una Arquitectura
```
Home → Click Arquitectura → Architecture Detail
  → Click Módulo → Module Detail
  → Expandir Temas → Leer Contenido
  → Marcar Completado → Siguiente Tema
  → Hacer Quiz → Ver Resultados
  → Volver a Architecture Detail (progreso actualizado)
```

### Flow 2: Tomar un Quiz
```
Module Detail → Click "Ir al Quiz"
  → Quiz Pregunta 1 → Seleccionar respuesta
  → Siguiente → ... → Última Pregunta
  → Submit → Ver Resultados
  → [Revisar] → Ver respuestas correctas/incorrectas
  → [Volver] → Module Detail
```

### Flow 3: Reanudar Progreso
```
Home → Arquitectura (muestra progreso)
  → Click "Continuar" en módulo en progreso
  → Último tema no completado
```

---

## 8. Acceptance Criteria

### Home
- [ ] Muestra todas las arquitecturas como cards
- [ ] Cada card tiene: nombre, descripción, badge de complejidad, progreso
- [ ] Cards son clickeables y navegan al detail
- [ ] Responsive: 1 columna mobile, 2 tablet, 3 desktop

### Architecture Detail
- [ ] Breadcrumbs correctos: Home / [Arquitectura]
- [ ] Header con nombre y descripción de arquitectura
- [ ] Lista de módulos con cards
- [ ] Muestra progreso por módulo
- [ ] Badge "Completado" cuando todos los temas están hechos

### Module Detail
- [ ] Breadcrumbs: Home / [Arquitectura] / [Módulo]
- [ ] Lista de temas expandibles
- [ ] Click expande/colapsa el contenido
- [ ] Botón "Marcar como completado" visible en tema expandido
- [ ] Botón "Ir al Quiz" visible cuando el módulo tiene quiz
- [ ] Progreso actualizado en tiempo real

### Quiz
- [ ] Muestra pregunta actual y total (ej: "3 de 5")
- [ ] Barra de progreso visual
- [ ] 4 opciones de respuesta por pregunta
- [ ] Seleccionar opción la marca visualmente
- [ ] Botón "Siguiente" avanza a siguiente pregunta
- [ ] Botón "Anterior" vuelve a pregunta previa
- [ ] Última pregunta tiene "Finalizar Quiz"
- [ ] Al submit: muestra resultados con score
- [ ] Score ≥80% = aprobado (badge verde)
- [ ] Score <80% = no aprobado (badge rojo, opción de reintentar)
- [ ] "Revisar respuestas" muestra cada pregunta con correcta/incorrecta
- [ ] "Volver al módulo" navega de vuelta

### Sidebar
- [ ] Visible en desktop (260px)
- [ ] Colapsable a iconos en tablet
- [ ] Drawer en mobile con hamburger menu
- [ ] Navegación: Home, Arquitecturas, Progreso
- [ ] Active state indica página actual
- [ ] User profile visible abajo

### General
- [ ] Tipografía: Plus Jakarta Sans para headings, Inter para body
- [ ] Colores según palette definida
- [ ] Spacing consistente con sistema 8px
- [ ] Hover states en todos los elementos interactivos
- [ ] Loading skeletons mientras cargan datos
- [ ] Error state para páginas no encontradas
- [ ] localStorage persiste progreso entre visitas
