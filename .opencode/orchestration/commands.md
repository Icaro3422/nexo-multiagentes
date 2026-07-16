# Orchestration Commands

## Git Worktree Commands

```bash
# Ver worktrees activos
git worktree list

# Crear worktree para feature
git worktree add .worktrees/nexo-X -b feature/X

# Ver estado del repo
git status
git branch -a

# Hacer cambios y commit
git add .
git commit -m "feat: descripción"

# Merge a main (desde main)
git checkout main
git pull origin main
git merge feature/X

# Push
git push origin main

# Limpiar después de merge
git worktree remove .worktrees/nexo-X
git branch -d feature/X
```

## Workflow Commands

### Developer

```bash
# 1. Crear worktree
git worktree add .worktrees/nexo-X -b feature/X

# 2. Trabajar en feature
cd .worktrees/nexo-X
# ... implementar ...

# 3. Commit
git add . && git commit -m "feat: descripción"

# 4. Notificar a QA
```

### QA Reviewer

```bash
# 1. Fetch y checkout al feature
git fetch origin feature/X
git checkout feature/X

# 2. Leer spec
cat .opencode/specs/NN-feature-name.md

# 3. Revisar código
git diff main...feature/X

# 4. Verificar tests
npm test

# 5. Decidir: APPROVED o REQUEST_CHANGES
```

### Tech Lead

```bash
# 1. Checkout a main
git checkout main
git pull origin main

# 2. Merge feature
git merge feature/X

# 3. Verificar
npm test
npm run build

# 4. Push
git push origin main

# 5. Notificar a Architect
```

### Architect

```bash
# 1. Verificar integración
git log --oneline -5
git diff main...feature/X

# 2. Limpiar branch
git branch -d feature/X

# 3. Actualizar estado del spec
```

## Orchestrator Commands

### Leer estado
```bash
cat .opencode/orchestration/state.json
```

### Iniciar nuevo feature
```bash
# 1. Architect crea spec
# 2. Orchestrator inicializa state:
cat > /tmp/feature-init.json << 'EOF'
{
  "status": "in_progress",
  "current_stage": "development",
  "next_agent": "developer",
  "history": [{ "stage": "planning", "agent": "architect", "completed": "2026-07-14T..." }]
}
EOF

# 3. Agregar al state.json
```

### Flujo automático (el orchestrator lee state y dispatchea)

```
Developer termina → actualiza state (status: in_review, next: qa-reviewer)
     ↓
QA detecta next:qa → hace review → actualiza state (status: approved/ rejected)
     ↓
Tech Lead detecta next:tech-lead → mergea → actualiza state (status: merged)
     ↓
Architect detecta next:architect → valida → status: complete
```

## Quick Reference

| Rol | Acción | Comando |
|-----|---------|---------|
| Dev | Crear worktree | `git worktree add .worktrees/nexo-X -b feature/X` |
| Dev | Ver worktrees | `git worktree list` |
| Dev | Commit | `git add . && git commit -m "feat: X"` |
| QA | Fetch feature | `git fetch origin feature/X` |
| QA | Checkout | `git checkout feature/X` |
| QA | Ver diff | `git diff main...feature/X` |
| TL | Merge | `git checkout main && git merge feature/X` |
| TL | Push | `git push origin main` |
| Arch | Validar | Revisar integración |
| Orch | Ver estado | `cat .opencode/orchestration/state.json` |
