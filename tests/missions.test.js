import test from "node:test";
import assert from "node:assert/strict";
import { editorialChallenges, getMissionProgress } from "../src/utils/missions.js";

function completedDraft() {
  return {
    plan: Object.fromEntries(["what", "who", "when", "where", "source", "fact"].map(key => [key, "Dato registrado"])),
    article: { headline: "Titular", lead: "Entrada", body: "Primer parrafo.\n\nSegundo parrafo." },
    beforeRevision: { headline: "Titular", lead: "Entrada", body: "Version anterior." },
    checks: Object.fromEntries(["estructura", "preguntas", "claridad", "objetividad", "fuente", "ortografia"].map(key => [key, true])),
    reviewEvidence: Object.fromEntries(["estructura", "preguntas", "claridad", "objetividad", "fuente", "ortografia"].map(key => [key, "Evidencia de revision"])),
    selfAssessment: { learned: "Aprendizaje registrado", nextImprove: "Siguiente paso" },
    quizAnswers: Object.fromEntries(editorialChallenges.map(c => [c.id, c.answer]))
  };
}

test("navegar no otorga puntos", () => {
  for (let currentStep = 0; currentStep < 6; currentStep++) assert.equal(getMissionProgress({currentStep}).points, 0);
});
test("seis misiones suman exactamente cien puntos", () => {
  const progress = getMissionProgress(completedDraft());
  assert.equal(progress.points, 100);
  assert.equal(progress.completed, 6);
  assert.equal(progress.next, undefined);
  assert.equal(progress.level, 3);
});
test("recalcular o recargar no acumula recompensas", () => {
  const state = completedDraft();
  for (let i = 0; i < 20; i++) assert.equal(getMissionProgress(JSON.parse(JSON.stringify(state))).points, 100);
});
test("la revision necesita texto y evidencias, no solo casillas", () => {
  const state = completedDraft();
  state.reviewEvidence = {};
  assert.equal(getMissionProgress(state).missions.find(m => m.id === "review").done, false);
  state.article = {};
  assert.equal(getMissionProgress(state).missions.find(m => m.id === "reflect").done, false);
});
test("una respuesta equivocada o desconocida no resuelve el reto", () => {
  const state = completedDraft();
  state.quizAnswers.source = "invented";
  assert.equal(getMissionProgress(state).missions[0].done, false);
  assert.equal(getMissionProgress(state).missions[0].progress, "2/3 retos");
});
test("revertir o retirar evidencia retira el sello correspondiente", () => {
  const state = completedDraft();
  state.article = structuredClone(state.beforeRevision);
  assert.equal(getMissionProgress(state).missions.find(m => m.id === "revise").done, false);
  state.plan.source = "  ";
  assert.equal(getMissionProgress(state).missions.find(m => m.id === "report").done, false);
});
test("un espacio o salto vacio no constituye un segundo parrafo", () => {
  const state = completedDraft();
  state.article.body = "Un solo parrafo.\n\n   ";
  assert.equal(getMissionProgress(state).missions.find(m => m.id === "write").done, false);
});
test("no se requieren fotografias ni datos personales para completar la ruta", () => {
  const state = completedDraft();
  assert.equal(state.student, undefined);
  assert.equal(state.publication, undefined);
  assert.equal(getMissionProgress(state).points, 100);
});
test("calcular las misiones no modifica el borrador", () => {
  const state = completedDraft();
  const before = structuredClone(state);
  getMissionProgress(state);
  assert.deepEqual(state, before);
});
