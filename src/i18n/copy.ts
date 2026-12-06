import type { Lang } from "./routes";

export type Copy = {
  meta: {
    locale: string;
    languageName: string;
    switchLabel: string;
    switchTo: string;
  };
  nav: {
    home: string;
    beta: string;
    privacy: string;
    primaryLabel: string;
    languageLabel: string;
    skip: string;
  };
  common: {
    comingSoon: string;
    externalLink: string;
    emailSupport: string;
    joinBeta: string;
    onThisPage: string;
  };
  home: {
    title: string;
    description: string;
    eyebrow: string;
    h1: string;
    lede: string;
    primaryCta: string;
    secondaryCta: string;
    testFlightNote: string;
    testFlightLiveNote: string;
    exampleLabel: string;
    exampleYouLabel: string;
    exampleAssistantLabel: string;
    exampleUserOne: string;
    exampleAssistant: string;
    exampleUserTwo: string;
    exampleDisclaimer: string;
    trustLabel: string;
    trust: { title: string; body: string }[];
    stepsEyebrow: string;
    stepsHeading: string;
    stepsLede: string;
    steps: { title: string; body: string; example: string }[];
    accessEyebrow: string;
    accessHeading: string;
    accessLede: string;
    accessBullets: string[];
    accessNote: string;
    betaEyebrow: string;
    betaHeading: string;
    betaLede: string;
    testFlightTitle: string;
    testFlightBody: string;
    providerTitle: string;
    providerBody: string;
    providerLabel: string;
    syntheticTitle: string;
    syntheticBody: string;
    betaCta: string;
    finalHeading: string;
    finalBody: string;
    finalPrimary: string;
    finalSecondary: string;
  };
  beta: {
    title: string;
    description: string;
    eyebrow: string;
    h1: string;
    lede: string;
    statusLabel: string;
    statusValue: string;
    statusBody: string;
    statusLiveBody: string;
    whatHeading: string;
    whatItems: string[];
    installHeading: string;
    installLede: string;
    installSteps: { title: string; body: string }[];
    testHeading: string;
    testLede: string;
    testSteps: { title: string; body: string }[];
    accessHeading: string;
    accessLede: string;
    accessSteps: { title: string; body: string }[];
    limitsHeading: string;
    limitsItems: string[];
    feedbackHeading: string;
    feedbackBody: string;
    feedbackCta: string;
    back: string;
  };
  privacy: {
    title: string;
    description: string;
    eyebrow: string;
    h1: string;
    lede: string;
    updated: string;
    websiteHeading: string;
    websiteBody: string[];
    betaHeading: string;
    betaBody: string[];
    realMailHeading: string;
    realMailBody: string[];
    dontHeading: string;
    dontItems: string[];
    supportHeading: string;
    supportBody: string[];
    supportEmailLabel: string;
    supportResponse: string;
    changesHeading: string;
    changesBody: string;
  };
  footer: {
    tagline: string;
    navLabel: string;
    note: string;
    copyright: string;
  };
  notFound: {
    title: string;
    heading: string;
    body: string;
    home: string;
    beta: string;
  };
};

const en: Copy = {
  meta: {
    locale: "en-US",
    languageName: "English",
    switchLabel: "Language",
    switchTo: "Español",
  },
  nav: {
    home: "Home",
    beta: "Beta",
    privacy: "Privacy & support",
    primaryLabel: "Primary",
    languageLabel: "Language",
    skip: "Skip to main content",
  },
  common: {
    comingSoon: "Coming soon",
    externalLink: "opens in a new tab",
    emailSupport: "Email support",
    joinBeta: "Join the beta",
    onThisPage: "On this page",
  },
  home: {
    title: "OrationMail — Find, hear, and reply to email by voice",
    description:
      "OrationMail is a voice-first email assistant for iPhone. Ask about your inbox, listen to the answer, and dictate a reply—then confirm it out loud.",
    eyebrow: "Voice-first email for iPhone",
    h1: "Find, hear, and reply to email by voice.",
    lede: "OrationMail turns your inbox into a conversation. Ask a question, listen to a short answer, then dictate a reply and confirm it out loud.",
    primaryCta: "Explore the beta",
    secondaryCta: "See how it works",
    testFlightNote: "TestFlight is coming soon. No invite link is public yet.",
    testFlightLiveNote: "The TestFlight beta is open. Join from the beta guide.",
    exampleLabel: "Example conversation",
    exampleYouLabel: "You:",
    exampleAssistantLabel: "OrationMail:",
    exampleUserOne: "What bills did I have in October?",
    exampleAssistant:
      "You have three October bills: internet, electricity, and car insurance.",
    exampleUserTwo: "Read the Pilot notes email.",
    exampleDisclaimer:
      "Example only. Nothing sends without your confirmation.",
    trustLabel: "Why OrationMail",
    trust: [
      {
        title: "Voice first",
        body: "Ask, listen, and reply without hunting through folders.",
      },
      {
        title: "Confirm before sending",
        body: "Hear the recipient, subject, and full draft read back. Say yes—or no.",
      },
      {
        title: "Built for your ears",
        body: "Designed for VoiceOver, larger text, and eyes-free use.",
      },
    ],
    stepsEyebrow: "How it works",
    stepsHeading: "Three steps, no screen required.",
    stepsLede:
      "OrationMail keeps the conversation short. You can ask follow-up questions naturally.",
    steps: [
      {
        title: "Ask",
        body: "Ask about your inbox the way you would ask a person. Dates, senders, topics, and bills all work as questions.",
        example: "What bills did I have in October?",
      },
      {
        title: "Listen",
        body: "Hear a short answer first, then ask OrationMail to read the message itself. Interrupt at any time.",
        example: "Read the Pilot notes email.",
      },
      {
        title: "Reply",
        body: "Dictate a reply. OrationMail reads back the recipient, subject, and entire message. Say yes to send or no to cancel.",
        example: "Reply that I’ll send the revised notes tomorrow.",
      },
    ],
    accessEyebrow: "Designed for ears first",
    accessHeading: "Accessibility is the product, not a checkbox.",
    accessLede:
      "OrationMail is being built for blind and low-vision iPhone users from the first workflow, not bolted on at the end.",
    accessBullets: [
      "VoiceOver-friendly labels, order, and feedback throughout the app.",
      "Large tap targets and support for larger text.",
      "Every send and every destructive action has an explicit confirmation.",
      "A text fallback when speaking isn’t practical.",
    ],
    accessNote:
      "This website also works with a keyboard, screen readers, and text enlarged to 200%. Found a barrier? Tell us—accessibility feedback is a release blocker.",
    betaEyebrow: "Beta status",
    betaHeading: "Try the voice workflow with a synthetic mailbox.",
    betaLede:
      "Beta testers get a practice inbox. You can ask questions, listen to messages, and rehearse replies without connecting a real account or delivering mail to anyone.",
    testFlightTitle: "TestFlight",
    testFlightBody:
      "The approved invite link is not available yet. When it is, this page will be the single place to join.",
    providerTitle: "Real-mail pilot",
    providerBody:
      "The current real-mail pilot supports Private Email only. Other providers are still in development.",
    providerLabel: "Supported provider",
    syntheticTitle: "Synthetic mailbox",
    syntheticBody:
      "Replies in the beta stay inside the test environment. Nothing is delivered to a real person.",
    betaCta: "Read the beta guide",
    finalHeading: "Ready to hear your inbox?",
    finalBody:
      "Start with the beta guide, or read how OrationMail handles privacy and support.",
    finalPrimary: "Read the beta guide",
    finalSecondary: "Privacy and support",
  },
  beta: {
    title: "OrationMail beta — TestFlight coming soon",
    description:
      "How to join the OrationMail beta, install it with TestFlight, and test the voice workflow with a synthetic mailbox.",
    eyebrow: "Beta guide",
    h1: "Test OrationMail without risking real mail.",
    lede: "The beta uses a synthetic mailbox, so you can practice finding, hearing, and replying to email without connecting an account or sending anything to a real person.",
    statusLabel: "TestFlight",
    statusValue: "Coming soon",
    statusBody:
      "No approved invite link is public yet. Check this page for the link when the beta opens.",
    statusLiveBody:
      "The approved invite link is available. Open it on your iPhone to install through TestFlight.",
    whatHeading: "What testers get",
    whatItems: [
      "A synthetic mailbox built for practice.",
      "Reply rehearsal that never delivers real mail.",
      "The same voice-first workflow planned for the app.",
      "No real email credentials required.",
    ],
    installHeading: "When TestFlight opens",
    installLede:
      "Installation will take four steps. There is nothing to install from this page yet.",
    installSteps: [
      {
        title: "Install TestFlight",
        body: "Download Apple’s TestFlight app from the App Store on your iPhone.",
      },
      {
        title: "Open the invite",
        body: "Tap the approved OrationMail invite link on the same iPhone. It will appear on this page when available.",
      },
      {
        title: "Accept and install",
        body: "In TestFlight, accept the invite, then tap Install next to OrationMail.",
      },
      {
        title: "Choose the synthetic mailbox",
        body: "Open OrationMail and select the practice mailbox. Do not connect a real account for beta testing.",
      },
    ],
    testHeading: "Practice these tasks",
    testLede:
      "Use voice first. Then repeat with text input to separate microphone problems from app problems.",
    testSteps: [
      {
        title: "Ask a question",
        body: "Say “What bills did I have in October?”",
      },
      {
        title: "Listen to a message",
        body: "Say “Read the Pilot notes email.” Interrupt the reading by tapping the microphone.",
      },
      {
        title: "Rehearse a reply",
        body: "Say “Reply that I’ll send the revised notes tomorrow.” Listen to the full read-back. Say “No” first. Confirm that nothing was sent.",
      },
      {
        title: "Confirm once",
        body: "Repeat the reply and say “Yes.” Confirm that exactly one reply appears in the synthetic mailbox.",
      },
      {
        title: "Try a follow-up",
        body: "Ask “Who sent it?” or “What is it about?” after hearing a message.",
      },
    ],
    accessHeading: "Accessibility checks",
    accessLede:
      "Please test with the tools you use every day. Report anything that slows you down, even if you find a workaround.",
    accessSteps: [
      {
        title: "VoiceOver",
        body: "Turn on VoiceOver in Settings → Accessibility → VoiceOver. Complete the tasks above without looking at the screen.",
      },
      {
        title: "Larger text",
        body: "In Settings → Accessibility → Display & Text Size → Larger Text, move the slider well past the default. Check that every control remains reachable.",
      },
      {
        title: "Hardware keyboard",
        body: "On this website, use Tab and Shift+Tab to reach every link and control. The focus ring should always be visible.",
      },
    ],
    limitsHeading: "Beta limits",
    limitsItems: [
      "TestFlight invites are not open yet.",
      "The beta mailbox is synthetic; replies are not delivered.",
      "Features and wording may change during the beta.",
      "The separate real-mail pilot is read-only and supports Private Email only.",
    ],
    feedbackHeading: "Send feedback",
    feedbackBody:
      "Tell us what worked, what got in the way, and whether you needed sighted help. Include your iPhone model and iOS version. Never send passwords, app passwords, or real email contents.",
    feedbackCta: "Email support",
    back: "Back to the homepage",
  },
  privacy: {
    title: "Privacy and support — OrationMail",
    description:
      "How the OrationMail website and beta handle privacy, plus how to get support.",
    eyebrow: "Privacy and support",
    h1: "Plain-language privacy and support.",
    lede: "This page covers the OrationMail demo website and the synthetic-mailbox beta. It does not describe a future public mail service.",
    updated: "Last updated: December 5, 2026",
    websiteHeading: "This website",
    websiteBody: [
      "This is a static website. It has no login, no analytics, no cookies, and no live connection to the OrationMail app backend.",
      "It does not collect form submissions or email addresses. The hosting provider may process standard technical request logs under its own privacy policy.",
      "The site uses system fonts and does not load third-party scripts, fonts, or trackers.",
    ],
    betaHeading: "The beta app",
    betaBody: [
      "Beta testers use a synthetic mailbox. The practice messages are test data, and replies are not delivered to real people.",
      "You do not need to connect a real email account to test the voice workflow.",
      "TestFlight invites and app distribution are handled by Apple. Apple’s privacy policy applies to TestFlight.",
    ],
    realMailHeading: "The real-mail pilot",
    realMailBody: [
      "The separate real-mail pilot is read-only and supports Private Email only. It is not the synthetic beta described on this site.",
      "Do not connect a mailbox until the app identifies that provider as supported.",
    ],
    dontHeading: "What we do not do",
    dontItems: [
      "We do not sell email or personal data.",
      "We do not show ads in the beta.",
      "We do not use analytics on this website.",
      "We never ask for your email password or app password by email.",
    ],
    supportHeading: "Support",
    supportBody: [
      "Email support for help with the beta, accessibility barriers, or privacy questions. Include your iPhone model, iOS version, and what you expected to happen.",
      "Never send passwords, app passwords, or real email contents. We will not ask for them.",
    ],
    supportEmailLabel: "Email OrationMail support",
    supportResponse: "We aim to reply within a few business days.",
    changesHeading: "Changes",
    changesBody:
      "If this page changes, the updated date at the top will change too. Material changes to the beta will be called out in the beta guide.",
  },
  footer: {
    tagline: "Voice-first email for iPhone.",
    navLabel: "Footer",
    note: "This site is static. No analytics, no login, no backend.",
    copyright: "© 2026 OrationMail.",
  },
  notFound: {
    title: "Page not found — OrationMail",
    heading: "We couldn’t find that page.",
    body: "The link may be old, or the page may have moved.",
    home: "Go to the homepage",
    beta: "Read the beta guide",
  },
};

const es: Copy = {
  meta: {
    locale: "es-ES",
    languageName: "Español",
    switchLabel: "Idioma",
    switchTo: "English",
  },
  nav: {
    home: "Inicio",
    beta: "Beta",
    privacy: "Privacidad y soporte",
    primaryLabel: "Principal",
    languageLabel: "Idioma",
    skip: "Saltar al contenido principal",
  },
  common: {
    comingSoon: "Próximamente",
    externalLink: "se abre en una pestaña nueva",
    emailSupport: "Escribir al soporte",
    joinBeta: "Unirse a la beta",
    onThisPage: "En esta página",
  },
  home: {
    title: "OrationMail — Encuentra, escucha y responde correos con la voz",
    description:
      "OrationMail es un asistente de correo por voz para iPhone. Pregunta por tu bandeja, escucha la respuesta y dicta una respuesta para confirmarla en voz alta.",
    eyebrow: "Correo por voz para iPhone",
    h1: "Encuentra, escucha y responde correos con la voz.",
    lede: "OrationMail convierte tu bandeja de entrada en una conversación. Haz una pregunta, escucha una respuesta breve y dicta una respuesta para confirmarla en voz alta.",
    primaryCta: "Conoce la beta",
    secondaryCta: "Cómo funciona",
    testFlightNote:
      "TestFlight estará disponible próximamente. Aún no hay un enlace de invitación público.",
    testFlightLiveNote: "La beta de TestFlight está abierta. Únete desde la guía de la beta.",
    exampleLabel: "Conversación de ejemplo",
    exampleYouLabel: "Tú:",
    exampleAssistantLabel: "OrationMail:",
    exampleUserOne: "¿Qué facturas tuve en octubre?",
    exampleAssistant:
      "Tienes tres facturas de octubre: internet, electricidad y seguro del automóvil.",
    exampleUserTwo: "Lee el correo con las notas de Pilot.",
    exampleDisclaimer:
      "Solo es un ejemplo. Nada se envía sin tu confirmación.",
    trustLabel: "Por qué OrationMail",
    trust: [
      {
        title: "Primero la voz",
        body: "Pregunta, escucha y responde sin buscar entre carpetas.",
      },
      {
        title: "Confirma antes de enviar",
        body: "Escucha el destinatario, el asunto y el borrador completo. Di que sí o que no.",
      },
      {
        title: "Diseñado para tus oídos",
        body: "Pensado para VoiceOver, texto más grande y uso sin mirar la pantalla.",
      },
    ],
    stepsEyebrow: "Cómo funciona",
    stepsHeading: "Tres pasos, sin necesidad de mirar.",
    stepsLede:
      "OrationMail mantiene la conversación breve. Puedes hacer preguntas de seguimiento con naturalidad.",
    steps: [
      {
        title: "Pregunta",
        body: "Pregunta por tu bandeja como le preguntarías a una persona. Funcionan las fechas, los remitentes, los temas y las facturas.",
        example: "¿Qué facturas tuve en octubre?",
      },
      {
        title: "Escucha",
        body: "Primero escuchas una respuesta breve; luego puedes pedir que lea el mensaje completo. Puedes interrumpir en cualquier momento.",
        example: "Lee el correo con las notas de Pilot.",
      },
      {
        title: "Responde",
        body: "Dicta una respuesta. OrationMail lee el destinatario, el asunto y el mensaje completo. Di que sí para enviar o que no para cancelar.",
        example: "Responde que enviaré las notas revisadas mañana.",
      },
    ],
    accessEyebrow: "Diseñado primero para los oídos",
    accessHeading: "La accesibilidad es el producto, no una casilla.",
    accessLede:
      "OrationMail se está creando para usuarios ciegos y con baja visión del iPhone desde el primer flujo de trabajo, no como un añadido al final.",
    accessBullets: [
      "Etiquetas, orden y comentarios compatibles con VoiceOver en toda la app.",
      "Objetivos táctiles grandes y compatibilidad con texto más grande.",
      "Cada envío y cada acción destructiva tiene una confirmación explícita.",
      "Una alternativa de texto cuando hablar no sea práctico.",
    ],
    accessNote:
      "Este sitio también funciona con teclado, lectores de pantalla y texto ampliado al 200 %. ¿Encuentras una barrera? Cuéntanoslo: los comentarios de accesibilidad bloquean la publicación.",
    betaEyebrow: "Estado de la beta",
    betaHeading: "Prueba el flujo de voz con un buzón sintético.",
    betaLede:
      "Los probadores de la beta reciben una bandeja de práctica. Puedes hacer preguntas, escuchar mensajes y ensayar respuestas sin conectar una cuenta real ni enviar correo a nadie.",
    testFlightTitle: "TestFlight",
    testFlightBody:
      "El enlace de invitación aprobado aún no está disponible. Cuando lo esté, esta página será el único lugar para unirte.",
    providerTitle: "Piloto con correo real",
    providerBody:
      "El piloto actual con correo real solo admite Private Email. Otros proveedores siguen en desarrollo.",
    providerLabel: "Proveedor compatible",
    syntheticTitle: "Buzón sintético",
    syntheticBody:
      "Las respuestas de la beta se quedan en el entorno de prueba. No se entregan a ninguna persona real.",
    betaCta: "Leer la guía de la beta",
    finalHeading: "¿Listo para escuchar tu bandeja?",
    finalBody:
      "Empieza por la guía de la beta o lee cómo OrationMail trata la privacidad y el soporte.",
    finalPrimary: "Leer la guía de la beta",
    finalSecondary: "Privacidad y soporte",
  },
  beta: {
    title: "Beta de OrationMail — TestFlight próximamente",
    description:
      "Cómo unirte a la beta de OrationMail, instalarla con TestFlight y probar el flujo de voz con un buzón sintético.",
    eyebrow: "Guía de la beta",
    h1: "Prueba OrationMail sin arriesgar tu correo real.",
    lede: "La beta usa un buzón sintético, así que puedes practicar cómo encontrar, escuchar y responder correos sin conectar una cuenta ni enviar nada a una persona real.",
    statusLabel: "TestFlight",
    statusValue: "Próximamente",
    statusBody:
      "Aún no hay un enlace de invitación aprobado y público. Vuelve a esta página cuando abra la beta.",
    statusLiveBody:
      "El enlace de invitación aprobado está disponible. Ábrelo en tu iPhone para instalar la app con TestFlight.",
    whatHeading: "Qué reciben los probadores",
    whatItems: [
      "Un buzón sintético creado para practicar.",
      "Ensayos de respuesta que nunca entregan correo real.",
      "El mismo flujo por voz previsto para la app.",
      "No hacen falta credenciales de correo real.",
    ],
    installHeading: "Cuando abra TestFlight",
    installLede:
      "La instalación tendrá cuatro pasos. Todavía no hay nada que instalar desde esta página.",
    installSteps: [
      {
        title: "Instala TestFlight",
        body: "Descarga la app TestFlight de Apple desde el App Store en tu iPhone.",
      },
      {
        title: "Abre la invitación",
        body: "Toca el enlace de invitación aprobado de OrationMail en el mismo iPhone. Aparecerá en esta página cuando esté disponible.",
      },
      {
        title: "Acepta e instala",
        body: "En TestFlight, acepta la invitación y toca Instalar junto a OrationMail.",
      },
      {
        title: "Elige el buzón sintético",
        body: "Abre OrationMail y selecciona el buzón de práctica. No conectes una cuenta real para probar la beta.",
      },
    ],
    testHeading: "Practica estas tareas",
    testLede:
      "Usa primero la voz. Luego repite con entrada de texto para separar los problemas del micrófono de los de la app.",
    testSteps: [
      {
        title: "Haz una pregunta",
        body: "Di «¿Qué facturas tuve en octubre?».",
      },
      {
        title: "Escucha un mensaje",
        body: "Di «Lee el correo con las notas de Pilot». Interrumpe la lectura tocando el micrófono.",
      },
      {
        title: "Ensaya una respuesta",
        body: "Di «Responde que enviaré las notas revisadas mañana». Escucha la lectura completa. Di «No» primero. Confirma que no se envió nada.",
      },
      {
        title: "Confirma una vez",
        body: "Repite la respuesta y di «Sí». Confirma que aparece exactamente una respuesta en el buzón sintético.",
      },
      {
        title: "Prueba una pregunta de seguimiento",
        body: "Pregunta «¿Quién lo envió?» o «¿De qué trata?» después de escuchar un mensaje.",
      },
    ],
    accessHeading: "Comprobaciones de accesibilidad",
    accessLede:
      "Prueba con las herramientas que usas a diario. Cuéntanos cualquier cosa que te frene, aunque encuentres una forma de evitarla.",
    accessSteps: [
      {
        title: "VoiceOver",
        body: "Activa VoiceOver en Ajustes → Accesibilidad → VoiceOver. Completa las tareas anteriores sin mirar la pantalla.",
      },
      {
        title: "Texto más grande",
        body: "En Ajustes → Accesibilidad → Pantalla y tamaño del texto → Texto más grande, mueve el control mucho más allá del valor predeterminado. Comprueba que todos los controles sigan siendo accesibles.",
      },
      {
        title: "Teclado físico",
        body: "En este sitio, usa Tab y Mayús+Tab para llegar a cada enlace y control. El indicador de foco siempre debe verse.",
      },
    ],
    limitsHeading: "Límites de la beta",
    limitsItems: [
      "Las invitaciones de TestFlight aún no están abiertas.",
      "El buzón de la beta es sintético; las respuestas no se entregan.",
      "Las funciones y el texto pueden cambiar durante la beta.",
      "El piloto separado con correo real es de solo lectura y solo admite Private Email.",
    ],
    feedbackHeading: "Enviar comentarios",
    feedbackBody:
      "Cuéntanos qué funcionó, qué te estorbó y si necesitaste ayuda de una persona vidente. Incluye el modelo de iPhone y la versión de iOS. Nunca envíes contraseñas, contraseñas de aplicación ni el contenido de correos reales.",
    feedbackCta: "Escribir al soporte",
    back: "Volver al inicio",
  },
  privacy: {
    title: "Privacidad y soporte — OrationMail",
    description:
      "Cómo tratan la privacidad el sitio y la beta de OrationMail, y cómo obtener soporte.",
    eyebrow: "Privacidad y soporte",
    h1: "Privacidad y soporte en lenguaje claro.",
    lede: "Esta página cubre el sitio de demostración de OrationMail y la beta con buzón sintético. No describe un futuro servicio público de correo.",
    updated: "Última actualización: 5 de diciembre de 2026",
    websiteHeading: "Este sitio web",
    websiteBody: [
      "Es un sitio estático. No tiene inicio de sesión, analíticas, cookies ni conexión en vivo con el backend de OrationMail.",
      "No recopila formularios ni direcciones de correo. El proveedor de alojamiento puede procesar registros técnicos estándar de solicitudes según su propia política de privacidad.",
      "El sitio usa fuentes del sistema y no carga scripts, fuentes ni rastreadores de terceros.",
    ],
    betaHeading: "La app beta",
    betaBody: [
      "Los probadores de la beta usan un buzón sintético. Los mensajes de práctica son datos de prueba y las respuestas no se entregan a personas reales.",
      "No necesitas conectar una cuenta de correo real para probar el flujo de voz.",
      "Las invitaciones y la distribución por TestFlight las gestiona Apple. Se aplica la política de privacidad de Apple.",
    ],
    realMailHeading: "El piloto con correo real",
    realMailBody: [
      "El piloto separado con correo real es de solo lectura y solo admite Private Email. No es la beta sintética que se describe en este sitio.",
      "No conectes un buzón hasta que la app indique que ese proveedor es compatible.",
    ],
    dontHeading: "Lo que no hacemos",
    dontItems: [
      "No vendemos correo ni datos personales.",
      "No mostramos anuncios en la beta.",
      "No usamos analíticas en este sitio web.",
      "Nunca pedimos tu contraseña de correo ni tu contraseña de aplicación por correo electrónico.",
    ],
    supportHeading: "Soporte",
    supportBody: [
      "Escribe al soporte para obtener ayuda con la beta, barreras de accesibilidad o preguntas de privacidad. Incluye el modelo de iPhone, la versión de iOS y lo que esperabas que ocurriera.",
      "Nunca envíes contraseñas, contraseñas de aplicación ni el contenido de correos reales. No las pediremos.",
    ],
    supportEmailLabel: "Escribir al soporte de OrationMail",
    supportResponse: "Intentamos responder en unos días hábiles.",
    changesHeading: "Cambios",
    changesBody:
      "Si esta página cambia, también cambiará la fecha de actualización de arriba. Los cambios importantes en la beta se avisarán en la guía de la beta.",
  },
  footer: {
    tagline: "Correo por voz para iPhone.",
    navLabel: "Pie de página",
    note: "Este sitio es estático. Sin analíticas, sin inicio de sesión, sin backend.",
    copyright: "© 2026 OrationMail.",
  },
  notFound: {
    title: "Página no encontrada — OrationMail",
    heading: "No encontramos esa página.",
    body: "Puede que el enlace sea antiguo o que la página se haya movido.",
    home: "Ir al inicio",
    beta: "Leer la guía de la beta",
  },
};

export const copy: Record<Lang, Copy> = { en, es };
