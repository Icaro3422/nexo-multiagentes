import { Theme } from "@/types";

function lessonContent({
  intro,
  points,
  example,
  quiz,
  mistakes,
  checklist,
}: {
  intro: string;
  points: string[];
  example: string;
  quiz: string[];
  mistakes: string[];
  checklist: string[];
}) {
  return `
    <div class="space-y-5">
      <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <p class="text-lg leading-8 text-slate-700">${intro}</p>
        <div class="mt-5 grid gap-3 md:grid-cols-2">
          ${points.map(point => `<div class="rounded-xl bg-blue-50 p-4 text-sm leading-6 text-blue-900">${point}</div>`).join("")}
        </div>
      </div>
      <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 class="text-lg font-bold text-slate-950">Ejemplo práctico</h3>
        <p class="mt-3 leading-7 text-slate-700">${example}</p>
      </div>
      <div class="grid gap-5 lg:grid-cols-3">
        <div class="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
          <h3 class="font-bold text-emerald-950">Qué debes recordar para el quiz</h3>
          <ul class="mt-3 space-y-2 text-sm leading-6 text-emerald-900">
            ${quiz.map(item => `<li>• ${item}</li>`).join("")}
          </ul>
        </div>
        <div class="rounded-2xl border border-amber-200 bg-amber-50 p-5">
          <h3 class="font-bold text-amber-950">Errores comunes</h3>
          <ul class="mt-3 space-y-2 text-sm leading-6 text-amber-900">
            ${mistakes.map(item => `<li>• ${item}</li>`).join("")}
          </ul>
        </div>
        <div class="rounded-2xl border border-slate-200 bg-white p-5">
          <h3 class="font-bold text-slate-950">Checklist de dominio</h3>
          <ul class="mt-3 space-y-2 text-sm leading-6 text-slate-700">
            ${checklist.map(item => `<li>✓ ${item}</li>`).join("")}
          </ul>
        </div>
      </div>
    </div>
  `;
}

export const themes: Theme[] = [
  {
    id: "clean-1-1",
    moduleId: "clean-1",
    title: "¿Qué es Clean Architecture?",
    content: lessonContent({
      intro: "Clean Architecture organiza el software para que las reglas de negocio vivan en el centro y los detalles técnicos queden en capas externas. Su meta no es crear más carpetas, sino reducir el acoplamiento para que el producto pueda cambiar sin reescribir el corazón del sistema.",
      points: [
        "Las reglas del negocio son el núcleo estable: decisiones, políticas, cálculos y restricciones que siguen siendo verdaderas aunque cambie la interfaz.",
        "Frameworks, bases de datos, APIs y pantallas son detalles reemplazables; deben adaptarse al negocio, no dominarlo.",
        "La arquitectura favorece alta cohesión: cada capa tiene una razón clara para cambiar.",
        "También busca bajo acoplamiento: una decisión técnica externa no debe forzar cambios profundos en todo el sistema.",
      ],
      example: "En una plataforma educativa, aprobar un quiz con 80% es una regla de negocio. Esa regla no debería depender de Next.js, localStorage o un botón. La UI solo captura respuestas; el núcleo decide si el intento aprueba.",
      quiz: [
        "El objetivo principal es separar responsabilidades en capas independientes.",
        "Una ventaja clave es alta cohesión y bajo acoplamiento.",
        "Clean Architecture no existe para reducir archivos ni para evitar interfaces.",
      ],
      mistakes: [
        "Confundir arquitectura limpia con una estructura rígida de carpetas.",
        "Poner lógica de negocio dentro de componentes visuales o controladores.",
        "Permitir que decisiones de frameworks dicten el modelo del dominio.",
      ],
      checklist: [
        "Puedes identificar qué código representa negocio puro.",
        "Puedes distinguir reglas centrales de detalles externos.",
        "Puedes explicar por qué desacoplar mejora testabilidad.",
      ],
    }),
    order: 1,
    hasQuiz: true,
  },
  {
    id: "clean-1-2",
    moduleId: "clean-1",
    title: "Capas y dependencias",
    content: lessonContent({
      intro: "La regla de dependencia es la idea central: el código solo debe depender hacia adentro. Las capas externas pueden conocer a las internas, pero las internas no deben conocer frameworks, bases de datos, pantallas ni proveedores externos.",
      points: [
        "Entities contienen reglas empresariales generales y son la parte más estable del sistema.",
        "Use Cases coordinan acciones específicas de la aplicación, como completar un tema o guardar un intento de quiz.",
        "Interface Adapters traducen datos entre el mundo externo y los casos de uso.",
        "Frameworks & Drivers contienen detalles como Next.js, localStorage, ORMs, APIs y librerías externas.",
      ],
      example: "Un componente React puede llamar un caso de uso para marcar un tema como completado. Ese caso de uso no debería importar React; solo recibe un identificador de tema y registra la intención.",
      quiz: [
        "Las dependencias apuntan hacia el centro, no hacia afuera.",
        "Clean Architecture puede tener cuatro o más capas conceptuales.",
        "Entities contienen las reglas de negocio más puras.",
      ],
      mistakes: [
        "Hacer que un caso de uso importe componentes de UI.",
        "Pensar que la base de datos es la capa central.",
        "Usar capas como nombres decorativos sin controlar dependencias reales.",
      ],
      checklist: [
        "Puedes ordenar las capas de adentro hacia afuera.",
        "Puedes explicar qué capa debe conocer a cuál.",
        "Puedes detectar una dependencia invertida incorrecta.",
      ],
    }),
    order: 2,
    hasQuiz: true,
  },
  {
    id: "clean-2-1",
    moduleId: "clean-2",
    title: "Entities",
    content: lessonContent({
      intro: "Las Entities representan reglas de negocio críticas y conceptos duraderos. Una Entity no es simplemente una fila de base de datos; es un objeto o modelo que mantiene invariantes importantes para el negocio.",
      points: [
        "Una Entity puede contener validaciones, cálculos, estados permitidos y reglas que no dependen de una pantalla.",
        "Debe mantenerse independiente de frameworks para poder probarse y evolucionar sin arrastrar infraestructura.",
        "Si una regla seguiría existiendo aunque cambie la app web por una app móvil, probablemente pertenece cerca de Entities.",
        "Las Entities reducen duplicación porque centralizan reglas que muchas interfaces pueden necesitar.",
      ],
      example: "Un intento de quiz puede tener una regla: score mayor o igual a 0.8 significa aprobado. Esa regla puede probarse sin navegador, sin servidor y sin base de datos.",
      quiz: [
        "Entities contienen reglas de negocio críticas.",
        "No deben depender de frameworks porque deben ser reemplazables y testeables.",
        "No son controladores de UI ni clases de base de datos por defecto.",
      ],
      mistakes: [
        "Llamar Entity a cualquier objeto que se guarda en SQL.",
        "Meter llamadas HTTP o imports de framework dentro de una Entity.",
        "Duplicar reglas de aprobación en varios componentes.",
      ],
      checklist: [
        "Puedes diferenciar Entity de DTO o registro de base de datos.",
        "Puedes explicar por qué una Entity debe ser fácil de testear.",
        "Puedes ubicar reglas críticas fuera de la UI.",
      ],
    }),
    order: 1,
    hasQuiz: true,
  },
  {
    id: "clean-2-2",
    moduleId: "clean-2",
    title: "Use Cases",
    content: lessonContent({
      intro: "Los Use Cases aplican reglas de negocio específicas de la aplicación. No representan una pantalla; representan una intención: completar un tema, registrar un resultado, calcular progreso o desbloquear un quiz.",
      points: [
        "Un Use Case recibe datos de entrada claros y produce una respuesta clara.",
        "Coordina Entities, repositorios e interfaces externas sin convertirse en infraestructura.",
        "Los repositorios abstraen acceso a datos para que el caso de uso no dependa de localStorage, SQL o APIs concretas.",
        "La independencia de la UI se logra colocando la UI en una capa exterior que llama al caso de uso.",
      ],
      example: "CompletarTema(themeId) puede validar que el tema exista, actualizar progreso y devolver el nuevo porcentaje. La pantalla solo muestra el resultado.",
      quiz: [
        "Use Cases aplican reglas de negocio específicas.",
        "Un Repository abstrae acceso a datos.",
        "La UI se mantiene independiente cuando vive en una capa exterior.",
      ],
      mistakes: [
        "Llamar Use Case a cualquier función auxiliar.",
        "Hacer que el caso de uso renderice componentes.",
        "Conectar el caso de uso directamente a una tecnología específica de persistencia.",
      ],
      checklist: [
        "Puedes nombrar un use case con un verbo de negocio.",
        "Puedes explicar qué dependencia debería ser una interfaz.",
        "Puedes separar coordinación de renderizado visual.",
      ],
    }),
    order: 2,
    hasQuiz: true,
  },
  {
    id: "hexagonal-1-1",
    moduleId: "hexagonal-1",
    title: "El dominio al centro",
    content: lessonContent({
      intro: "La arquitectura hexagonal pone el dominio en el centro y lo rodea con puertos y adaptadores. El dominio define qué necesita; los adaptadores explican cómo se conecta con HTTP, bases de datos, colas o interfaces.",
      points: [
        "El dominio es el centro protegido: lenguaje, reglas y casos relevantes para el negocio.",
        "Un puerto es un contrato de entrada o salida que expresa una capacidad necesaria.",
        "Los adaptadores viven fuera del dominio y traducen protocolos concretos hacia esos contratos.",
        "El dominio no debería saber si una petición vino de REST, CLI, cron o evento.",
      ],
      example: "El dominio define un puerto GuardarIntentoQuiz. Un adaptador puede implementarlo con localStorage durante el demo y otro con Postgres en producción.",
      quiz: [
        "La arquitectura hexagonal protege el dominio en el centro.",
        "Un puerto describe un contrato de entrada o salida.",
        "Un adaptador implementa o conecta un puerto.",
      ],
      mistakes: [
        "Hacer que el dominio dependa de Express, Next.js o Prisma.",
        "Confundir puerto con endpoint HTTP concreto.",
        "Crear adaptadores sin un contrato claro.",
      ],
      checklist: [
        "Puedes nombrar el dominio sin mencionar tecnología.",
        "Puedes identificar puertos de entrada y salida.",
        "Puedes explicar qué código es adaptador.",
      ],
    }),
    order: 1,
    hasQuiz: true,
  },
  {
    id: "hexagonal-1-2",
    moduleId: "hexagonal-1",
    title: "Puertos primarios y secundarios",
    content: lessonContent({
      intro: "Los puertos primarios permiten que actores externos inicien acciones del sistema. Los puertos secundarios permiten que el dominio pida capacidades externas sin conocer su implementación.",
      points: [
        "Un puerto primario suele iniciar un caso de uso: crear usuario, completar módulo, presentar quiz.",
        "Un puerto secundario representa algo que el dominio necesita: guardar datos, enviar email, publicar evento.",
        "Los puertos primarios miran hacia la aplicación; los secundarios miran desde la aplicación hacia servicios externos.",
        "Ambos puertos reducen acoplamiento porque el contrato queda separado del detalle técnico.",
      ],
      example: "TomarQuiz es un puerto primario porque inicia una acción. GuardarResultadoQuiz es secundario porque permite persistir el resultado sin decidir dónde.",
      quiz: [
        "Un puerto primario normalmente inicia un caso de uso.",
        "Un puerto describe un contrato, no una tecnología concreta.",
        "Aislar el dominio permite cambiar adaptadores sin tocar el core.",
      ],
      mistakes: [
        "Llamar primario a todo lo que sale del sistema.",
        "Diseñar puertos con nombres técnicos como saveToPostgres.",
        "Permitir que el contrato filtre detalles del proveedor.",
      ],
      checklist: [
        "Puedes clasificar un puerto como primario o secundario.",
        "Puedes nombrar puertos usando lenguaje de negocio.",
        "Puedes explicar cómo un puerto mejora reemplazabilidad.",
      ],
    }),
    order: 2,
    hasQuiz: true,
  },
  {
    id: "hexagonal-2-1",
    moduleId: "hexagonal-2",
    title: "Adaptadores de entrada",
    content: lessonContent({
      intro: "Un adaptador de entrada recibe una señal externa y la traduce a una llamada entendible por la aplicación. Su responsabilidad es convertir protocolos y formatos en intención de negocio.",
      points: [
        "HTTP controllers, handlers de eventos, comandos CLI y pantallas pueden funcionar como adaptadores de entrada.",
        "No deberían contener reglas de negocio profundas; deben validar formato, autenticar cuando corresponda y delegar.",
        "Un buen adaptador de entrada transforma datos externos en comandos claros para un caso de uso.",
        "Si cambia el protocolo externo, debería cambiar el adaptador, no el dominio.",
      ],
      example: "Un botón 'Hacer quiz' navega a una pantalla que actúa como adaptador de entrada: captura respuestas y llama la lógica de evaluación.",
      quiz: [
        "Un adaptador de entrada traduce un protocolo externo a intención de negocio.",
        "El detalle de framework debería quedar fuera del core.",
        "Los adaptadores permiten reemplazar canales de entrada.",
      ],
      mistakes: [
        "Meter cálculo de aprobación dentro del controlador.",
        "Pasar objetos HTTP completos hasta el dominio.",
        "Hacer que el caso de uso dependa del router.",
      ],
      checklist: [
        "Puedes detectar qué parte traduce entrada externa.",
        "Puedes separar validación técnica de regla de negocio.",
        "Puedes reemplazar HTTP por CLI sin cambiar el core.",
      ],
    }),
    order: 1,
    hasQuiz: true,
  },
  {
    id: "hexagonal-2-2",
    moduleId: "hexagonal-2",
    title: "Adaptadores de salida",
    content: lessonContent({
      intro: "Un adaptador de salida implementa una capacidad que el dominio necesita del mundo exterior. Puede guardar datos, enviar mensajes, llamar APIs o publicar eventos sin filtrar esos detalles al core.",
      points: [
        "El dominio pide una capacidad mediante un puerto secundario.",
        "El adaptador de salida implementa ese puerto con una tecnología concreta.",
        "Un cliente de Stripe, un repositorio Postgres o un publicador Kafka son adaptadores de salida.",
        "Usar interfaces permite cambiar implementaciones sin cambiar el caso de uso.",
      ],
      example: "Guardar progreso en localStorage y guardar progreso en una API remota pueden implementar el mismo puerto GuardarProgreso.",
      quiz: [
        "Un adaptador de salida implementa persistencia o servicios externos detrás de un puerto.",
        "Un cliente de Stripe es ejemplo de adaptador de salida.",
        "Las interfaces ayudan a reemplazar implementaciones.",
      ],
      mistakes: [
        "Nombrar el puerto por la herramienta concreta, como StripePaymentPort.",
        "Hacer que el dominio construya queries SQL.",
        "Crear un adaptador que también decide reglas de negocio.",
      ],
      checklist: [
        "Puedes nombrar adaptadores de salida en una app real.",
        "Puedes explicar qué contrato implementan.",
        "Puedes reemplazar una dependencia externa mentalmente.",
      ],
    }),
    order: 2,
    hasQuiz: true,
  },
  {
    id: "event-1-1",
    moduleId: "event-1",
    title: "Eventos de dominio",
    content: lessonContent({
      intro: "Un evento de dominio describe algo importante que ya ocurrió. No es una orden ni una intención futura; es un hecho que otros componentes pueden observar y usar para reaccionar.",
      points: [
        "Los eventos suelen nombrarse en pasado: UsuarioRegistrado, QuizAprobado, PagoRecibido.",
        "Un evento debe comunicar un cambio significativo del negocio.",
        "Los consumidores pueden reaccionar sin que el productor los conozca.",
        "Un buen evento reduce acoplamiento porque comunica hechos, no instrucciones específicas.",
      ],
      example: "Cuando un estudiante aprueba un quiz, el sistema puede publicar QuizAprobado. Un consumidor actualiza progreso y otro podría enviar una notificación.",
      quiz: [
        "Un evento describe algo que ya ocurrió.",
        "UsuarioRegistrado funciona mejor como nombre de evento que Procesar.",
        "Los eventos representan hechos de negocio relevantes.",
      ],
      mistakes: [
        "Nombrar eventos como comandos: Procesar, Crear, Enviar.",
        "Publicar eventos para detalles irrelevantes de UI.",
        "Incluir demasiada información técnica en el evento.",
      ],
      checklist: [
        "Puedes escribir eventos en pasado.",
        "Puedes distinguir evento de comando.",
        "Puedes explicar por qué un evento desacopla componentes.",
      ],
    }),
    order: 1,
    hasQuiz: true,
  },
  {
    id: "event-1-2",
    moduleId: "event-1",
    title: "Productores y consumidores",
    content: lessonContent({
      intro: "En una arquitectura orientada a eventos, los productores publican eventos y los consumidores reaccionan. El productor no necesita saber cuántos consumidores existen ni qué harán con el evento.",
      points: [
        "Un productor publica un evento cuando ocurre un hecho relevante.",
        "Un consumidor se suscribe o escucha eventos y ejecuta una reacción independiente.",
        "Este modelo permite agregar nuevas reacciones sin modificar al productor.",
        "El desacoplamiento por eventos facilita colaboración entre equipos y evolución incremental.",
      ],
      example: "El módulo de quizzes publica QuizAprobado. Un consumidor desbloquea el siguiente módulo y otro registra analítica. El quiz no conoce a ninguno.",
      quiz: [
        "Un productor publica eventos.",
        "Un consumidor reacciona a eventos.",
        "Los productores no necesitan conocer consumidores.",
      ],
      mistakes: [
        "Hacer que el productor llame directamente a todos los consumidores.",
        "Usar eventos para ocultar flujos que deberían ser transacciones simples.",
        "No documentar qué consumidores dependen de cada evento.",
      ],
      checklist: [
        "Puedes identificar productor y consumidor en un flujo.",
        "Puedes explicar qué dependencia se elimina.",
        "Puedes agregar una reacción nueva sin tocar el productor.",
      ],
    }),
    order: 2,
    hasQuiz: true,
  },
  {
    id: "event-2-1",
    moduleId: "event-2",
    title: "Idempotencia",
    content: lessonContent({
      intro: "La idempotencia significa que procesar la misma operación más de una vez no debe producir efectos duplicados o inconsistentes. En sistemas event-driven es crítica porque los mensajes pueden repetirse.",
      points: [
        "Un broker puede entregar el mismo evento más de una vez.",
        "Un consumidor idempotente reconoce eventos ya procesados o aplica cambios seguros.",
        "Los retries recuperan fallos temporales, pero exigen que repetir no rompa el estado.",
        "Sin idempotencia, un pago, email o actualización puede duplicarse accidentalmente.",
      ],
      example: "Si QuizAprobado llega dos veces, el progreso del módulo debe quedar aprobado una sola vez, no crear dos certificados ni duplicar métricas críticas.",
      quiz: [
        "Idempotencia es procesar repetido sin romper estado.",
        "Los retries importan porque fallos temporales pueden recuperarse.",
        "Procesar dos veces sin control puede duplicar efectos.",
      ],
      mistakes: [
        "Asumir que un mensaje siempre llegará exactamente una vez.",
        "Reintentar operaciones sin claves de deduplicación.",
        "Enviar efectos externos antes de confirmar si el evento ya fue procesado.",
      ],
      checklist: [
        "Puedes explicar por qué ocurren duplicados.",
        "Puedes diseñar una protección simple contra repetición.",
        "Puedes diferenciar retry seguro de duplicación peligrosa.",
      ],
    }),
    order: 1,
    hasQuiz: true,
  },
  {
    id: "event-2-2",
    moduleId: "event-2",
    title: "Consistencia eventual",
    content: lessonContent({
      intro: "La consistencia eventual acepta que distintas vistas del sistema no siempre se actualicen al mismo instante. En lugar de bloquear todo, los cambios se propagan mediante eventos y convergen con el tiempo.",
      points: [
        "Una lectura puede estar temporalmente desactualizada mientras consumidores procesan eventos.",
        "Este enfoque mejora desacoplamiento y resiliencia en flujos distribuidos.",
        "La observabilidad ayuda a entender dónde está cada evento y qué consumidor falló.",
        "El diseño debe comunicar estados intermedios al usuario cuando sea necesario.",
      ],
      example: "Después de aprobar un quiz, una vista de analítica puede tardar segundos en reflejar el avance. El progreso principal se actualiza primero y los reportes convergen después.",
      quiz: [
        "La consistencia eventual acepta retrasos entre vistas.",
        "La observabilidad ayuda a entender flujos asíncronos.",
        "El desacoplamiento mejora, pero hay que diseñar estados intermedios.",
      ],
      mistakes: [
        "Prometer actualización instantánea en todos los consumidores.",
        "No monitorear colas ni errores de procesamiento.",
        "Usar consistencia eventual donde el negocio exige atomicidad inmediata.",
      ],
      checklist: [
        "Puedes explicar convergencia eventual.",
        "Puedes nombrar una vista que puede retrasarse.",
        "Puedes decidir cuándo no conviene usar eventual consistency.",
      ],
    }),
    order: 2,
    hasQuiz: true,
  },
  {
    id: "micro-1-1",
    moduleId: "micro-1",
    title: "Bounded contexts",
    content: lessonContent({
      intro: "Un microservicio saludable representa una capacidad de negocio, no una capa técnica ni una tabla aislada. Los bounded contexts ayudan a encontrar límites donde el lenguaje, reglas y datos tienen coherencia propia.",
      points: [
        "Un bounded context define dónde un concepto tiene un significado específico.",
        "Separar por capacidad de negocio evita servicios anémicos que dependen demasiado entre sí.",
        "Los límites deben reflejar equipos, decisiones y cambios reales del negocio.",
        "Un mal límite crea acoplamiento distribuido: muchos servicios pequeños que deben cambiar juntos.",
      ],
      example: "En educación, Quiz, Progreso y Catálogo pueden parecer datos relacionados, pero podrían tener límites distintos si cambian por razones distintas y pertenecen a equipos distintos.",
      quiz: [
        "Un microservicio debería representar una capacidad de negocio.",
        "Bounded contexts ayudan a encontrar límites naturales.",
        "Un buen límite suele ser por capacidad de negocio, no por capa técnica.",
      ],
      mistakes: [
        "Crear un servicio por tabla.",
        "Separar controllers, services y repositories en microservicios distintos.",
        "Ignorar el lenguaje del dominio al definir límites.",
      ],
      checklist: [
        "Puedes proponer un límite por capacidad.",
        "Puedes detectar un servicio demasiado técnico.",
        "Puedes explicar qué significa acoplamiento distribuido.",
      ],
    }),
    order: 1,
    hasQuiz: true,
  },
  {
    id: "micro-1-2",
    moduleId: "micro-1",
    title: "Autonomía real",
    content: lessonContent({
      intro: "La promesa de microservicios es autonomía: un servicio debería poder evolucionar, probarse, desplegarse y observarse con mínima coordinación. Sin autonomía, solo se distribuye la complejidad.",
      points: [
        "Autonomía implica despliegue independiente y ownership claro.",
        "Cada servicio necesita contratos explícitos con sus consumidores.",
        "Compartir demasiado modelo o base de datos reduce independencia real.",
        "La observabilidad es parte de la autonomía porque permite operar sin adivinar.",
      ],
      example: "Un servicio de Progreso debería poder cambiar su estrategia interna de cálculo sin exigir cambios en Quiz, siempre que mantenga el contrato que los demás consumen.",
      quiz: [
        "Autonomía real implica despliegue independiente.",
        "Un riesgo de malos límites es acoplamiento distribuido.",
        "Microservicios no eliminan coordinación si los contratos son débiles.",
      ],
      mistakes: [
        "Creer que separar repositorios automáticamente crea autonomía.",
        "Compartir una base de datos como integración principal.",
        "No asignar ownership claro por servicio.",
      ],
      checklist: [
        "Puedes evaluar si un servicio se despliega solo.",
        "Puedes identificar una dependencia que rompe autonomía.",
        "Puedes explicar por qué observabilidad sostiene operación independiente.",
      ],
    }),
    order: 2,
    hasQuiz: true,
  },
  {
    id: "micro-2-1",
    moduleId: "micro-2",
    title: "Contratos entre servicios",
    content: lessonContent({
      intro: "APIs, eventos y esquemas son contratos entre servicios. Un contrato define qué espera un consumidor y qué promete un productor. Cambiarlo sin estrategia puede romper sistemas que ni siquiera están en el mismo repositorio.",
      points: [
        "Un contrato puede ser REST, GraphQL, evento, esquema de mensaje o archivo compartido.",
        "Versionado y compatibilidad permiten evolucionar sin romper consumidores existentes.",
        "Los cambios aditivos suelen ser más seguros que renombrar o eliminar campos.",
        "Documentar contratos reduce coordinación informal y sorpresas en despliegues.",
      ],
      example: "Si Progreso publica ModuloCompletado con moduleId y userId, eliminar userId rompe consumidores de analítica. Una versión nueva o un campo adicional evita el corte brusco.",
      quiz: [
        "APIs, eventos y esquemas son contratos.",
        "Versionado y compatibilidad ayudan a cambiar sin romper consumidores.",
        "La comunicación entre servicios debe cuidar contratos y operación.",
      ],
      mistakes: [
        "Cambiar payloads sin revisar consumidores.",
        "Asumir que todos despliegan al mismo tiempo.",
        "No distinguir cambios compatibles de cambios rompientes.",
      ],
      checklist: [
        "Puedes identificar el contrato de una integración.",
        "Puedes proponer una evolución compatible.",
        "Puedes explicar por qué versionar evita rupturas.",
      ],
    }),
    order: 1,
    hasQuiz: true,
  },
  {
    id: "micro-2-2",
    moduleId: "micro-2",
    title: "Observabilidad distribuida",
    content: lessonContent({
      intro: "En microservicios, una solicitud puede cruzar varios procesos, redes y equipos. La observabilidad distribuida permite entender qué pasó sin entrar manualmente a cada servicio.",
      points: [
        "Las trazas distribuidas permiten seguir una solicitud entre servicios.",
        "Los logs explican eventos específicos y deben incluir IDs de correlación.",
        "Las métricas muestran salud, latencia, errores y saturación del sistema.",
        "Sin observabilidad, el sistema se vuelve opaco y los fallos parciales son difíciles de diagnosticar.",
      ],
      example: "Cuando un usuario completa un módulo, la solicitud puede tocar UI, progreso, quiz y analítica. Un trace permite ver qué servicio agregó latencia o falló.",
      quiz: [
        "Las trazas distribuidas permiten seguir solicitudes entre servicios.",
        "Sin observabilidad distribuida, el sistema se vuelve opaco.",
        "Logs, métricas y trazas cumplen roles distintos y complementarios.",
      ],
      mistakes: [
        "Depender solo de console.log local.",
        "No propagar IDs de correlación.",
        "Medir únicamente disponibilidad y olvidar latencia o errores por dependencia.",
      ],
      checklist: [
        "Puedes diferenciar log, métrica y traza.",
        "Puedes explicar cómo seguir una solicitud distribuida.",
        "Puedes nombrar qué medirías para operar un servicio.",
      ],
    }),
    order: 2,
    hasQuiz: true,
  },
];
