import { badges, reviewCriteria, steps } from "../data/learningPath.js";
import { reviewPrompts } from "./editorial.js";
import { getSchoolActivity } from "../data/schoolActivities.js";

const countFilled = (values) => values.filter((value) => String(value || "").trim().length > 0).length;

export function wordCount(text) {
  const clean = String(text || "").trim();
  return clean ? clean.split(/\s+/).length : 0;
}

export function articleWordCount(article) {
  return wordCount(Object.values(article).join(" "));
}

export function getUnlockedBadges(state) {
  const reportFields = [
    state.plan.what,
    state.plan.who,
    state.plan.when,
    state.plan.where,
    state.plan.why,
    state.plan.how
  ];
  const checked = reviewCriteria.filter(([key]) => state.checks[key]).length;
  const unlocked = new Set();

  if (countFilled(reportFields) >= 4) unlocked.add("explorador");
  if (checked >= 5) unlocked.add("editor");
  if (countFilled([state.article.headline, state.article.lead, state.article.body]) === 3) unlocked.add("redactor");
  if (
    state.currentStep === steps.length - 1 &&
    state.selfAssessment.learned.trim() &&
    state.selfAssessment.nextImprove.trim()
  ) {
    unlocked.add("publicador");
  }

  return badges.map((badge) => ({ ...badge, unlocked: unlocked.has(badge.id) }));
}

export function getCompletionScore(state) {
  const reportScore = countFilled([
    state.plan.what,
    state.plan.who,
    state.plan.when,
    state.plan.where,
    state.plan.why,
    state.plan.how,
    state.plan.source,
    state.plan.fact
  ]);
  const articleScore = countFilled([
    state.article.headline,
    state.article.standfirst,
    state.article.lead,
    state.article.body,
    state.article.closing
  ]);
  const checkedScore = reviewCriteria.filter(([key]) => state.checks[key]).length;
  const reflectionScore = countFilled([state.selfAssessment.learned, state.selfAssessment.nextImprove]);
  const total = 8 + 5 + reviewCriteria.length + 2;

  return Math.round(((reportScore + articleScore + checkedScore + reflectionScore) / total) * 100);
}

export function feedbackForField(name, value) {
  const length = String(value || "").trim().length;
  if (!length) return { tone: "pending", text: "Pendiente: completa este dato para avanzar con seguridad." };
  if (name === "headline" && length > 90) return { tone: "warn", text: "Buen inicio. Prueba un titular mas breve y directo." };
  if (name === "lead" && wordCount(value) < 18) return { tone: "warn", text: "El lead necesita mas contexto: incluye que, quien, cuando y donde." };
  if (name === "body" && wordCount(value) < 30) return { tone: "warn", text: "Agrega detalles, una fuente o un dato para fortalecer la noticia." };
  return { tone: "good", text: "Vas bien: este apartado ya aporta informacion util." };
}

export function buildFullText(state, unlockedBadges) {
  const article = state.article;
  const activity = getSchoolActivity(state.plan.activityId);
  return [
    "EL DIARIO ESCOLAR",
    `Estudiante: ${state.student.name || "Sin nombre"}`,
    `Curso: ${state.student.course || "Sin curso"}`,
    `Fecha: ${state.student.date || "Sin fecha"}`,
    "",
    article.headline || "Titular pendiente",
    article.standfirst || "Bajada pendiente",
    "",
    article.lead || "Lead pendiente",
    "",
    article.body || "Cuerpo pendiente",
    "",
    article.closing || "Cierre pendiente",
    "",
    `Pie de imagen: ${article.caption || "Pendiente"}`,
    "",
    "DATOS DE REPORTEO",
    ...(activity ? [`Publicación de referencia: ${activity.title} (${activity.source})`] : []),
    `Que: ${state.plan.what || state.plan.topic || "Pendiente"}`,
    `Quien: ${state.plan.who || "Pendiente"}`,
    `Cuando: ${state.plan.when || "Pendiente"}`,
    `Donde: ${state.plan.where || "Pendiente"}`,
    `Por que: ${state.plan.why || "Pendiente"}`,
    `Como: ${state.plan.how || "Pendiente"}`,
    `Fuente: ${state.plan.source || "Pendiente"}`,
    `Cita: ${state.plan.quote || "Pendiente"}`,
    `Dato: ${state.plan.fact || "Pendiente"}`,
    "",
    "REVISION CON EVIDENCIAS",
    ...reviewPrompts.map(([key, title]) => `${title}: ${state.checks[key] ? "Revisado por el estudiante" : "Pendiente de revisar"}. ${state.reviewEvidence?.[key] || "Sin evidencia registrada."}`),
    "",
    `Credito fotografico: ${state.publication?.photoCredit || "No registrado"}`,
    "",
    "AUTOEVALUACION",
    `Confianza: ${state.selfAssessment.confidence}/5`,
    `Aprendi: ${state.selfAssessment.learned || "Pendiente"}`,
    `Proximo paso: ${state.selfAssessment.nextImprove || "Pendiente"}`,
    "",
    `Sellos de proceso: ${unlockedBadges.filter((badge) => badge.unlocked).map((badge) => badge.title).join(", ") || "Sin sellos aun"}`,
    "Los sellos indican acciones registradas, no una calificacion de la noticia."
  ].join("\n");
}
