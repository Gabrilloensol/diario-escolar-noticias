export const editorialChallenges = [
  {
    id: "source", title: "Distingue un hecho de una opinión", skill: "Criterio periodístico",
    question: "¿Qué frase atribuye una valoración a una fuente?",
    options: [
      ["opinion", "La jornada fue la mejor actividad del año."],
      ["attributed", "«Conocí libros nuevos», señaló una estudiante participante."],
      ["universal", "Todos disfrutaron muchísimo la jornada."]
    ],
    answer: "attributed",
    hint: "Busca quién expresa la valoración. «Todos» o «la mejor» no identifican una fuente.",
    explanation: "La cita permite distinguir la voz de la estudiante de la voz de quien informa. En tu noticia, registra solo declaraciones reales."
  },
  {
    id: "lead", title: "Encuentra la entrada más informativa", skill: "Información esencial",
    question: "¿Qué entrada permite ubicar mejor el hecho?",
    options: [
      ["vague", "Hace poco ocurrió algo muy interesante en nuestra comunidad."],
      ["opinion", "Leer es maravilloso y todos deberían hacerlo más seguido."],
      ["specific", "El 18 de junio, estudiantes y docentes compartieron lecturas en la biblioteca escolar."]
    ],
    answer: "specific",
    hint: "Comprueba si puedes responder qué, quién, cuándo y dónde sin adivinar.",
    explanation: "La entrada sitúa el hecho, sus participantes, la fecha y el lugar. Los detalles pueden desarrollarse después."
  },
  {
    id: "cohesion", title: "Conecta dos momentos", skill: "Cohesión textual",
    question: "Primero hubo una lectura. Luego se compartieron recomendaciones. ¿Qué conector conserva ese orden?",
    options: [
      ["contrast", "Sin embargo, los grupos compartieron recomendaciones."],
      ["sequence", "Después de la lectura, los grupos compartieron recomendaciones."],
      ["cause", "Por eso, los grupos compartieron recomendaciones."]
    ],
    answer: "sequence",
    hint: "Los datos indican una secuencia; no afirman una oposición ni una causa.",
    explanation: "«Después» ordena los momentos sin inventar una relación causal. Un conector debe expresar la relación real entre las ideas."
  }
];

const filled = value => typeof value === "string" && Boolean(value.trim());
const core = article => ["headline", "lead", "body"].every(key => filled(article?.[key]));
const reviewKeys = ["estructura", "preguntas", "claridad", "objetividad", "fuente", "ortografia"];

// Points describe the current draft, not an accumulating reward or a quality grade.
export function getEditorialMissions(state) {
  const plan = state.plan || {};
  const article = state.article || {};
  const solved = editorialChallenges.filter(c => state.quizAnswers?.[c.id] === c.answer).length;
  const reporting = ["what", "who", "when", "where", "source", "fact"].filter(key => filled(plan[key])).length;
  const paragraphs = (article.body || "").split(/\n\s*\n|\n/).filter(filled).length;
  const reviewed = reviewKeys.filter(key => state.checks?.[key] && filled(state.reviewEvidence?.[key])).length;
  const revised = core(article) && core(state.beforeRevision) && ["headline", "standfirst", "lead", "body", "closing"].some(key => (article[key] || "").trim() !== (state.beforeRevision[key] || "").trim());
  return [
    { id: "read", title: "Ojo periodístico", action: "Resolver los retos", detail: "Resuelve los tres retos del modelo.", progress: `${solved}/3 retos`, step: 1, points: 15, done: solved === 3, icon: "eye" },
    { id: "report", title: "Tras los hechos", action: "Completar el reporteo", detail: "Registra qué, quién, cuándo, dónde, una fuente y un dato verificable.", progress: `${reporting}/6 datos`, step: 2, points: 20, done: reporting === 6, icon: "mic" },
    { id: "write", title: "Una historia propia", action: "Redactar mi historia", detail: "Escribe titular, entrada y un desarrollo de al menos dos párrafos.", progress: core(article) && paragraphs >= 2 ? "Borrador organizado" : "Organiza tu borrador", step: 3, points: 20, done: core(article) && paragraphs >= 2, icon: "pen" },
    { id: "revise", title: "Segunda mirada", action: "Comparar y reescribir", detail: "Guarda una versión completa para comparar y modifica tu texto. El cambio no se califica automáticamente.", progress: revised ? "Dos versiones distintas" : "Compara dos versiones", step: 4, points: 15, done: revised, icon: "revision" },
    { id: "review", title: "Edición con evidencia", action: "Revisar los criterios", detail: "Con titular, entrada y cuerpo escritos, revisa los seis criterios y registra sus evidencias.", progress: `${reviewed}/6 revisiones`, step: 4, points: 20, done: core(article) && reviewed === 6, icon: "shield" },
    { id: "reflect", title: "Aprendizaje en voz alta", action: "Cerrar mi proceso", detail: "Con tu texto redactado, explica qué aprendiste y cuál será tu próximo paso.", progress: filled(state.selfAssessment?.learned) && filled(state.selfAssessment?.nextImprove) ? "Reflexión registrada" : "Reflexiona sobre tu texto", step: 5, points: 10, done: core(article) && filled(state.selfAssessment?.learned) && filled(state.selfAssessment?.nextImprove), icon: "flag" }
  ];
}

export function getMissionProgress(state) {
  const missions = getEditorialMissions(state);
  const points = missions.reduce((sum, mission) => sum + (mission.done ? mission.points : 0), 0);
  return { missions, points, completed: missions.filter(m => m.done).length, next: missions.find(m => !m.done), level: points >= 70 ? 3 : points >= 35 ? 2 : 1 };
}
