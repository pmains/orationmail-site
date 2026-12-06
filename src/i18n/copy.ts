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
    privateBetaTitle: string;
    privateBetaBody: string;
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
    inviteOnly: string;
    inviteNote: string;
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
    sovereignHeading: string;
    sovereignBody: string;
    sovereignPoints: string[];
    betaHeading: string;
    betaBody: string[];
    forgetHeading: string;
    forgetBody: string;
    forgetCta: string;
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
    emailSupport: "Email OrationMail",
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
    primaryCta: "See how it works",
    secondaryCta: "Privacy and support",
    testFlightNote:
      "TestFlight is coming soon. The beta is invitation-only.",
    testFlightLiveNote:
      "The TestFlight beta is open. Access is limited to invited testers.",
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
    betaEyebrow: "Private beta",
    betaHeading: "Talk to your inbox. The beta is invite-only.",
    betaLede:
      "OrationMail is in a private beta with a small group of testers. The product lets you ask about your email, hear the answer, and dictate a reply—then confirm it out loud.",
    testFlightTitle: "TestFlight",
    testFlightBody:
      "The approved invite link is not available yet. It will be shared with invited testers when TestFlight opens.",
    providerTitle: "Real-mail pilot",
    providerBody:
      "The real-mail pilot supports Private Email only. Other providers are still in development.",
    providerLabel: "Supported provider",
    privateBetaTitle: "Private beta",
    privateBetaBody:
      "Invitation-only while we test the voice workflow. There is no public sign-up, and we are not accepting access requests.",
    betaCta: "See the beta details",
    finalHeading: "Ready to hear your inbox?",
    finalBody:
      "See how the voice workflow works, or read how OrationMail handles privacy and support.",
    finalPrimary: "See how it works",
    finalSecondary: "Privacy and support",
  },
  beta: {
    title: "OrationMail beta — Invite-only, TestFlight coming soon",
    description:
      "OrationMail is a voice-first email assistant for iPhone. The private beta is invitation-only; TestFlight is coming soon.",
    eyebrow: "Private beta",
    h1: "Talk to your email.",
    lede: "OrationMail lets you ask about your inbox, hear the answer, and dictate a reply—then confirm it out loud. The beta is private and invitation-only.",
    statusLabel: "TestFlight",
    statusValue: "Coming soon",
    statusBody:
      "The approved invite link is not available yet. Beta access is limited to invited testers.",
    statusLiveBody:
      "The approved invite link is available. Access is limited to invited testers.",
    inviteOnly: "Invite-only",
    inviteNote:
      "Invitation-only. There is no public sign-up, and we are not accepting access requests.",
    whatHeading: "What you can do",
    whatItems: [
      "Ask about your inbox in plain language.",
      "Hear a short answer, then the full message.",
      "Dictate replies and confirm before anything sends.",
      "Use the workflow with VoiceOver and larger text.",
    ],
    installHeading: "For invited testers",
    installLede:
      "If you already have an invitation, installation takes four steps. There is no public sign-up, and this page is not an access request form.",
    installSteps: [
      {
        title: "Install TestFlight",
        body: "Download Apple’s TestFlight app from the App Store on your iPhone.",
      },
      {
        title: "Open the invite",
        body: "Open the OrationMail invitation you received and tap its TestFlight link on the same iPhone.",
      },
      {
        title: "Accept and install",
        body: "In TestFlight, accept the invite, then tap Install next to OrationMail.",
      },
      {
        title: "Start in the test setup",
        body: "Open OrationMail and use the test setup included with your invitation. Do not connect a real account for beta testing.",
      },
    ],
    testHeading: "Try these tasks",
    testLede:
      "For invited testers. Use voice first, then repeat with text input to separate microphone problems from app problems.",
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
        body: "Repeat the reply and say “Yes.” Confirm that exactly one reply appears in the test inbox.",
      },
      {
        title: "Try a follow-up",
        body: "Ask “Who sent it?” or “What is it about?” after hearing a message.",
      },
    ],
    accessHeading: "Accessibility checks",
    accessLede:
      "If you are an invited tester, please test with the tools you use every day. Report anything that slows you down, even if you find a workaround.",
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
    limitsHeading: "Good to know",
    limitsItems: [
      "The beta is invitation-only; there is no public sign-up.",
      "TestFlight invites are not open yet.",
      "Features and wording may change during the beta.",
      "The separate real-mail pilot is read-only and supports Private Email only.",
    ],
    feedbackHeading: "Tester support",
    feedbackBody:
      "If you are an invited tester, tell us what worked, what got in the way, and whether you needed sighted help. Include your iPhone model and iOS version. We are not accepting beta access requests. Never send passwords, app passwords, or real email contents.",
    feedbackCta: "Email OrationMail",
    back: "Back to the homepage",
  },
  privacy: {
    title: "Privacy, sovereign AI, and support — OrationMail",
    description:
      "How OrationMail uses sovereign AI, keeps your data on its own servers, handles deletion requests, and provides support.",
    eyebrow: "Privacy and support",
    h1: "Plain-language privacy and support.",
    lede: "OrationMail uses sovereign AI to help you talk to your email. This page explains where your data lives, how to have it deleted, and how to reach us.",
    updated: "Last updated: December 5, 2026",
    websiteHeading: "This website",
    websiteBody: [
      "This is a static website. It has no login, no analytics, no cookies, and no live connection to the OrationMail app backend.",
      "It does not collect form submissions or email addresses. The hosting provider may process standard technical request logs under its own privacy policy.",
      "The site uses system fonts and does not load third-party scripts, fonts, or trackers.",
    ],
    sovereignHeading: "Sovereign AI. Your data stays yours.",
    sovereignBody:
      "OrationMail uses sovereign AI: the intelligence that reads and answers your email runs on infrastructure we control. We keep your email data on our servers.",
    sovereignPoints: [
      "Your email and personal data are never shared with Microsoft, Google, Amazon, or any other company.",
      "You can ask us to delete your data at any time.",
      "We respect your right to be forgotten.",
    ],
    betaHeading: "The private beta",
    betaBody: [
      "The beta is invitation-only. There is no public sign-up, and we are not accepting access requests.",
      "Invited testers use a separate test setup provided with their invitation. It is not a public mailbox service, and practice replies are not delivered to real people.",
      "You do not need to connect a real email account for the beta.",
      "Beta test data is handled under the same privacy commitments described on this page.",
      "TestFlight invites and app distribution are handled by Apple. Apple’s privacy policy applies to TestFlight.",
    ],
    forgetHeading: "Your right to be forgotten",
    forgetBody:
      "Ask us to delete your data at any time. We will remove the data we hold for you and confirm when it is done.",
    forgetCta: "Request data deletion",
    realMailHeading: "The real-mail pilot",
    realMailBody: [
      "The separate real-mail pilot is read-only and supports Private Email only. It is not the private beta described on this site.",
      "Do not connect a mailbox until the app identifies that provider as supported.",
    ],
    dontHeading: "What we do not do",
    dontItems: [
      "We do not sell email or personal data.",
      "We do not share your email or personal data with Microsoft, Google, Amazon, or any other company.",
      "We do not show ads in the beta.",
      "We do not use analytics on this website.",
      "We never ask for your email password or app password by email.",
    ],
    supportHeading: "Contact",
    supportBody: [
      "Email contact@orationmail.com for privacy questions, accessibility help, beta support, or data deletion requests. Include your iPhone model, iOS version, and what you expected to happen.",
      "Support cannot provide beta access. The beta is limited to invited testers.",
      "Never send passwords, app passwords, or real email contents. We will not ask for them.",
    ],
    supportEmailLabel: "Email OrationMail",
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
    emailSupport: "Escribir a OrationMail",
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
    primaryCta: "Cómo funciona",
    secondaryCta: "Privacidad y soporte",
    testFlightNote:
      "TestFlight estará disponible próximamente. La beta es solo por invitación.",
    testFlightLiveNote:
      "La beta de TestFlight está abierta. El acceso está limitado a probadores invitados.",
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
    betaEyebrow: "Beta privada",
    betaHeading: "Habla con tu bandeja. La beta es solo por invitación.",
    betaLede:
      "OrationMail está en una beta privada con un grupo pequeño de probadores. El producto te permite preguntar por tu correo, escuchar la respuesta y dictar una respuesta para confirmarla en voz alta.",
    testFlightTitle: "TestFlight",
    testFlightBody:
      "El enlace de invitación aprobado aún no está disponible. Se compartirá con los probadores invitados cuando abra TestFlight.",
    providerTitle: "Piloto con correo real",
    providerBody:
      "El piloto con correo real solo admite Private Email. Otros proveedores siguen en desarrollo.",
    providerLabel: "Proveedor compatible",
    privateBetaTitle: "Beta privada",
    privateBetaBody:
      "Solo por invitación mientras probamos el flujo de voz. No hay registro público y no aceptamos solicitudes de acceso.",
    betaCta: "Ver los detalles de la beta",
    finalHeading: "¿Listo para escuchar tu bandeja?",
    finalBody:
      "Mira cómo funciona el flujo de voz o lee cómo OrationMail trata la privacidad y el soporte.",
    finalPrimary: "Cómo funciona",
    finalSecondary: "Privacidad y soporte",
  },
  beta: {
    title: "Beta de OrationMail — Solo por invitación, TestFlight próximamente",
    description:
      "OrationMail es un asistente de correo por voz para iPhone. La beta privada es solo por invitación; TestFlight estará disponible próximamente.",
    eyebrow: "Beta privada",
    h1: "Habla con tu correo.",
    lede: "OrationMail te permite preguntar por tu bandeja, escuchar la respuesta y dictar una respuesta para confirmarla en voz alta. La beta es privada y solo por invitación.",
    statusLabel: "TestFlight",
    statusValue: "Próximamente",
    statusBody:
      "El enlace de invitación aprobado aún no está disponible. El acceso a la beta está limitado a probadores invitados.",
    statusLiveBody:
      "El enlace de invitación aprobado está disponible. El acceso está limitado a probadores invitados.",
    inviteOnly: "Solo por invitación",
    inviteNote:
      "Solo por invitación. No hay registro público y no aceptamos solicitudes de acceso.",
    whatHeading: "Qué puedes hacer",
    whatItems: [
      "Preguntar por tu bandeja en lenguaje natural.",
      "Escuchar una respuesta breve y luego el mensaje completo.",
      "Dictar respuestas y confirmar antes de que se envíe nada.",
      "Usar el flujo con VoiceOver y texto más grande.",
    ],
    installHeading: "Para probadores invitados",
    installLede:
      "Si ya tienes una invitación, la instalación tiene cuatro pasos. No hay registro público y esta página no es un formulario para solicitar acceso.",
    installSteps: [
      {
        title: "Instala TestFlight",
        body: "Descarga la app TestFlight de Apple desde el App Store en tu iPhone.",
      },
      {
        title: "Abre la invitación",
        body: "Abre la invitación de OrationMail que recibiste y toca su enlace de TestFlight en el mismo iPhone.",
      },
      {
        title: "Acepta e instala",
        body: "En TestFlight, acepta la invitación y toca Instalar junto a OrationMail.",
      },
      {
        title: "Empieza en el entorno de prueba",
        body: "Abre OrationMail y usa el entorno de prueba incluido con tu invitación. No conectes una cuenta real para probar la beta.",
      },
    ],
    testHeading: "Prueba estas tareas",
    testLede:
      "Para probadores invitados. Usa primero la voz; luego repite con entrada de texto para separar los problemas del micrófono de los de la app.",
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
        body: "Repite la respuesta y di «Sí». Confirma que aparece exactamente una respuesta en la bandeja de prueba.",
      },
      {
        title: "Prueba una pregunta de seguimiento",
        body: "Pregunta «¿Quién lo envió?» o «¿De qué trata?» después de escuchar un mensaje.",
      },
    ],
    accessHeading: "Comprobaciones de accesibilidad",
    accessLede:
      "Si eres probador invitado, prueba con las herramientas que usas a diario. Cuéntanos cualquier cosa que te frene, aunque encuentres una forma de evitarla.",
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
    limitsHeading: "Bueno saber",
    limitsItems: [
      "La beta es solo por invitación; no hay registro público.",
      "Las invitaciones de TestFlight aún no están abiertas.",
      "Las funciones y el texto pueden cambiar durante la beta.",
      "El piloto separado con correo real es de solo lectura y solo admite Private Email.",
    ],
    feedbackHeading: "Soporte para probadores",
    feedbackBody:
      "Si eres probador invitado, cuéntanos qué funcionó, qué te estorbó y si necesitaste ayuda de una persona vidente. Incluye el modelo de iPhone y la versión de iOS. No aceptamos solicitudes de acceso a la beta. Nunca envíes contraseñas, contraseñas de aplicación ni el contenido de correos reales.",
    feedbackCta: "Escribir a OrationMail",
    back: "Volver al inicio",
  },
  privacy: {
    title: "Privacidad, IA soberana y soporte — OrationMail",
    description:
      "Cómo OrationMail usa IA soberana, mantiene tus datos en sus propios servidores, gestiona las solicitudes de eliminación y ofrece soporte.",
    eyebrow: "Privacidad y soporte",
    h1: "Privacidad y soporte en lenguaje claro.",
    lede: "OrationMail usa IA soberana para ayudarte a hablar con tu correo. Esta página explica dónde están tus datos, cómo pedir que se eliminen y cómo contactarnos.",
    updated: "Última actualización: 5 de diciembre de 2026",
    websiteHeading: "Este sitio web",
    websiteBody: [
      "Es un sitio estático. No tiene inicio de sesión, analíticas, cookies ni conexión en vivo con el backend de OrationMail.",
      "No recopila formularios ni direcciones de correo. El proveedor de alojamiento puede procesar registros técnicos estándar de solicitudes según su propia política de privacidad.",
      "El sitio usa fuentes del sistema y no carga scripts, fuentes ni rastreadores de terceros.",
    ],
    sovereignHeading: "IA soberana. Tus datos son tuyos.",
    sovereignBody:
      "OrationMail usa IA soberana: la inteligencia que lee y responde a tu correo se ejecuta en infraestructura que controlamos. Mantenemos los datos de tu correo en nuestros servidores.",
    sovereignPoints: [
      "Tu correo y tus datos personales nunca se comparten con Microsoft, Google, Amazon ni ninguna otra empresa.",
      "Puedes pedirnos que eliminemos tus datos en cualquier momento.",
      "Respetamos tu derecho al olvido.",
    ],
    betaHeading: "La beta privada",
    betaBody: [
      "La beta es solo por invitación. No hay registro público y no aceptamos solicitudes de acceso.",
      "Los probadores invitados usan un entorno de prueba separado que se proporciona con la invitación. No es un servicio público de correo y las respuestas de práctica no se entregan a personas reales.",
      "No necesitas conectar una cuenta de correo real para la beta.",
      "Los datos de prueba de la beta se tratan con los mismos compromisos de privacidad que se describen en esta página.",
      "Las invitaciones y la distribución por TestFlight las gestiona Apple. Se aplica la política de privacidad de Apple.",
    ],
    forgetHeading: "Tu derecho al olvido",
    forgetBody:
      "Pídenos que eliminemos tus datos en cualquier momento. Eliminaremos los datos que tengamos sobre ti y confirmaremos cuándo se ha hecho.",
    forgetCta: "Solicitar eliminación de datos",
    realMailHeading: "El piloto con correo real",
    realMailBody: [
      "El piloto separado con correo real es de solo lectura y solo admite Private Email. No es la beta privada que se describe en este sitio.",
      "No conectes un buzón hasta que la app indique que ese proveedor es compatible.",
    ],
    dontHeading: "Lo que no hacemos",
    dontItems: [
      "No vendemos correo ni datos personales.",
      "No compartimos tu correo ni tus datos personales con Microsoft, Google, Amazon ni ninguna otra empresa.",
      "No mostramos anuncios en la beta.",
      "No usamos analíticas en este sitio web.",
      "Nunca pedimos tu contraseña de correo ni tu contraseña de aplicación por correo electrónico.",
    ],
    supportHeading: "Contacto",
    supportBody: [
      "Escribe a contact@orationmail.com para preguntas de privacidad, ayuda de accesibilidad, soporte de la beta o solicitudes de eliminación de datos. Incluye el modelo de iPhone, la versión de iOS y lo que esperabas que ocurriera.",
      "El soporte no puede dar acceso a la beta. El acceso está limitado a probadores invitados.",
      "Nunca envíes contraseñas, contraseñas de aplicación ni el contenido de correos reales. No las pediremos.",
    ],
    supportEmailLabel: "Escribir a OrationMail",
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
