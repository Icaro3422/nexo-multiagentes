# Nexo Multiagentes

Plataforma educativa para aprender arquitecturas de software — desarrollada con workflow de agentes AI y Git Worktrees.

---

## Dominio

- **Propósito:** Plataforma educativa para aprender sobre diferentes arquitecturas de software
- **Problema que resuelve:** Saber cuándo usar cada arquitectura y cómo implementarla
- **Valor diferencial:** Aprender arquitecturas construidas por múltiples agentes (meta-aprendizaje práctico)
- **Referentes:** Ninguno definido por ahora

---

## Usuarios

- **Perfil:** Desarrolladores semi-senior y senior
- **Tipos de usuario:** 1 solo tipo (learner)
- **Progreso:** Temporal y local (localStorage/sesión, sin cuenta persistente)
- **Interacción:** Solo con la plataforma — los agentes NO están en runtime

---

## Features

1. Lista de arquitecturas por complejidad (fácil, media, difícil)
2. Vista por arquitectura con módulos/temas chekeables
3. Quiz de 5 preguntas al final de cada módulo
4. Material de estudio y visuales por tema
5. Checkbox de progreso por tema

---

## Arquitecturas a Cubrir

- Clean Architecture
- Hexagonal Architecture
- CQRS
- Monoliths
- _(otras se pueden agregar según necesidad)_

---

## Stack Tecnológico

| Tecnología | Uso |
|------------|-----|
| **Next.js 16** | Framework (App Router) |
| **TypeScript** | Tipado estático |
| **Tailwind CSS** | Styling |
| **Lucide React** | Iconos |
| **React 19** | UI library |
| **clsx + tailwind-merge** | Clases condicionales |

---

## Restricciones Técnicas

- **Stack:** TypeScript + Next.js 16
- **Hosting:** 100% local, NO se sube a Vercel ni ningún cloud
- **Compliance:** Ninguno (100% local)
- **Seguridad:** Ninguna (local, demo)
- **Presupuesto:** $0
- **Deadline:** Demo mañana

---

## Scope

- Sistema nuevo
- Sin integraciones externas
- Sin autenticación
- Sin multi-tenant

---

## Equipo

- 1 desarrollador (senior con experiencia previa en TS/Next.js)
- Agentes de desarrollo para codificar cada feature
- Stack conservador

---

## Métricas No Funcionales

- Rendimiento: No crítico
- Disponibilidad: Solo demo
- Concurrencia: 1 usuario
- Recuperación ante desastres: Ninguna
- Multi-tenant: No

---

## Estrategia

- Monolito Next.js
- Prioridad: Velocidad para la demo, no escalabilidad
- Open-source
- Ownership: Un solo equipo, un solo usuario

---

## Roles

| Rol | Responsabilidad |
|-----|-----------------|
| **Architect** | Define specs y valida arquitectura |
| **Developer** | Implementa features según specs |
| **QA Reviewer** | Revisa calidad del código |

---

## Workflow: Git Worktrees + Agentes

```
1. Architect → Crea spec en SPEC.md
2. Developer → Worktree por feature → Implementa
3. QA Reviewer → Revisa en su worktree
4. Tech Lead → Mergea a main
```

### Pasos para crear una feature

```bash
# 1. Crear worktree (aislado del main)
git worktree add ../feature-nombre -b feature/nombre

# 2. Trabajar en el worktree
cd ../feature-nombre
# ... implementar ...

# 3. Commit
git add . && git commit -m "feat: descripción"

# 4. Merge desde main
git checkout main
git merge feature/nombre

# 5. Limpiar
git worktree remove ../feature-nombre
git branch -d feature-nombre
```

### Ver worktrees activos

```bash
git worktree list
```

---

## OpenSpecs y Agentes

### Specs (SPEC.md)
- Documento único con diseño, componentes, y criterios de aceptación
- Creado por Architect antes de implementar
- Developer sigue el spec para implementar

### Skills Disponibles
- `brainstorming` — Para planificar features antes de implementar
- `systematic-debugging` — Para resolver bugs
- `frontend-design` — Para decisiones de diseño
- `test-driven-development` — Para escribir tests primero
- `requesting-code-review` — Para proceso de review

### Agents (OpenCode)
```
@developer "implementa la página de quiz"
@qa "revisame el componente QuizOption"
```

Cada agent trabaja en su contexto con el rol asignado.

---

## Estructura del Proyecto

```
nexo-multiagentes/
├── src/
│   ├── app/                      # Next.js App Router
│   │   ├── page.tsx              # Home
│   │   ├── architecture/[id]/     # Detalle de arquitectura
│   │   └── architecture/[id]/module/[moduleId]/  # Módulo + Quiz
│   ├── components/
│   │   ├── quiz/                 # QuizOption, QuizQuestion, QuizResults
│   │   ├── ui/                    # Button, Card, Progress
│   │   └── ThemeCheckbox.tsx, StudyMaterial.tsx
│   ├── hooks/
│   │   └── useProgress.ts         # Persistencia en localStorage
│   └── lib/
│       └── data.ts                # Datos estáticos de arquitecturas
├── SPEC.md                        # Spec completo del proyecto
└── package.json
```

---

## Cmds

```bash
npm run dev      # Desarrollo en localhost:3000
npm run build    # Build de producción
npm run lint     # Linting
```

---

*Para Fundación Nexo — 2026*
