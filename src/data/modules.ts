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
  },
  {
    id: "hexagonal-1",
    architectureId: "hexagonal",
    title: "Puertos, adaptadores y dominio",
    description: "Aprende a aislar el dominio detrás de contratos explícitos.",
    order: 1,
    themes: []
  },
  {
    id: "hexagonal-2",
    architectureId: "hexagonal",
    title: "Integraciones sin acoplar el core",
    description: "Conecta bases de datos, APIs y UI sin filtrar detalles al dominio.",
    order: 2,
    themes: []
  },
  {
    id: "event-1",
    architectureId: "event-driven",
    title: "Eventos como lenguaje del sistema",
    description: "Define eventos de dominio, productores y consumidores confiables.",
    order: 1,
    themes: []
  },
  {
    id: "event-2",
    architectureId: "event-driven",
    title: "Consistencia eventual y resiliencia",
    description: "Entiende retries, idempotencia y flujos asíncronos observables.",
    order: 2,
    themes: []
  },
  {
    id: "micro-1",
    architectureId: "microservices",
    title: "Límites de servicio",
    description: "Usa capacidades de negocio para separar servicios con sentido.",
    order: 1,
    themes: []
  },
  {
    id: "micro-2",
    architectureId: "microservices",
    title: "Comunicación y operación",
    description: "Diseña contratos, despliegues y observabilidad para equipos autónomos.",
    order: 2,
    themes: []
  }
];
