// Unit 1 course structure and placement assessment screens.
// Sources: Skillbridge_English_Academy_Website_and_Unit_01.pdf
//   - Unit landing and lesson routing (Implementation notes, PDF p.117)
//   - Placement assessment screens (site copy section 06, PDF p.6)
//
// Only structure and learner-facing copy are here. Lesson videos, exercises,
// audio, scoring rules and the placement test items are NOT in the PDFs in a
// form the site can publish yet, so the pages say "coming soon" for them.

// Lesson titles are as written in the Unit 1 PDF (English only in the source).
// Each lesson has four skill videos (codes U01-Lxx-V-R/L/G/W) and activities.
// Activity names are labels derived from the PDF activity codes (A-LISTEN,
// A-REHEARSE, A-CHECK, A-GAME, A-SCENARIO, A-WRITING); they are not translated.
const CORE_ACTIVITIES = ["Listening activity", "Speaking rehearsal", "Lesson check"];
const LESSON_8_ACTIVITIES = [...CORE_ACTIVITIES, "Game", "Scenario", "Writing activity"];

export const UNIT_1_LESSONS = [
  { number: 1, title: "Letters A–F", activities: CORE_ACTIVITIES },
  { number: 2, title: "Letters G–M", activities: CORE_ACTIVITIES },
  { number: 3, title: "Letters N–T", activities: CORE_ACTIVITIES },
  { number: 4, title: "Letters U–Z", activities: CORE_ACTIVITIES },
  { number: 5, title: "Uppercase and lowercase", activities: CORE_ACTIVITIES },
  { number: 6, title: "Spelling names", activities: CORE_ACTIVITIES },
  { number: 7, title: "Spelling alphabet for clarity", activities: CORE_ACTIVITIES },
  { number: 8, title: "Letter names and speech sounds", activities: LESSON_8_ACTIVITIES },
];

// The four skill videos in every lesson. Codes match the PDF production IDs.
export const LESSON_VIDEO_SKILLS = [
  { suffix: "R", label: "Reading" },
  { suffix: "L", label: "Listening" },
  { suffix: "G", label: "Grammar" },
  { suffix: "W", label: "Writing" },
];

// Media sources are configured per environment. With no base URL set, every
// slot shows a placeholder: no file is assumed to exist.
const UNIT1_VIDEO_BASE = process.env.NEXT_PUBLIC_ENGLISH_UNIT1_VIDEO_BASE || null;
const LETTER_AUDIO_BASE = process.env.NEXT_PUBLIC_ENGLISH_LETTER_AUDIO_BASE || null;

export function unit1VideoCode(lessonNumber, suffix) {
  return `U01-L${String(lessonNumber).padStart(2, "0")}-V-${suffix}`;
}

export function unit1VideoSrc(code) {
  return UNIT1_VIDEO_BASE ? `${UNIT1_VIDEO_BASE}/${code}.mp4` : null;
}

export function letterAudioSrc(letter) {
  return LETTER_AUDIO_BASE ? `${LETTER_AUDIO_BASE}/letter-${letter.toLowerCase()}.mp3` : null;
}

// Letter reference from the Unit 1 "Letters and spelling code words" table.
// `ipa` is null where the source is blank or appears wrong, so it is not shown
// until a qualified English speaker verifies it (see the content checklist).
export const LETTER_CODES = [
  { letter: "A", ipa: "/e/", code: "Alfa" },
  { letter: "B", ipa: "/bi/", code: "Bravo" },
  { letter: "C", ipa: "/si/", code: "Charlie" },
  { letter: "D", ipa: null, code: "Delta", ipaNote: "/di/ in the source, same as G: under review" },
  { letter: "E", ipa: "/i/", code: "Echo" },
  { letter: "F", ipa: "/f/", code: "Foxtrot" },
  { letter: "G", ipa: null, code: "Golf", ipaNote: "/di/ in the source, same as D: under review" },
  { letter: "H", ipa: "/et/", code: "Hotel" },
  { letter: "I", ipa: "/a/", code: "India" },
  { letter: "J", ipa: "/de/", code: "Juliett" },
  { letter: "K", ipa: "/ke/", code: "Kilo" },
  { letter: "L", ipa: "/l/", code: "Lima" },
  { letter: "M", ipa: "/m/", code: "Mike" },
  { letter: "N", ipa: "/n/", code: "November" },
  { letter: "O", ipa: "/o/", code: "Oscar" },
  { letter: "P", ipa: "/pi/", code: "Papa" },
  { letter: "Q", ipa: "/kju/", code: "Quebec" },
  { letter: "R", ipa: null, code: "Romeo", ipaNote: "IPA blank in the source: under review" },
  { letter: "S", ipa: "/s/", code: "Sierra" },
  { letter: "T", ipa: "/ti/", code: "Tango" },
  { letter: "U", ipa: "/ju/", code: "Uniform" },
  { letter: "V", ipa: "/vi/", code: "Victor" },
  { letter: "W", ipa: "/dblju/", code: "Whiskey" },
  { letter: "X", ipa: "/ks/", code: "Xray" },
  { letter: "Y", ipa: "/wa/", code: "Yankee" },
  { letter: "Z", ipa: "/zi/", code: "Zulu", extra: "Z also has the name zed /zd/" },
];

// Activity pattern for each class, with minutes, as specified for classes 1–3.
export const CLASS_ACTIVITIES = {
  1: [
    { en: "Reading video", es: "Video de lectura", minutes: 3 },
    { en: "Reading card", es: "Tarjeta de lectura", minutes: 6 },
    { en: "Listening video", es: "Video de comprensión auditiva", minutes: 3 },
    { en: "Listening check", es: "Comprobación auditiva", minutes: 8 },
    { en: "Speaking rehearsal", es: "Práctica oral", minutes: 10 },
  ],
  2: [
    { en: "Grammar video", es: "Video de gramática", minutes: 3 },
    { en: "Grammar practice", es: "Práctica de gramática", minutes: 6 },
    { en: "Writing video", es: "Video de escritura", minutes: 3 },
    { en: "Writing", es: "Escritura", minutes: 8 },
    { en: "Game", es: "Juego", minutes: 10 },
  ],
  3: [
    { en: "Scenario preparation", es: "Preparación del escenario", minutes: 5 },
    { en: "Spoken simulation", es: "Simulación oral", minutes: 10 },
    { en: "Written confirmation", es: "Confirmación escrita", minutes: 7 },
    { en: "Lesson check", es: "Revisión de la lección", minutes: 8 },
  ],
};

export const COURSE_COPY = {
  en: {
    unitLabel: "Unit 1",
    eyebrow: "English Academy · Course",
    title: "Unit 1: letters and spelling",
    lead: "By the end of this unit you'll be ready to spell a name, check a code, and clear up a misunderstanding.",
    howTitle: "How each lesson is organized",
    how: "Each lesson has three classes. Each class has a fixed sequence of activities. Videos can be paused and replayed.",
    classLabel: "Class",
    minutes: "min",
    lessonsTitle: "Lessons",
    lessonLabel: "Lesson",
    classesLabel: "Classes",
    contentPending: "Lesson videos and activities are being produced and will appear here.",
    assessmentTitle: "Unit assessment",
    assessmentBody:
      "The unit ends with an online part (12 points) and a speaking part (6 points), 18 points in total. It becomes available after all eight lessons are complete.",
    assessmentPending: "Assessment items are not yet available.",
    cta: "See the placement assessment",
    lettersCta: "Letters and code words",
    back: "Back to the English program",
  },
  es: {
    unitLabel: "Unidad 1",
    eyebrow: "Academia de Inglés · Curso",
    title: "Unidad 1: letras y deletreo",
    lead: "Al terminar esta unidad podrás deletrear un nombre, confirmar un código y aclarar un malentendido.",
    howTitle: "Cómo está organizada cada lección",
    how: "Cada lección tiene tres clases. Cada clase sigue una secuencia fija de actividades. Puedes pausar y repetir los videos.",
    classLabel: "Clase",
    minutes: "min",
    lessonsTitle: "Lecciones",
    lessonLabel: "Lección",
    classesLabel: "Clases",
    contentPending: "Los videos y actividades de las lecciones se están produciendo y aparecerán aquí.",
    assessmentTitle: "Evaluación de la unidad",
    assessmentBody:
      "La unidad termina con una parte en línea (12 puntos) y una parte oral (6 puntos), 18 puntos en total. Estará disponible al completar las ocho lecciones.",
    assessmentPending: "Los ítems de la evaluación aún no están disponibles.",
    cta: "Ver la evaluación de ingreso",
    lettersCta: "Letras y palabras de deletreo",
    back: "Volver al programa de inglés",
  },
};

// Placement assessment screens, in the order the learner sees them (site copy, section 06).
export const ASSESSMENT_SCREENS = {
  en: [
    {
      key: "before",
      title: "Before you start",
      body: "Sign in to My Space. Have a microphone and headphones or speakers ready for the conversation. When you're ready, select Start assessment.",
      checklist: true,
    },
    {
      key: "test",
      title: "1. Online test",
      body: "Read the English passage. Follow the instructions for each reading, writing, listening and grammar task. When you finish, select Submit answers.",
      pending: "The placement test passage and tasks are not yet available.",
    },
    {
      key: "conversation",
      title: "2. Eight-minute conversation",
      body: "Allow microphone access and check your audio. Speak in English with the teaching avatar about the passage you read. Ask the avatar to repeat a question if needed.",
      pending: "The live conversation is not yet available.",
    },
    {
      key: "result",
      title: "Your result in My Space",
      body: "If your result is pending, you'll see its status in My Space. When it's ready, review your recommended unit and the skills you can strengthen. Select Go to my unit.",
      pending: "Results are not yet available.",
    },
  ],
  es: [
    {
      key: "before",
      title: "Antes de comenzar",
      body: "Ingresa a Mi espacio. Ten listos un micrófono y audífonos o altavoces para la conversación. Cuando estés listo, selecciona Comenzar evaluación.",
      checklist: true,
    },
    {
      key: "test",
      title: "1. Prueba en línea",
      body: "Lee el texto en inglés. Sigue las instrucciones de cada ejercicio de lectura, escritura, comprensión auditiva y gramática. Al terminar, selecciona Enviar respuestas.",
      pending: "El texto y las tareas de la prueba de ingreso aún no están disponibles.",
    },
    {
      key: "conversation",
      title: "2. Conversación de ocho minutos",
      body: "Permite el acceso al micrófono y comprueba el audio. Conversa en inglés con el avatar docente sobre el texto que leíste. Si lo necesitas, pídele que repita la pregunta.",
      pending: "La conversación en vivo aún no está disponible.",
    },
    {
      key: "result",
      title: "Tu resultado en Mi espacio",
      body: "Si tu resultado está pendiente, verás el estado en Mi espacio. Cuando esté disponible, consulta la unidad recomendada y las habilidades que puedes reforzar. Selecciona Ir a mi unidad.",
      pending: "Los resultados aún no están disponibles.",
    },
  ],
};

export const MIC_COPY = {
  en: {
    check: "Check microphone",
    checking: "Checking…",
    ready: "Microphone is ready.",
    blocked: "Microphone access was blocked. Allow it in your browser settings and try again.",
    unsupported: "This browser can't access a microphone.",
    unavailable: "No microphone was found on this device.",
  },
  es: {
    check: "Comprobar micrófono",
    checking: "Comprobando…",
    ready: "El micrófono está listo.",
    blocked: "Se bloqueó el acceso al micrófono. Permítelo en la configuración del navegador e inténtalo de nuevo.",
    unsupported: "Este navegador no puede acceder a un micrófono.",
    unavailable: "No se encontró un micrófono en este dispositivo.",
  },
};
