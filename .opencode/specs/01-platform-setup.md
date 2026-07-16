# 01 — Feature: Platform Setup

## Problema

Necesitamos la estructura base del proyecto para comenzar a desarrollar features.

## Goal

Crear la base del proyecto con:
- Next.js 16 configurado
- Estructura de carpetas
- Git configurado con worktrees

## Scope

### In
- Next.js 16 con App Router
- Estructura de carpetas: `platform/`, `content/`, `.opencode/`
- Gitignore configurado para `.worktrees/`
- README con documentación básica

### Out
- Features funcionales
- Componentes UI
- Contenido educativo

## Criterios de Aceptación

- [ ] `npm install` funciona sin errores
- [ ] `npm run dev` levanta la app en localhost:3000
- [ ] `.worktrees/` está en gitignore
- [ ] Estructura de carpetas es correcta

## Agent Routing

- **Developer:** Implementa el setup base
- **QA:** Verifica que npm install y dev funcionen
- **Tech Lead:** Mergea a main
- **Architect:** Valida la estructura

## Verification

```bash
npm install
npm run dev
# Abrir http://localhost:3000
git status
```
