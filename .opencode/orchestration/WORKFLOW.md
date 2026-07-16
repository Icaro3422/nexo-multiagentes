# WORKFLOW: Desarrollo en Paralelo con Git Worktrees

## Concepto 

Sistema de desarrollo donde múltiples features se implementan en paralelo usando git worktrees. Cada feature requiere validación humana en cada etapa.

```
estudio/
└── .worktrees/
    ├── nexo-multiagentes/      ← Repo principal (main)
    ├── nexo-auth/            ← Worktree feature/auth
    ├── nexo-dashboard/       ← Worktree feature/dashboard
    └── nexo-api/             ← Worktree feature/api
```

```
┌─────────────────────────────────────────────────────────────────┐
│                     REPO PRINCIPAL (main)                        │
│  .opencode/                                                     │
│  ├── specs/          ← Specs de features a desarrollar         │
│  ├── roles/          ← Definiciones de roles                    │
│  ├── agents/         ← Agentes para cada rol                    │
│  └── orchestration/   ← Workflow y comandos                    │
└─────────────────────────────────────────────────────────────────┘
         │
         ├──▶ Terminal 1: .worktrees/nexo-auth/
         │      DEVELOPER → QA → TECH LEAD → ARCHITECT
         │
         ├──▶ Terminal 2: .worktrees/nexo-dashboard/
         │      DEVELOPER → QA → TECH LEAD → ARCHITECT
         │
         └──▶ Terminal 3: .worktrees/nexo-api/
                DEVELOPER → QA → TECH LEAD → ARCHITECT
```

---

## Roles y Responsabilidades

| Rol | Responsabilidad | En Terminal |
|-----|-----------------|-------------|
| **Developer** | Implementa según spec | Cada feature tiene su terminal |
| **QA Reviewer** | Revisa calidad, approve/reject | Terminal dedicada |
| **Tech Lead** | Coordina, mergea branches | Terminal dedicada |
| **Architect** | Valida specs y arquitectura | Terminal dedicada |
| **Orchestrator** | Coordina flujo entre agentes | Lee state.json y dispatchea |

---

## Orchestrator (Conductor)

El orchestrator es el "cerebro" que mantiene el flujo:

```
.state.json ← Estado centralizado
     │
     ├── Lee: ¿qué feature está listo?
     ├── Decide: ¿qué agente debe correr?
     ├── Dispatch: opencode --agent {agente} --feature {nombre}
     └── Actualiza state con resultado
```

### Stages del Orchestrator

```
planning → development → qa_review → integration → validation → complete
     │           │             │            │            │
     ▼           ▼             ▼            ▼            ▼
 architect   developer    qa-reviewer  tech-lead   architect
```

### State File (state.json)

```json
{
  "features": {
    "auth": {
      "status": "in_review",
      "current_stage": "qa_review",
      "next_agent": "qa-reviewer",
      "commits": ["abc123"],
      "qa_result": null,
      "history": [
        { "stage": "planning", "agent": "architect", "completed": "..." },
        { "stage": "development", "agent": "developer", "completed": "..." }
      ]
    }
  }
}
```

### Flujo Encadenado

```
1. Developer termina → actualiza state (next: qa-reviewer)
                          ↓
2. Orchestrator detecta → dispatch qa-reviewer
                          ↓
3. QA aprueba → actualiza state (next: tech-lead)
                          ↓
4. Orchestrator detecta → dispatch tech-lead
                          ↓
5. Tech Lead mergea → actualiza state (next: architect)
                          ↓
6. Orchestrator detecta → dispatch architect
                          ↓
7. Architect valida → status: complete
```

---

## Flujo de Trabajo

### Etapa 1: Planning (Architect)
```
1. Architect → Crea/actualiza spec en .opencode/specs/
2. Architect → Define: qué, cómo, criterios de aceptación
3. Architect → Pasa a Developer
```

### Etapa 2: Development (Developer)
```
1. Developer → Crea worktree desde main
   git worktree add .worktrees/nexo-X -b feature/X

2. Developer → Checkout a branch feature/X

3. Developer → Lee spec y implementa

4. Developer → Commit
   git add . && git commit -m "feat: descripción"
```

### Etapa 3: Review (QA Reviewer)
```
1. QA → Recibe notificación de que feature está listo

2. QA → Checkout a branch del feature
   git fetch origin feature/X
   git checkout feature/X

3. QA → Lee spec completo
   cat .opencode/specs/NN-feature-name.md

4. QA → Compara con implementación
   git diff main...feature/X

5. QA → DECIDE:
   - APPROVED → pasa a Tech Lead
   - REQUEST_CHANGES → vuelve a Developer
```

### Etapa 4: Integration (Tech Lead)
```
1. Tech Lead → Recibe feature APPROVED

2. Tech Lead → Fetch y merge a main
   git checkout main
   git pull origin main
   git merge feature/X

3. Tech Lead → Verifica que main siga funcionando
   npm test  # o el test correspondiente

4. Tech Lead → Push
   git push origin main

5. Tech Lead → Notifica a Architect
```

### Etapa 5: Validation (Architect)
```
1. Architect → Verifica que la integración es correcta

2. Architect → Valida que specs están cumplidos

3. Architect → Limpia branches en repo
   git branch -d feature/X

4. Architect → Actualiza estado en .opencode/specs/
```

---

## Comandos Git Esenciales

### Ver worktrees activos
```bash
git worktree list
```

### Crear worktree para feature
```bash
git worktree add .worktrees/nexo-auth -b feature/auth
```

### Cambiar entre worktrees
```bash
cd .worktrees/nexo-auth
```

### Ver estado de branches
```bash
git branch -a
git status
```

### Hacer merge
```bash
git checkout main
git pull origin main
git merge feature/auth
git push origin main
```

### Limpiar worktree después de merge
```bash
git worktree remove .worktrees/nexo-auth
git branch -d feature/auth
```

---

## Parallelización Real

Para desarrollar múltiples features en paralelo:

```bash
# Terminal 1: Feature Auth
git worktree add .worktrees/nexo-auth -b feature/auth
cd .worktrees/nexo-auth

# Terminal 2: Feature Dashboard
git worktree add .worktrees/nexo-dashboard -b feature/dashboard
cd .worktrees/nexo-dashboard

# Terminal 3: Feature API
git worktree add .worktrees/nexo-api -b feature/api
cd .worktrees/nexo-api
```

Cada terminal trabaja en su worktree independently.
QA revisa cada uno. Tech Lead mergea cuando están approved.

---

## Estructura de Specs

```markdown
# {NN} — {Nombre del Feature}

## Problema
{Qué problema resuelve}

## Goal
{Objetivo del feature}

## Scope
### In
- {cosa 1}
- {cosa 2}

### Out
- {cosa excluida}

## Criterios de Aceptación
- [ ] {criterio 1}
- [ ] {criterio 2}

## Agent Routing
- Developer: {nombre del developer}
- QA: {nombre del QA}
- Tech Lead: {nombre del tech lead}
```

---

## Ejemplo: Feature Auth

### Step 1: Architect crea spec
```bash
# En repo principal
# Crea 01-feature-auth.spec.md
```

### Step 2: Developer crea worktree
```bash
git worktree add .worktrees/nexo-auth -b feature/auth
cd .worktrees/nexo-auth
# Implementa...
git add . && git commit -m "feat: implement auth basic"
```

### Step 3: QA Review
```bash
# QA recibe notificación
git fetch origin feature/auth
git checkout feature/auth
# Lee spec, revisa código
# Approves o requests changes
```

### Step 4: Tech Lead merge
```bash
git checkout main
git pull origin main
git merge feature/auth
npm test
git push origin main
```

### Step 5: Architect valida
```bash
# Architect verifica integración
git log --oneline -5
# Limpia branch
git branch -d feature/auth
```

---

## Verificación

Antes de cada merge:
```bash
# En main después de merge
git status
npm test  # o el test que corresponda
```

Si pasa → feature merged
Si falla → vuelve al developer
