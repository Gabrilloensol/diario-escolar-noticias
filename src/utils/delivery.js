import { institution } from "../data/institution.js";
import { reviewPrompts } from "./editorial.js";
import { getSchoolActivity } from "../data/schoolActivities.js";

const text = value => typeof value === "string" ? value.trim() : "";
const line = value => text(value).replace(/[\r\n\t]+/g, " ");
export const MAILTO_SAFE_LENGTH = 1800;

export function prepareDelivery(state, includeReview = false) {
  const article = state.article || {};
  const student = state.student || {};
  const activity = getSchoolActivity(state.plan?.activityId);
  const subject = Array.from(`Noticia escolar: ${line(article.headline) || "Borrador"} | ${line(student.name) || "Estudiante"}`).slice(0, 160).join("");
  const body = [
    `Profesor ${institution.teacher}:`, "", "Comparto mi noticia escolar para su revisión.",
    `${institution.school} · ${institution.commune}`,
    `Estudiante: ${text(student.name) || "Sin nombre registrado"}`,
    `Curso: ${text(student.course) || "Sin curso registrado"}`,
    `Fecha de edición: ${text(student.date) || "Sin fecha registrada"}`, "",
    ...["headline", "standfirst", "lead", "body", "closing"].flatMap(key => text(article[key]) ? [text(article[key]), ""] : []),
    ...(text(state.plan?.source) ? [`Fuentes consultadas: ${text(state.plan.source)}`, ""] : []),
    ...(activity ? [`Publicación de referencia: ${activity.title} (${activity.source})`, ""] : []),
    ...(text(article.caption) ? [`Pie de fotografía: ${text(article.caption)}`, ""] : []),
    ...(includeReview ? ["PAUTA DE REVISIÓN DEL ESTUDIANTE", ...reviewPrompts.map(([key, title]) => `${title}: ${state.checks?.[key] ? "Marcado como revisado" : "Pendiente"}. ${text(state.reviewEvidence?.[key]) || "Sin evidencia registrada."}`), ""] : []),
    "La fotografía y otros archivos no se adjuntan automáticamente."
  ].join("\r\n");
  const prefix = `mailto:${institution.email}?subject=${encodeURIComponent(subject)}`;
  const full = `${prefix}&body=${encodeURIComponent(body)}`;
  const long = full.length > MAILTO_SAFE_LENGTH;
  return { to: institution.email, subject, body, long, mailto: long ? prefix : full, hasText: ["headline", "lead", "body"].some(key => Boolean(text(article[key]))) };
}

function base64(value) {
  return btoa(Array.from(new TextEncoder().encode(value), byte => String.fromCharCode(byte)).join(""));
}

// Fold RFC 2047 words without splitting Unicode code points or allowing header injection.
function encodedSubject(subject) {
  const chunks = [];
  let current = "";
  for (const char of line(subject)) {
    if (new TextEncoder().encode(current + char).length > 42) { chunks.push(current); current = ""; }
    current += char;
  }
  if (current) chunks.push(current);
  return chunks.map(chunk => `=?UTF-8?B?${base64(chunk)}?=`).join("\r\n ");
}

export function buildEmailFile(draft) {
  return [
    `To: ${institution.teacher} <${institution.email}>`,
    `Subject: ${encodedSubject(draft.subject)}`,
    "X-Unsent: 1", "MIME-Version: 1.0",
    'Content-Type: text/plain; charset="UTF-8"', "Content-Transfer-Encoding: base64", "",
    (base64(draft.body).match(/.{1,76}/g) || []).join("\r\n"), ""
  ].join("\r\n");
}
