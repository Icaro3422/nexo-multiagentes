# Nexo Multiagentes

Plataforma educativa para aprender arquitecturas de software — desarrollada con workflow de agentes AI y Git Worktrees.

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

## Workflow: Git Worktrees + Agentes

```
1. Architect → Crea spec en SPEC.md
2. Developer → Worktree por feature → Implementa
3. QA Reviewer → Revisa en su worktree
4. Tech Lead → Mergea a main
```

### Comandos principales

```bash
# Ver worktrees activos
git worktree list

# Crear worktree para feature
git worktree add ../feature-nombre -b feature/nombre

# Merge a main (desde main)
git checkout main && git merge feature/nombre

# Limpiar después de merge
git worktree remove ../feature-nombre && git branch -d feature-nombre
```

---

## Specs y Skills

- **Specs:** Creados por Architect en `SPEC.md` antes de implementar
- **Skills:** `brainstorming`, `systematic-debugging`, `frontend-design`, `test-driven-development`, `requesting-code-review`

---

## Cmds

```bash
npm run dev      # Desarrollo en localhost:3000
npm run build    # Build de producción
npm run lint     # Linting
```

---

*Para Fundación Nexo — 2026*
