# 02 — Feature: Multiagent Dispatch System

## Problema

Necesitamos un sistema para dispatchear múltiples agentes de AI que trabajen en paralelo.

## Goal

Crear un CLI simple que permita invocar agentes con sintaxis `@agente "tarea"` y que ejecute en worktrees aislados.

## Scope

### In
- CLI `dispatch.sh` con sintaxis `@agente "tarea"`
- Worktrees para: research, finance, outreach
- Scripts `run.sh` en cada worktree que simulen procesamiento
- Output en JSON por cada agente

### Out
- Integración real con LLMs (para specs futuros)
- Supervisor complejo

## Arquitectura

```
┌─────────────────────────────────────┐
│  dispatch.sh                         │
│  @research "tarea"                   │
│  @finance "tarea"                    │
│  @outreach "tarea"                  │
└─────────────────────────────────────┘
         │
         ├──▶ .worktrees/research/run.sh
         ├──▶ .worktrees/finance/run.sh
         └──▶ .worktrees/outreach/run.sh
```

## Criterios de Aceptación

- [ ] `./dispatch.sh @research "test"` funciona
- [ ] `./dispatch.sh @research "X" @finance "Y" @outreach "Z"` corre en paralelo
- [ ] Cada worktree genera su propio `output.json`
- [ ] `./dispatch.sh --status` muestra estado

## Agent Routing

- **Developer:** Implementa dispatch.sh y scripts
- **QA:** Verifica que dispatch funciona en paralelo
- **Tech Lead:** Mergea a main
- **Architect:** Valida arquitectura

## Verification

```bash
./dispatch.sh @research "Test Acme"
./dispatch.sh @research "X" @finance "Y" @outreach "Z"
./dispatch.sh --status
```
