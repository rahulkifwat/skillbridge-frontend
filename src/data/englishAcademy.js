// English Academy website copy — bilingual (en / es).
// Source: Skillbridge_English_Academy_Sitio_Web_Completo_ES_EN.pdf, sections 02–14.
// Internal "developer", "before launch" and production notes are intentionally
// excluded: they are instructions for the team, not public copy.

export const ENGLISH_PAGE_KEYS = [
  "home",
  "about",
  "program",
  "placement",
  "pricing",
  "faq",
  "partners",
  "privacy",
];

const ENROLL_HREF = "/contact";

// Video sources. Defaults point at the files in public/media/english; set the
// NEXT_PUBLIC_* variables per environment (for example a CDN URL in production).
// A null source renders a placeholder, never an empty or borrowed player.
export const ENGLISH_MEDIA = {
  welcome: process.env.NEXT_PUBLIC_ENGLISH_WELCOME_VIDEO_URL || "/media/english/homepage-video.mp4",
  sampleLesson: process.env.NEXT_PUBLIC_ENGLISH_SAMPLE_VIDEO_URL || null,
};

export const ENGLISH_COPY = {
  en: {
    subnav: {
      home: "Home",
      about: "About Us",
      program: "Program",
      placement: "Placement",
      pricing: "Pricing",
      faq: "FAQ",
      partners: "Partnerships",
      privacy: "Privacy and Minors",
    },
    contactLabel: "Contact Us",
    videoPlaceholder: "Video coming soon.",
    partnerForm: {
      title: "Partnership request",
      intro: "Tell us about your institution and we will reply to your institutional email.",
      fields: {
        institution: "Institution",
        contactName: "Contact name",
        contactRole: "Contact role",
        email: "Institutional email",
        groupSize: "Estimated group size",
      },
      submit: "Send partnership request",
      submitting: "Sending…",
      success: "We received your message. We'll reply to the email address you provided.",
      error: "We couldn't send your message. Please try again.",
      rateLimited: "Too many attempts. Please wait a few minutes and try again.",
      errors: {
        institution: "Enter your institution.",
        contactName: "Enter the contact name.",
        contactRole: "Enter the contact role.",
        email: "Enter a valid institutional email address.",
        groupSize: "Enter a whole number between 1 and 100,000.",
        summary: "Please correct the highlighted fields.",
      },
    },
    pages: {
      home: {
        eyebrow: "English Academy",
        title: "Learn English at the right level for you",
        lead:
          "Start with the alphabet or build on the English you already know. Study online with recorded lessons, games, interactive exercises, and speaking assessments.",
        ctas: [
          { label: "Start my placement assessment", href: ENROLL_HREF, primary: true },
          { label: "Explore the program", href: "/english/program" },
        ],
        blocks: [
          { type: "video", media: "welcome", heading: "Welcome from the Director", duration: "3 min" },
          { type: "video", media: "sampleLesson", heading: "Free sample lesson", duration: "2 min" },
          {
            type: "stats",
            items: [
              { value: "24", label: "units" },
              { value: "24", label: "months for the full program" },
              { value: "COP 50,000", label: "per month" },
            ],
          },
          {
            type: "steps",
            heading: "How to get started",
            items: [
              {
                title: "Take the placement assessment",
                body:
                  "We’ll recommend a starting point based on what you understand and how you communicate in English.",
              },
            ],
          },
        ],
      },

      about: {
        eyebrow: "About Us",
        title: "Make English learning more accessible",
        lead:
          "Skillbridge English Academy offers online instruction for people who want to use English at school, at work, or in everyday life.",
        ctas: [{ label: "Learn about the program", href: "/english/program", primary: true }],
        blocks: [
          {
            type: "text",
            heading: "Our approach",
            paragraphs: [
              "Each unit gives you a practical task, from spelling your name to presenting and defending a recommendation. You practice with examples, receive feedback, and show what you’ve learned at the end of the unit.",
            ],
          },
          {
            type: "text",
            heading: "Meet the director",
            paragraphs: [
              "Gerardo Mosquera, Director of Skillbridge English Academy, introduces the program and explains what you’ll learn and how you’ll use it at the start of each unit.",
            ],
          },
        ],
      },

      program: {
        eyebrow: "English Program",
        title: "From foundations to advanced English",
        lead:
          "The full program has 24 units, one per month. Each unit has eight lessons, and each lesson has three classes. The full pathway includes 192 lessons and 576 online classes.",
        ctas: [
          { label: "Find my level", href: "/english/placement", primary: true },
          { label: "See Unit 1", href: "/english/unit-1" },
        ],
        blocks: [
          { type: "video", media: "sampleLesson", heading: "Free sample lesson", duration: "2 min" },
          {
            type: "text",
            heading: "From foundations to advanced English",
            paragraphs: [
              "Begin with the alphabet, pronunciation, and spelling names. Progress to everyday conversations, interviews, presentations, and reading complex texts. The pathway is designed with C1 as its learning target.",
            ],
          },
          {
            type: "cards",
            heading: "What you’ll do in each class",
            items: [
              {
                title: "Reading, writing, speaking, listening and grammar",
                body:
                  "Practice with short videos you can pause and replay, exercises, and games.",
              },
            ],
          },
          {
            type: "cards",
            heading: "How your progress is assessed",
            items: [
              {
                title: "Unit assessments",
                body: "Each unit ends with an assessment.",
              },
              {
                title: "Final assessments",
                body:
                  "The program concludes with an online written test and a live simulated conversation with a teaching avatar.",
              },
            ],
          },
        ],
      },

      placement: {
        eyebrow: "Placement Assessment",
        title: "Start at the right level",
        lead:
          "If you’ve never studied English, you can begin with the alphabet. If you already know some English, the assessment helps us recommend where to start.",
        ctas: [{ label: "Start assessment", href: ENROLL_HREF, primary: true }],
        blocks: [
          {
            type: "steps",
            heading: "How the assessment works",
            items: [
              {
                title: "Step 1. Online test",
                body:
                  "Read a short text and answer comprehension questions. The test also samples your writing, listening comprehension, and grammar.",
              },
              {
                title: "Step 2. Eight-minute conversation",
                body:
                  "Have a live conversation with a teaching avatar about the same text you read. The avatar asks follow-up questions based on your answers and can repeat a question if you ask.",
              },
            ],
          },
          {
            type: "list",
            heading: "Before you start",
            items: [
              "Have a microphone and headphones or speakers ready for the conversation.",
              "Allow microphone access and check your audio.",
              "For the online test, follow the instructions for each reading, writing, listening and grammar task.",
            ],
          },
          {
            type: "text",
            heading: "Your recommendation",
            paragraphs: [
              "Results from both parts inform your recommended starting point and show which skills you can strengthen.",
            ],
          },
          {
            type: "cta",
            title: "See each step of the assessment",
            body: "Preview the screens, including the microphone check.",
            label: "Open the assessment screens",
            href: "/english/placement/steps",
          },
        ],
      },

      pricing: {
        eyebrow: "Pricing and payment methods",
        title: "COP 50,000 per month",
        lead: "Renew month to month with no long-term commitment.",
        ctas: [{ label: "Ask about enrollment", href: ENROLL_HREF, primary: true }],
        blocks: [
          {
            type: "price",
            value: "COP 50,000",
            unit: "per month",
            note: "Renew month to month with no long-term commitment.",
          },
          {
            type: "text",
            heading: "What’s included",
            paragraphs: [
              "Access to your learning pathway’s recorded classes, interactive exercises, learning games, and program assessments.",
            ],
          },
          {
            type: "list",
            heading: "Payment methods in Colombia",
            items: [
              "PSE",
              "Nequi",
              "DaviPlata",
              "Bancolombia bank transfer",
              "Debit and credit cards",
            ],
          },
          {
            type: "text",
            heading: "Access activation",
            paragraphs: [
              "Once your payment is confirmed, you can take your placement assessment. Your assigned unit will be based on your results.",
            ],
          },
          {
            type: "text",
            heading: "Why we use teaching avatars",
            paragraphs: [
              "Teaching avatars present the recorded lessons. In designated speaking assessments, they converse with you in real time and adapt their questions to your answers. This model helps us keep tuition affordable.",
            ],
          },
        ],
      },

      faq: {
        eyebrow: "Frequently Asked Questions",
        title: "Frequently asked questions",
        lead: "",
        ctas: [{ label: "Contact Us", href: ENROLL_HREF, primary: true }],
        blocks: [
          {
            type: "faq",
            items: [
              {
                q: "Can I start with no English?",
                a: "Yes. The first unit starts with the alphabet and teaches you to recognize letters, hear differences between sounds, and spell your name.",
              },
              {
                q: "Do I have to start in Unit 1?",
                a: "The placement assessment guides your starting point. If you already know some English, you can start farther along the pathway.",
              },
              {
                q: "Are classes live?",
                a: "Classes are recorded and can be replayed. Live interaction with the avatar is used in designated speaking assessments.",
              },
              {
                q: "How long is the program?",
                a: "The full pathway takes 24 months. If you start in a later unit, your timeline depends on your starting point and progress.",
              },
              {
                q: "What does the C1 target mean?",
                a: "The program is designed to build advanced skills. Your assessments show what you can do in English and what you should keep practicing.",
              },
            ],
          },
        ],
      },

      partners: {
        eyebrow: "Institutional Partnerships",
        title: "Partnerships for high schools and technical institutes",
        lead:
          "Offer your students a structured 24-month pathway from A1 toward C1, with guided lessons, progress tracking, and speaking assessments scored against consistent criteria.",
        ctas: [{ label: "Request a partnership or demo", href: "#partner-form", primary: true }],
        blocks: [
          {
            type: "list",
            heading: "Benefits for partner institutions",
            items: [
              "Preferential group tuition rates.",
              "Scholarship places as agreed for each cohort.",
              "Individual progress and proficiency reports.",
            ],
          },
          { type: "partnerForm" },
        ],
      },

      privacy: {
        eyebrow: "Privacy and Minors",
        title: "Privacy notice and legal guardian authorization",
        lead:
          "Learn how we process your data for enrollment, learning, assessments and support. The policy explains your rights and how to exercise them.",
        ctas: [],
        blocks: [
          {
            type: "text",
            heading: "Minors",
            paragraphs: [
              "To enroll a learner under 18, their legal guardian must review the policy and authorize the relevant data processing. Class activities do not ask for family photos or require learners to disclose sensitive personal information.",
            ],
          },
          {
            type: "text",
            heading: "Legal references",
            paragraphs: ["Law 1581 of 2012 and Decree 1074 of 2015, art. 2.2.2.25.2.9."],
          },
          {
            type: "cta",
            title: "Personal Data Processing Policy",
            body: "Read how we handle your personal data.",
            label: "View the policy",
            href: "/privacy",
          },
        ],
      },
    },
  },

  es: {
    subnav: {
      home: "Inicio",
      about: "Quiénes somos",
      program: "Programa",
      placement: "Evaluación de ingreso",
      pricing: "Mensualidad",
      faq: "Preguntas frecuentes",
      partners: "Convenios",
      privacy: "Protección de datos y menores",
    },
    contactLabel: "Contáctanos",
    videoPlaceholder: "Video próximamente.",
    partnerForm: {
      title: "Solicitud de convenio",
      intro: "Cuéntanos sobre tu institución y te responderemos al correo institucional.",
      fields: {
        institution: "Institución",
        contactName: "Nombre del contacto",
        contactRole: "Cargo del contacto",
        email: "Correo institucional",
        groupSize: "Tamaño estimado del grupo",
      },
      submit: "Enviar solicitud de convenio",
      submitting: "Enviando…",
      success: "Recibimos tu mensaje. Te responderemos al correo que indicaste.",
      error: "No se pudo enviar el mensaje. Intenta de nuevo.",
      rateLimited: "Demasiados intentos. Espera unos minutos e inténtalo de nuevo.",
      errors: {
        institution: "Escribe el nombre de tu institución.",
        contactName: "Escribe el nombre del contacto.",
        contactRole: "Escribe el cargo del contacto.",
        email: "Escribe un correo institucional válido.",
        groupSize: "Escribe un número entero entre 1 y 100.000.",
        summary: "Revisa los campos marcados.",
      },
    },
    pages: {
      home: {
        eyebrow: "Academia de Inglés",
        title: "Aprende inglés desde tu nivel",
        lead:
          "Empieza desde el alfabeto o continúa desde el nivel que ya tienes. Estudia en línea con clases grabadas, juegos, ejercicios interactivos y evaluaciones orales.",
        ctas: [
          { label: "Comenzar evaluación de ingreso", href: ENROLL_HREF, primary: true },
          { label: "Explorar el programa", href: "/english/program" },
        ],
        blocks: [
          { type: "video", media: "welcome", heading: "Bienvenida del director", duration: "3 min" },
          { type: "video", media: "sampleLesson", heading: "Clase de muestra gratuita", duration: "2 min" },
          {
            type: "stats",
            items: [
              { value: "24", label: "unidades" },
              { value: "24", label: "meses para la ruta completa" },
              { value: "COP 50.000", label: "al mes" },
            ],
          },
          {
            type: "steps",
            heading: "Cómo empezar",
            items: [
              {
                title: "Haz la evaluación de ingreso",
                body:
                  "Te recomendaremos un punto de partida según lo que comprendes y cómo te comunicas en inglés.",
              },
            ],
          },
        ],
      },

      about: {
        eyebrow: "Quiénes somos",
        title: "Hacer que aprender inglés sea más accesible",
        lead:
          "Skillbridge English Academy ofrece formación en línea para personas que quieren usar el inglés al estudiar, trabajar o desenvolverse en situaciones cotidianas.",
        ctas: [{ label: "Conocer el programa", href: "/english/program", primary: true }],
        blocks: [
          {
            type: "text",
            heading: "Nuestro enfoque",
            paragraphs: [
              "Cada unidad te propone una tarea concreta, desde deletrear tu nombre hasta presentar y defender una recomendación. Practicas con ejemplos, recibes retroalimentación y demuestras lo aprendido al final de la unidad.",
            ],
          },
          {
            type: "text",
            heading: "Conoce al director",
            paragraphs: [
              "Gerardo Mosquera, director de Skillbridge English Academy, presenta el programa y explica al inicio de cada unidad qué vas a aprender y cómo podrás usarlo.",
            ],
          },
        ],
      },

      program: {
        eyebrow: "Programa de inglés",
        title: "Desde lo básico hasta el inglés avanzado",
        lead:
          "El programa completo tiene 24 unidades, una por mes. Cada unidad contiene ocho lecciones y cada lección, tres clases. La ruta completa incluye 192 lecciones y 576 clases en línea.",
        ctas: [
          { label: "Conocer mi nivel", href: "/english/placement", primary: true },
          { label: "Ver la Unidad 1", href: "/english/unit-1" },
        ],
        blocks: [
          { type: "video", media: "sampleLesson", heading: "Clase de muestra gratuita", duration: "2 min" },
          {
            type: "text",
            heading: "Desde lo básico hasta el inglés avanzado",
            paragraphs: [
              "Comienza con el alfabeto, la pronunciación y cómo deletrear nombres. Luego practica conversaciones cotidianas, entrevistas, presentaciones y lectura de textos complejos. La ruta está diseñada con el nivel C1 como meta.",
            ],
          },
          {
            type: "cards",
            heading: "Qué harás en cada clase",
            items: [
              {
                title: "Lectura, escritura, conversación, comprensión auditiva y gramática",
                body:
                  "Practicarás con videos breves que puedes pausar y repetir, ejercicios y juegos.",
              },
            ],
          },
          {
            type: "cards",
            heading: "Cómo se evalúa tu progreso",
            items: [
              {
                title: "Evaluaciones por unidad",
                body: "Cada unidad termina con una evaluación.",
              },
              {
                title: "Evaluación final",
                body:
                  "El programa culmina con una prueba escrita en línea y una conversación simulada en tiempo real con un avatar docente.",
              },
            ],
          },
        ],
      },

      placement: {
        eyebrow: "Evaluación de ingreso",
        title: "Empieza en el nivel adecuado",
        lead:
          "Si nunca has estudiado inglés, puedes comenzar con el alfabeto. Si ya sabes algo de inglés, la evaluación nos ayuda a recomendarte desde dónde empezar.",
        ctas: [{ label: "Comenzar evaluación", href: ENROLL_HREF, primary: true }],
        blocks: [
          {
            type: "steps",
            heading: "Cómo funciona la evaluación",
            items: [
              {
                title: "Paso 1. Prueba en línea",
                body:
                  "Lee un texto corto y responde preguntas de comprensión. La prueba también recoge muestras de tu escritura, comprensión auditiva y uso de la gramática.",
              },
              {
                title: "Paso 2. Conversación de ocho minutos",
                body:
                  "Conversa en tiempo real con un avatar docente sobre el mismo texto que leíste. El avatar hará preguntas de seguimiento según tus respuestas y podrá repetir una pregunta si se lo pides.",
              },
            ],
          },
          {
            type: "list",
            heading: "Antes de comenzar",
            items: [
              "Ten listos un micrófono y audífonos o altavoces para la conversación.",
              "Permite el acceso al micrófono y comprueba el audio.",
              "En la prueba en línea, sigue las instrucciones de cada ejercicio de lectura, escritura, comprensión auditiva y gramática.",
            ],
          },
          {
            type: "text",
            heading: "Tu recomendación",
            paragraphs: [
              "Los resultados de ambas partes sirven para recomendar tu punto de partida y señalar las habilidades que puedes reforzar.",
            ],
          },
          {
            type: "cta",
            title: "Revisa cada paso de la evaluación",
            body: "Consulta las pantallas, incluida la comprobación del micrófono.",
            label: "Abrir las pantallas de la evaluación",
            href: "/english/placement/steps",
          },
        ],
      },

      pricing: {
        eyebrow: "Mensualidad y medios de pago",
        title: "COP 50.000 al mes",
        lead: "Renueva mes a mes, sin cláusula de permanencia.",
        ctas: [{ label: "Consultar cómo inscribirme", href: ENROLL_HREF, primary: true }],
        blocks: [
          {
            type: "price",
            value: "COP 50.000",
            unit: "al mes",
            note: "Renueva mes a mes, sin cláusula de permanencia.",
          },
          {
            type: "text",
            heading: "Qué incluye",
            paragraphs: [
              "Acceso a las clases grabadas de tu ruta, ejercicios interactivos, juegos de aprendizaje y evaluaciones del programa.",
            ],
          },
          {
            type: "list",
            heading: "Medios de pago en Colombia",
            items: [
              "PSE",
              "Nequi",
              "DaviPlata",
              "Transferencia Bancolombia",
              "Tarjetas débito y crédito",
            ],
          },
          {
            type: "text",
            heading: "Activación del acceso",
            paragraphs: [
              "Cuando se confirme el pago, podrás presentar la evaluación de ingreso. La unidad asignada dependerá de tu resultado.",
            ],
          },
          {
            type: "text",
            heading: "Por qué usamos avatares docentes",
            paragraphs: [
              "Los avatares presentan las lecciones grabadas. En las evaluaciones orales designadas, conversan contigo en tiempo real y adaptan sus preguntas a tus respuestas. Este modelo nos ayuda a mantener la mensualidad asequible.",
            ],
          },
        ],
      },

      faq: {
        eyebrow: "Preguntas frecuentes",
        title: "Preguntas frecuentes",
        lead: "",
        ctas: [{ label: "Contáctanos", href: ENROLL_HREF, primary: true }],
        blocks: [
          {
            type: "faq",
            items: [
              {
                q: "¿Puedo empezar sin saber inglés?",
                a: "Sí. La primera unidad comienza con el alfabeto y te enseña a reconocer letras, escuchar diferencias entre sonidos y deletrear tu nombre.",
              },
              {
                q: "¿Tengo que empezar en la primera unidad?",
                a: "La evaluación de ingreso guía tu punto de partida. Si ya tienes conocimientos de inglés, puedes comenzar más adelante en la ruta.",
              },
              {
                q: "¿Las clases son en vivo?",
                a: "Las clases son grabadas y puedes repetirlas. La interacción en tiempo real con el avatar se usa en las evaluaciones orales designadas.",
              },
              {
                q: "¿Cuánto dura el programa?",
                a: "La ruta completa dura 24 meses. Si empiezas en una unidad posterior, tu recorrido dependerá de tu punto de ingreso y tu avance.",
              },
              {
                q: "¿Qué significa que C1 sea la meta?",
                a: "El programa está diseñado para desarrollar habilidades avanzadas. Las evaluaciones muestran qué puedes hacer en inglés y qué debes seguir practicando.",
              },
            ],
          },
        ],
      },

      partners: {
        eyebrow: "Convenios institucionales",
        title: "Alianzas para colegios e institutos técnicos",
        lead:
          "Ofrece a tus estudiantes una ruta de inglés de 24 meses, con niveles de A1 a C1 como meta, clases guiadas, seguimiento del progreso y evaluaciones orales con criterios comunes.",
        ctas: [{ label: "Solicitar un convenio o una demostración", href: "#partner-form", primary: true }],
        blocks: [
          {
            type: "list",
            heading: "Beneficios para instituciones aliadas",
            items: [
              "Tarifas preferenciales para grupos.",
              "Cupos de beca según el convenio de cada cohorte.",
              "Informes de progreso y nivel alcanzado por estudiante.",
            ],
          },
          { type: "partnerForm" },
        ],
      },

      privacy: {
        eyebrow: "Protección de datos y menores",
        title: "Aviso de privacidad y autorización del representante legal",
        lead:
          "Consulta cómo tratamos tus datos para gestionar tu inscripción, tu aprendizaje, tus evaluaciones y el soporte. La política explica tus derechos y cómo ejercerlos.",
        ctas: [],
        blocks: [
          {
            type: "text",
            heading: "Menores de edad",
            paragraphs: [
              "Para inscribir a una persona menor de 18 años, su representante legal debe revisar la política y autorizar el tratamiento de datos que corresponda. Las actividades de clase no piden fotos familiares ni requieren divulgar información personal sensible.",
            ],
          },
          {
            type: "text",
            heading: "Referencias legales",
            paragraphs: ["Ley 1581 de 2012 y Decreto 1074 de 2015, art. 2.2.2.25.2.9."],
          },
          {
            type: "cta",
            title: "Política de tratamiento de datos personales",
            body: "Consulta cómo tratamos tus datos personales.",
            label: "Ver la política",
            href: "/privacy",
          },
        ],
      },
    },
  },
};
