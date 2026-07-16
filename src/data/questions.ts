import { Question } from "@/types";

export const questions: Question[] = [
  // Quiz clean-1
  {
    id: "clean-1-q1",
    quizId: "clean-1-quiz",
    text: "¿Cuál es el objetivo principal de Clean Architecture?",
    options: [
      "Aumentar la velocidad de compilación",
      "Separar responsabilidades en capas independientes",
      "Reducir el número de archivos",
      "Evitar usar interfaces"
    ],
    correctIndex: 1,
    order: 1
  },
  {
    id: "clean-1-q2",
    quizId: "clean-1-quiz",
    text: "¿Hacia dónde apuntan las dependencias en Clean Architecture?",
    options: [
      "Hacia afuera",
      "Hacia la capa de datos",
      "Hacia el centro (capas internas)",
      "Hacia cualquier capa"
    ],
    correctIndex: 2,
    order: 2
  },
  {
    id: "clean-1-q3",
    quizId: "clean-1-quiz",
    text: "¿Cuántas capas principales tiene Clean Architecture?",
    options: [
      "2",
      "3",
      "4 o más",
      "1 sola"
    ],
    correctIndex: 2,
    order: 3
  },
  {
    id: "clean-1-q4",
    quizId: "clean-1-quiz",
    text: "¿Qué capa contiene las reglas de negocio puras?",
    options: [
      "Frameworks & Drivers",
      "Interface Adapters",
      "Application Business Rules",
      "Entities"
    ],
    correctIndex: 3,
    order: 4
  },
  {
    id: "clean-1-q5",
    quizId: "clean-1-quiz",
    text: "¿Cuál es una ventaja de Clean Architecture?",
    options: [
      "Código más difícil de testear",
      "Alta cohesión y bajo acoplamiento",
      "Todo en un solo archivo",
      "No necesita pruebas"
    ],
    correctIndex: 1,
    order: 5
  },
  // Quiz clean-2
  {
    id: "clean-2-q1",
    quizId: "clean-2-quiz",
    text: "¿Qué son las Entities en Clean Architecture?",
    options: [
      "Clases de base de datos",
      "Objetos que contienen reglas de negocio críticas",
      "Controladores de UI",
      "Funciones auxiliares"
    ],
    correctIndex: 1,
    order: 1
  },
  {
    id: "clean-2-q2",
    quizId: "clean-2-quiz",
    text: "¿Qué son los Use Cases?",
    options: [
      "Representaciones de la base de datos",
      "Casos de prueba automatizados",
      "Aplicadores de reglas de negocio específicas",
      "Componentes visuales"
    ],
    correctIndex: 2,
    order: 2
  },
  {
    id: "clean-2-q3",
    quizId: "clean-2-quiz",
    text: "¿Por qué las entities no deben depender de frameworks?",
    options: [
      "Porque son muy grandes",
      "Porque deben ser reemplazables",
      "Porque los frameworks son más importantes",
      "No hay razón técnica"
    ],
    correctIndex: 1,
    order: 3
  },
  {
    id: "clean-2-q4",
    quizId: "clean-2-quiz",
    text: "¿Cuál es la responsabilidad del Repository?",
    options: [
      "Ejecutar reglas de negocio",
      "Definir la base de datos",
      "Abstraer el acceso a datos",
      "Renderizar componentes"
    ],
    correctIndex: 2,
    order: 4
  },
  {
    id: "clean-2-q5",
    quizId: "clean-2-quiz",
    text: "¿Cómo se logra la independencia de la UI?",
    options: [
      "Usando muchos eventos",
      "Creando capas muy gruesas",
      "Separando la UI en una capa exterior",
      "Eliminando las interfaces"
    ],
    correctIndex: 2,
    order: 5
  },
  // Quiz hexagonal-1
  {
    id: "hexagonal-1-q1",
    quizId: "hexagonal-1-quiz",
    text: "¿Qué protege la arquitectura hexagonal en el centro?",
    options: ["La base de datos", "El dominio", "El framework web", "Los estilos de UI"],
    correctIndex: 1,
    order: 1
  },
  {
    id: "hexagonal-1-q2",
    quizId: "hexagonal-1-quiz",
    text: "¿Qué describe un puerto?",
    options: ["Un contrato de entrada o salida", "Una tabla SQL", "Un componente visual", "Una librería externa"],
    correctIndex: 0,
    order: 2
  },
  {
    id: "hexagonal-1-q3",
    quizId: "hexagonal-1-quiz",
    text: "¿Qué inicia normalmente un puerto primario?",
    options: ["Una migración", "Un caso de uso", "Un archivo CSS", "Un índice de base de datos"],
    correctIndex: 1,
    order: 3
  },
  {
    id: "hexagonal-1-q4",
    quizId: "hexagonal-1-quiz",
    text: "¿Qué ventaja tiene aislar el dominio?",
    options: ["Evita pruebas", "Permite cambiar adaptadores sin tocar el core", "Elimina todos los errores", "Hace obligatoria una base de datos"],
    correctIndex: 1,
    order: 4
  },
  {
    id: "hexagonal-1-q5",
    quizId: "hexagonal-1-quiz",
    text: "¿Cuál elemento implementa un puerto?",
    options: ["Un adaptador", "Un commit", "Un color", "Un navegador"],
    correctIndex: 0,
    order: 5
  },
  // Quiz hexagonal-2
  {
    id: "hexagonal-2-q1",
    quizId: "hexagonal-2-quiz",
    text: "¿Qué hace un adaptador de entrada?",
    options: ["Traduce un protocolo externo a intención de negocio", "Ejecuta CSS", "Define la memoria del servidor", "Reemplaza todos los tests"],
    correctIndex: 0,
    order: 1
  },
  {
    id: "hexagonal-2-q2",
    quizId: "hexagonal-2-quiz",
    text: "¿Qué hace un adaptador de salida?",
    options: ["Renderiza títulos", "Implementa persistencia o servicios externos detrás de un puerto", "Decide la tipografía", "Borra el dominio"],
    correctIndex: 1,
    order: 2
  },
  {
    id: "hexagonal-2-q3",
    quizId: "hexagonal-2-quiz",
    text: "¿Qué detalle debería quedar fuera del core?",
    options: ["Reglas de negocio", "Casos de uso", "Proveedor de base de datos", "Modelo mental del dominio"],
    correctIndex: 2,
    order: 3
  },
  {
    id: "hexagonal-2-q4",
    quizId: "hexagonal-2-quiz",
    text: "¿Por qué usar interfaces para integraciones?",
    options: ["Para acoplar más capas", "Para poder reemplazar implementaciones", "Para eliminar módulos", "Para evitar nombres claros"],
    correctIndex: 1,
    order: 4
  },
  {
    id: "hexagonal-2-q5",
    quizId: "hexagonal-2-quiz",
    text: "¿Cuál es un ejemplo de adaptador de salida?",
    options: ["Un cliente de Stripe", "Un título H1", "Un badge de progreso", "Un viewport"],
    correctIndex: 0,
    order: 5
  },
  // Quiz event-1
  {
    id: "event-1-q1",
    quizId: "event-1-quiz",
    text: "¿Qué describe un evento de dominio?",
    options: ["Algo que ya ocurrió", "Una pantalla futura", "Una variable CSS", "Una dependencia npm"],
    correctIndex: 0,
    order: 1
  },
  {
    id: "event-1-q2",
    quizId: "event-1-quiz",
    text: "¿Qué hace un productor de eventos?",
    options: ["Consume estilos", "Publica eventos", "Bloquea consumidores", "Elimina trazas"],
    correctIndex: 1,
    order: 2
  },
  {
    id: "event-1-q3",
    quizId: "event-1-quiz",
    text: "¿Qué hace un consumidor?",
    options: ["Reacciona a eventos", "Compila Tailwind", "Cambia el navegador", "Define tipografías"],
    correctIndex: 0,
    order: 3
  },
  {
    id: "event-1-q4",
    quizId: "event-1-quiz",
    text: "¿Cuál es una ventaja del desacoplamiento por eventos?",
    options: ["Menos independencia", "Menos reacción asíncrona", "Productores no necesitan conocer consumidores", "Todo queda en un único proceso"],
    correctIndex: 2,
    order: 4
  },
  {
    id: "event-1-q5",
    quizId: "event-1-quiz",
    text: "¿Cuál nombre funciona mejor como evento?",
    options: ["Procesar", "UsuarioRegistrado", "BotónAzul", "Servicio"],
    correctIndex: 1,
    order: 5
  },
  // Quiz event-2
  {
    id: "event-2-q1",
    quizId: "event-2-quiz",
    text: "¿Qué significa idempotencia?",
    options: ["Procesar repetido sin romper estado", "Evitar eventos", "Cambiar colores", "Eliminar colas"],
    correctIndex: 0,
    order: 1
  },
  {
    id: "event-2-q2",
    quizId: "event-2-quiz",
    text: "¿Qué acepta la consistencia eventual?",
    options: ["Que todas las vistas actualicen instantáneamente", "Que algunas vistas se actualicen con retraso", "Que no existan errores", "Que no haya contratos"],
    correctIndex: 1,
    order: 2
  },
  {
    id: "event-2-q3",
    quizId: "event-2-quiz",
    text: "¿Por qué importan los retries?",
    options: ["Porque los mensajes siempre fallan permanentemente", "Porque fallos temporales pueden recuperarse", "Porque eliminan logs", "Porque reemplazan tests"],
    correctIndex: 1,
    order: 3
  },
  {
    id: "event-2-q4",
    quizId: "event-2-quiz",
    text: "¿Qué ayuda a entender flujos asíncronos?",
    options: ["Observabilidad", "Menos logs", "Variables globales", "Acoplamiento fuerte"],
    correctIndex: 0,
    order: 4
  },
  {
    id: "event-2-q5",
    quizId: "event-2-quiz",
    text: "¿Qué riesgo aparece si un evento se procesa dos veces sin control?",
    options: ["Duplicar efectos", "Mejorar tipografía", "Reducir complejidad siempre", "Eliminar persistencia"],
    correctIndex: 0,
    order: 5
  },
  // Quiz micro-1
  {
    id: "micro-1-q1",
    quizId: "micro-1-quiz",
    text: "¿Qué debería representar un microservicio?",
    options: ["Una capacidad de negocio", "Una clase CSS", "Una tabla aislada siempre", "Un componente React"],
    correctIndex: 0,
    order: 1
  },
  {
    id: "micro-1-q2",
    quizId: "micro-1-quiz",
    text: "¿Para qué sirven los bounded contexts?",
    options: ["Encontrar límites naturales", "Evitar comunicación", "Crear estilos", "Borrar contratos"],
    correctIndex: 0,
    order: 2
  },
  {
    id: "micro-1-q3",
    quizId: "micro-1-quiz",
    text: "¿Qué indica autonomía real?",
    options: ["Despliegue independiente", "Una sola base compartida por todo", "Cambios coordinados siempre", "Sin observabilidad"],
    correctIndex: 0,
    order: 3
  },
  {
    id: "micro-1-q4",
    quizId: "micro-1-quiz",
    text: "¿Qué límite suele ser mejor?",
    options: ["Por capa técnica", "Por color de UI", "Por capacidad de negocio", "Por tamaño de archivo"],
    correctIndex: 2,
    order: 4
  },
  {
    id: "micro-1-q5",
    quizId: "micro-1-quiz",
    text: "¿Cuál es un riesgo de microservicios mal delimitados?",
    options: ["Acoplamiento distribuido", "Menos coordinación", "Dominio más claro siempre", "Cero latencia"],
    correctIndex: 0,
    order: 5
  },
  // Quiz micro-2
  {
    id: "micro-2-q1",
    quizId: "micro-2-quiz",
    text: "¿Qué son APIs, eventos y esquemas entre servicios?",
    options: ["Contratos", "Colores", "Tipografías", "Atajos del navegador"],
    correctIndex: 0,
    order: 1
  },
  {
    id: "micro-2-q2",
    quizId: "micro-2-quiz",
    text: "¿Qué ayuda a cambiar contratos sin romper consumidores?",
    options: ["Versionado y compatibilidad", "Eliminar tests", "Cambios sorpresa", "Ocultar documentación"],
    correctIndex: 0,
    order: 2
  },
  {
    id: "micro-2-q3",
    quizId: "micro-2-quiz",
    text: "¿Qué permite seguir una solicitud entre servicios?",
    options: ["Trazas distribuidas", "Solo CSS", "Un único console.log", "Menos métricas"],
    correctIndex: 0,
    order: 3
  },
  {
    id: "micro-2-q4",
    quizId: "micro-2-quiz",
    text: "¿Qué pasa sin observabilidad distribuida?",
    options: ["El sistema se vuelve opaco", "Los servicios desaparecen", "Los contratos mejoran solos", "La latencia baja siempre"],
    correctIndex: 0,
    order: 4
  },
  {
    id: "micro-2-q5",
    quizId: "micro-2-quiz",
    text: "¿Qué debe cuidarse en comunicación entre servicios?",
    options: ["Contratos y operación", "Solo el color del botón", "Evitar toda documentación", "Ignorar fallos parciales"],
    correctIndex: 0,
    order: 5
  }
];
