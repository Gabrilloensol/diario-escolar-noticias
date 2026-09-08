import {
  BadgeCheck,
  BookOpenCheck,
  ClipboardCheck,
  FileText,
  Mic,
  Newspaper,
  PenLine,
  Sparkles,
  Target
} from "lucide-react";

export const STORAGE_KEY = "diario-escolar-progreso-v3";

export const steps = [
  {
    id: "inicio",
    title: "Proposito",
    shortTitle: "Inicio",
    subtitle: "Comprende el desafio y prepara tu ruta",
    icon: Target,
    image: "/images/newsroom.svg",
    skill: "Planificar una tarea de escritura"
  },
  {
    id: "modelo",
    title: "Lee el modelo",
    shortTitle: "Modelo",
    subtitle: "Reconoce como se organiza una noticia",
    icon: Newspaper,
    image: "/images/newspaper-stack.svg",
    skill: "Identificar estructura periodistica"
  },
  {
    id: "reporteo",
    title: "Investiga el hecho",
    shortTitle: "Reporteo",
    subtitle: "Reune datos, fuente y preguntas clave",
    icon: Mic,
    image: "/images/reporter-kit.svg",
    skill: "Seleccionar informacion relevante"
  },
  {
    id: "redaccion",
    title: "Redacta la noticia",
    shortTitle: "Redaccion",
    subtitle: "Convierte tus datos en un texto claro",
    icon: PenLine,
    image: "/images/writing-desk.svg",
    skill: "Escribir con claridad y objetividad"
  },
  {
    id: "revision",
    title: "Edita y mejora",
    shortTitle: "Revision",
    subtitle: "Aplica criterios antes de publicar",
    icon: ClipboardCheck,
    image: "/images/editor.svg",
    skill: "Revisar calidad y evidencia"
  },
  {
    id: "cierre",
    title: "Cierre y logros",
    shortTitle: "Cierre",
    subtitle: "Reflexiona, descarga y comparte",
    icon: BadgeCheck,
    image: "/images/final-paper.svg",
    skill: "Comunicar avances y autoevaluar"
  }
];

export const defaultState = {
  currentStep: 0,
  student: {
    name: "",
    course: "6.º básico",
    date: new Date().toISOString().slice(0, 10)
  },
  plan: {
    topic: "",
    what: "",
    who: "",
    when: "",
    where: "",
    why: "",
    how: "",
    source: "",
    quote: "",
    fact: "",
    image: ""
  },
  article: {
    headline: "",
    standfirst: "",
    lead: "",
    body: "",
    closing: "",
    caption: ""
  },
  checks: {
    estructura: false,
    preguntas: false,
    claridad: false,
    objetividad: false,
    fuente: false,
    ortografia: false
  },
  selfAssessment: {
    confidence: 3,
    learned: "",
    nextImprove: ""
  },
  feedbackLog: []
};

export const quickTopics = [
  "Feria científica",
  "Campeonato deportivo",
  "Jornada de lectura",
  "Huerto escolar",
  "Campaña solidaria",
  "Taller de convivencia"
];

export const sourceOptions = [
  "estudiante participante",
  "docente encargado/a",
  "equipo de convivencia",
  "bibliotecaria/o",
  "director/a",
  "apoderado/a"
];

export const modelArticle = {
  headline: "Estudiantes participaron en jornada de lectura en la biblioteca escolar",
  standfirst: "Distintos cursos compartieron lecturas en voz alta y recomendaciones de libros.",
  lead: "El jueves 18 de junio, estudiantes y docentes participaron en una jornada de lectura en la biblioteca escolar. Según el equipo organizador, el propósito fue fomentar el gusto por leer y compartir recomendaciones literarias.",
  body: "Durante la actividad, los cursos escucharon lecturas en voz alta y comentaron textos breves. Después, cada grupo presentó sus libros favoritos y explicó por qué los había elegido.",
  quote: '«Me gustó porque conocí libros nuevos y pude escuchar a mis compañeros», señaló una estudiante participante.',
  closing: "Al finalizar, los grupos dejaron sus recomendaciones escritas en el mural de la biblioteca."
};

export const reviewCriteria = [
  ["estructura", "Tiene titular, bajada, lead, cuerpo y cierre."],
  ["preguntas", "Responde que, quien, cuando, donde, por que y como."],
  ["claridad", "Las ideas son precisas y faciles de entender."],
  ["objetividad", "Informa hechos sin opiniones personales."],
  ["fuente", "Incluye una fuente, cita o dato verificable."],
  ["ortografia", "Cuida ortografia, puntuacion y mayusculas."]
];

export const badges = [
  {
    id: "explorador",
    title: "Explorador de hechos",
    description: "Completa al menos 4 preguntas periodisticas.",
    icon: Mic
  },
  {
    id: "editor",
    title: "Editor responsable",
    description: "Marca 5 criterios de revision.",
    icon: BookOpenCheck
  },
  {
    id: "redactor",
    title: "Redactor claro",
    description: "Escribe titular, lead y cuerpo.",
    icon: FileText
  },
  {
    id: "publicador",
    title: "Proceso reflexionado",
    description: "Completa la autoevaluacion final; no certifica la calidad de la noticia.",
    icon: Sparkles
  }
];
