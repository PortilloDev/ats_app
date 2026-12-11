// Datos por defecto del CV. Se usan la primera vez o al pulsar "Restablecer".
// Puedes usar **negrita** en cualquier texto.
window.DEFAULT_CV = {
  version: 1,
  content: {
    firstName: "Iván",
    lastName: "Portillo Pérez",
    headline: "Senior PHP Backend Developer | PHP · Symfony · Laravel | Sistemas Distribuidos e IA Aplicada",
    summary: "Ingeniero de software con más de 8 años en PHP (Symfony, Laravel), especializado en sistemas distribuidos, mensajería asíncrona e integraciones con terceros en fintech B2B. DDD, hexagonal, CQRS y observabilidad, con trato directo con negocio y cliente. Base full-stack (JavaScript, React, Tailwind) y proyectos propios de IA aplicada con LLMs, embeddings y RAG.",
    main: [
      {
        title: "Experiencia laboral",
        items: [
          {
            dates: "ene. 2023 – actualidad",
            title: "PHP Backend Developer",
            subtitle: "O2O — One2One Digital Strategy, Madrid",
            description: "Plataforma fintech B2B que intermedia entre empresas y proveedores de tarjetas: emisión, saldos y conciliación.",
            bullets: [
              "Rediseñé el flujo core de pagos con DDD, hexagonal e idempotencia: +30% de líneas procesadas en el mismo tiempo, sin añadir infraestructura ni reprocesos.",
              "Migré la mensajería de Symfony Messenger a Azure Service Bus en producción: menor latencia, más volumen procesado y menos carga en sistema y base de datos.",
              "Lideré la relación técnica con el cliente (requisitos, demos) y mentoré a perfiles junior mediante code reviews."
            ]
          },
          {
            dates: "dic. 2021 – ene. 2023",
            title: "PHP Backend Developer",
            subtitle: "UNIR — La Universidad en Internet, Madrid",
            description: "",
            bullets: [
              "Lideré la migración del sistema legacy de consentimientos a Laravel con cumplimiento RGPD, sistemas en paralelo, cero pérdida de datos y sin interrupción del servicio.",
              "Desarrollé APIs REST y microservicios con RabbitMQ que procesaban miles de consentimientos sin pérdida de mensajes, mejorando el flujo de almacenamiento."
            ]
          },
          {
            dates: "abr. 2021 – dic. 2021",
            title: "Full-Stack Developer",
            subtitle: "Heartcoded S.L., Madrid",
            description: "",
            bullets: [
              "Aplicaciones web completas en Laravel y Symfony (backend y frontend) con integración de pagos (Stripe, PayPal) y Mailchimp."
            ]
          },
          {
            dates: "jun. 2016 – abr. 2021",
            title: "PHP Web Developer",
            subtitle: "Kuehne + Nagel, Madrid",
            description: "",
            bullets: [
              "Diseñé el CRM de almacén que sustituyó macros de Excel, VB.NET y webs dispersas, centralizando la operativa logística.",
              "Co-diseñé software y operación para la migración del almacén de Airbus (Getafe → Illescas) sin detener la operación, levantando requisitos con los equipos de operaciones.",
              "Desarrollo full-stack del CRM de almacén: backend en PHP e interfaces web en JavaScript y jQuery."
            ]
          },
          {
            dates: "2003 – 2016",
            title: "Trayectoria previa en logística y hostelería",
            subtitle: "Sector ferroviario, logística y restauración, Madrid",
            description: "",
            bullets: [
              "Responsable de Planificación de Pedidos y Entregas en fabricación de piezas para el sector ferroviario (2008–2016).",
              "Encargado de Almacén (2006–2008) y Gerente de Restaurante con un equipo de 20 personas (2003–2006)."
            ]
          }
        ]
      },
      {
        title: "Formación",
        items: [
          { dates: "2022 – actualidad", title: "Grado en Ingeniería Informática", subtitle: "UNED", description: "En curso.", bullets: [] },
          { dates: "1996 – 2002", title: "Técnico Superior en Informática (FP2)", subtitle: "I.E.S. Melchor Gaspar de Jovellanos", description: "", bullets: [] }
        ]
      },
      {
        title: "Proyectos de IA",
        items: [
          {
            dates: "actualidad",
            title: "Analizador de Vulnerabilidades y Rendimiento (Python)",
            subtitle: "",
            description: "Proyecto propio. Herramienta que lee métricas de Prometheus y analiza código con gpt-4o-mini para detectar vulnerabilidades y cuellos de botella en queries ante servicios lentos. Detectó 12 hallazgos en un repositorio propio, 3 de ellos reales y críticos.",
            bullets: []
          },
          {
            dates: "actualidad",
            title: "Asistente RAG de DevJourney",
            subtitle: "",
            description: "Chat integrado en el blog iabackendjourney.com que responde solo con el contenido de cada artículo y rechaza preguntas fuera de tema. Embeddings y respuesta con OpenAI (gpt-4o-mini), con pruebas puntuales con DeepSeek. Coste aproximado de 0,0009 € por conversación.",
            bullets: []
          }
        ]
      }
    ],
    side: [
      { type: "lines", title: "Contacto", lines: ["Fuenlabrada", "682 177 179", "ipp_1981@hotmail.com", "ivanportilloperez.com"] },
      { type: "links", title: "Enlaces", items: [{ label: "LinkedIn", url: "https://linkedin.com/in/ivan-portilloperez" }] },
      {
        type: "skills", title: "Habilidades",
        groups: [
          { title: "Backend", items: ["PHP 8", "Symfony", "Laravel", "Doctrine", "Python", "FastAPI", "SQL", "APIs REST", "SOAP"] },
          { title: "Frontend", items: ["JavaScript (ES6)", "React", "Tailwind CSS", "Bootstrap"] },
          { title: "IA Aplicada", items: ["OpenAI API (gpt-4o-mini, Embeddings)", "RAG", "DeepSeek", "Claude API", "LangChain", "Prometheus + Análisis con LLMs", "Spec-Driven Development", "Claude Code", "Cursor"] },
          { title: "Arquitectura y Mensajería", items: ["DDD", "Hexagonal", "CQRS", "Microservicios", "Event-Driven", "Symfony Messenger", "Azure Service Bus", "RabbitMQ", "AWS SQS"] },
          { title: "Datos, Cloud y Observabilidad", items: ["MySQL", "PostgreSQL", "Redis", "Docker", "Azure", "AWS", "GitHub Actions", "Prometheus", "Grafana", "Elastic"] },
          { title: "Calidad e IA", items: ["Tests Unitarios y de Aceptación con PHPUnit y Behat", "Análisis Estático con PHPStan"] }
        ]
      },
      { type: "languages", title: "Idiomas", items: [{ name: "Español", level: "Lengua materna" }, { name: "Inglés", level: "B1" }] }
    ]
  },
  format: null // null = usar el preajuste "Clásico" de js/app.js
};
