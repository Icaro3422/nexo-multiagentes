import { Architecture } from "@/types";

export const architectures: Architecture[] = [
  {
    id: "clean",
    name: "Clean Architecture",
    description: "Separación en capas independientes con dependencias apuntando hacia el centro.",
    complexity: "medium",
    modules: []
  },
  {
    id: "hexagonal",
    name: "Hexagonal Architecture",
    description: "Diseña el dominio al centro y conecta el exterior mediante puertos y adaptadores.",
    complexity: "medium",
    modules: []
  },
  {
    id: "event-driven",
    name: "Event-Driven Architecture",
    description: "Modela sistemas desacoplados que reaccionan a eventos y flujos asíncronos.",
    complexity: "hard",
    modules: []
  },
  {
    id: "microservices",
    name: "Microservices Architecture",
    description: "Divide capacidades de negocio en servicios autónomos con límites claros.",
    complexity: "hard",
    modules: []
  }
];
