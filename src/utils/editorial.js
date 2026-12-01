import { getSchoolActivity, schoolPhotoCredit } from "../data/schoolActivities.js";

export const publicationDefaults = { layout: "classic", textSize: "normal", section: "Comunidad", photo: "", activityPhotoId: "", photoAlt: "", photoCredit: "" };

export function getPublicationPhoto(state) {
  const publication = state.publication || {};
  const activity = getSchoolActivity(state.plan?.activityId);
  if (activity && activity.id === publication.activityPhotoId) return activity.photo;
  return /^data:image\/(jpeg|png|webp);base64,/.test(publication.photo || "") ? publication.photo : "";
}

export function selectReportingActivity(state, id) {
  const activityId = getSchoolActivity(id)?.id || "";
  if (activityId === state.plan.activityId) return state;
  const publication = state.publication;
  return {
    ...state,
    plan: { ...state.plan, activityId },
    publication: publication.activityPhotoId
      ? { ...publication, activityPhotoId: "", photoAlt: "", photoCredit: "" }
      : publication
  };
}

export function replacePublicationPhoto(state, { activityId = "", upload = "" } = {}) {
  const activity = activityId === state.plan.activityId ? getSchoolActivity(activityId) : undefined;
  if (activityId && !activity) return state;
  return {
    ...state,
    publication: {
      ...state.publication,
      photo: upload,
      activityPhotoId: activity?.id || "",
      photoAlt: activity?.photoAlt || "",
      photoCredit: activity ? schoolPhotoCredit : ""
    }
  };
}

export const articleFields = [
  ["headline", "Titular", "El hecho principal, en pocas palabras.", "¿Qué merece saber tu comunidad?"],
  ["standfirst", "Bajada", "Amplía el titular sin repetirlo.", "Un dato que invite a seguir leyendo"],
  ["lead", "Entrada", "Presenta qué, quién, cuándo y dónde.", "Cuenta lo esencial en el primer párrafo"],
  ["body", "Desarrollo", "Una idea por párrafo. Detalles y fuentes que la sostengan.", "Desarrolla los hechos y atribuye la información"],
  ["closing", "Cierre", "Termina con un dato o una proyección confirmada.", "¿Qué información completa la noticia?"],
  ["caption", "Pie de fotografía", "Identifica lo que se ve y aporta contexto.", "Describe la fotografía de tu noticia"],
];

const clean = text => String(text || "").trim();
const sentence = text => { const value = clean(text); return value ? /[.!?…]$/.test(value) ? value : `${value}.` : ""; };

// Only use reported material: missing sources and quotations never receive invented defaults.
export function draftFromReporting(state) {
  const p = state.plan;
  const sourceQuote = clean(p.source) && clean(p.quote) ? `Según ${clean(p.source)}: «${clean(p.quote)}».` : "";
  const entry = [p.what, p.who && `Participantes: ${clean(p.who)}`, p.when && `Fecha: ${clean(p.when)}`, p.where && `Lugar: ${clean(p.where)}`].filter(Boolean).map(sentence).join(" ");
  const draft = { headline: clean(p.what || p.topic), standfirst: "", lead: entry, body: [sentence(p.how), sentence(p.fact), sourceQuote].filter(Boolean).join("\n\n"), closing: "", caption: "" };
  return Object.fromEntries(articleFields.map(([key]) => [key, clean(state.article[key]) ? state.article[key] : draft[key]]));
}

export const reviewPrompts = [
  ["estructura", "Estructura", "¿El titular y la entrada cuentan el mismo hecho? ¿Cada párrafo desarrolla una idea?"],
  ["preguntas", "Información esencial", "¿El lector puede ubicar qué pasó, quién participó, cuándo y dónde? No inventes causas desconocidas."],
  ["claridad", "Coherencia y cohesión", "¿Las ideas siguen un orden? ¿Se entiende a quién aluden «ellos», «esta» o «su»?"],
  ["objetividad", "Hechos y opiniones", "¿Distingues los hechos de las valoraciones? Atribuye las opiniones a quien las expresó."],
  ["fuente", "Fuentes", "¿Identificas quién entregó la información? ¿Las citas reproducen lo que realmente dijo?"],
  ["ortografia", "Edición final", "Relee en voz alta. Revisa concordancia, puntuación, mayúsculas y tildes."],
];

export const cohesionTools = [
  ["Tiempo", "Después / mientras", "Ordena lo que ocurrió. «Después de la lectura, los cursos compartieron sus comentarios»."],
  ["Adición", "Además / también", "Agrega información relacionada. «Además, la biblioteca recibió nuevas donaciones»."],
  ["Contraste", "Sin embargo", "Úsalo cuando hay una oposición real. «Llovió; sin embargo, la actividad continuó bajo techo»."],
  ["Causa", "Debido a / porque", "Explica una causa solo cuando está confirmada por tus fuentes."],
  ["Referentes", "El curso / sus integrantes", "Varía las expresiones sin volver ambiguo de quién estás hablando."],
];
