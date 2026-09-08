import test from "node:test";
import assert from "node:assert/strict";
import { articleFields, draftFromReporting, reviewPrompts } from "../src/utils/editorial.js";

const blank = () => ({ article: Object.fromEntries(articleFields.map(([key]) => [key, ""])), plan: {} });

test("un cuaderno vacio no produce hechos ni declaraciones", () => {
  assert.deepEqual(draftFromReporting(blank()), blank().article);
});

test("trasladar datos nunca sobrescribe texto redactado", () => {
  const state = blank();
  for (const [key] of articleFields) state.article[key] = `Texto original: ${key}`;
  state.plan = { what: "Otro hecho", source: "Una fuente", quote: "Otra cita" };
  assert.deepEqual(draftFromReporting(state), state.article);
});

test("las citas requieren fuente y palabras registradas", () => {
  const state = blank();
  state.plan = { quote: "Una declaracion sin fuente" };
  assert.equal(draftFromReporting(state).body, "");
  state.plan.source = "Docente responsable";
  assert.match(draftFromReporting(state).body, /Docente responsable/);
  assert.match(draftFromReporting(state).body, /Una declaracion sin fuente/);
});

test("la entrada conserva los datos esenciales y el cuerpo separa ideas", () => {
  const state = blank();
  state.plan = { what: "Se realizo una feria", who: "Sexto basico", when: "18 de junio", where: "Patio escolar", how: "Los grupos presentaron proyectos", fact: "Se expusieron 8 proyectos" };
  const draft = draftFromReporting(state);
  for (const key of ["what", "who", "when", "where"]) assert.ok(draft.lead.includes(state.plan[key]));
  assert.equal(draft.body.split("\n\n").length, 2);
  assert.equal(draft.closing, "");
  assert.equal(draft.standfirst, "");
});

test("la transferencia no modifica el cuaderno original", () => {
  const state = blank();
  state.plan = { what: "Un hecho registrado" };
  const before = structuredClone(state);
  draftFromReporting(state);
  assert.deepEqual(state, before);
});

test("los criterios mantienen las claves de los borradores existentes", () => {
  assert.deepEqual(reviewPrompts.map(([key]) => key), ["estructura", "preguntas", "claridad", "objetividad", "fuente", "ortografia"]);
});
