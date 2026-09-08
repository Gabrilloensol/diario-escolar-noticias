import test from "node:test";
import assert from "node:assert/strict";
import { buildEmailFile, prepareDelivery, MAILTO_SAFE_LENGTH } from "../src/utils/delivery.js";
import { institution } from "../src/data/institution.js";

const state = () => ({
  student: { name: "Autora de prueba", course: "6.º básico", date: "2026-09-08" },
  article: { headline: "Una noticia", lead: "Ocurrió en la escuela.", body: "El curso participó.", closing: "", caption: "" },
  plan: { source: "Docente responsable" }, checks: { claridad: true },
  reviewEvidence: { claridad: "Evidencia privada de prueba" },
  selfAssessment: { learned: "Reflexión privada de prueba" },
  publication: { photo: "data:image/jpeg;base64,SECRET" }
});

test("destinatario institucional fijo y correcto", () => {
  const draft = prepareDelivery(state());
  assert.equal(draft.to, "gabriel.vergara@eduvaldivia.gob.cl");
  assert.ok(draft.mailto.startsWith(`mailto:${institution.email}?subject=`));
});
test("el borrador breve codifica el texto sin perder tildes", () => {
  const draft = prepareDelivery(state());
  assert.equal(draft.long, false);
  assert.ok(draft.mailto.length <= MAILTO_SAFE_LENGTH);
  const params = new URL(draft.mailto).searchParams;
  assert.equal(params.get("body"), draft.body);
  assert.match(draft.body, /Ocurrió/);
});
test("textos largos no se recortan: enlace sin cuerpo y archivo completo", () => {
  const s = state();
  s.article.body = "Párrafo extenso con información.\n".repeat(500);
  const draft = prepareDelivery(s);
  assert.equal(draft.long, true);
  assert.equal(new URL(draft.mailto).searchParams.get("body"), null);
  const eml = buildEmailFile(draft);
  const payload = eml.split("\r\n\r\n")[1].replace(/\s/g, "");
  assert.equal(Buffer.from(payload, "base64").toString("utf8"), draft.body);
  assert.ok(draft.body.includes(s.article.body.trim()));
});
test("las evidencias requieren inclusion explicita; fotos y reflexion no se transmiten", () => {
  const without = prepareDelivery(state());
  assert.ok(!without.body.includes("Evidencia privada"));
  assert.ok(!without.body.includes("Reflexión privada"));
  assert.ok(!without.body.includes("SECRET"));
  assert.ok(prepareDelivery(state(), true).body.includes("Evidencia privada"));
});
test("el asunto no permite inyectar destinatarios ni encabezados", () => {
  const s = state();
  s.article.headline = "Título\r\nBcc: tercero@example.com";
  const draft = prepareDelivery(s);
  assert.ok(!/[\r\n]/.test(draft.subject));
  const headers = buildEmailFile(draft).split("\r\n\r\n")[0];
  assert.ok(!/^Bcc:/im.test(headers));
  assert.ok(headers.includes(`To: Gabriel Vergara <${institution.email}>`));
});
test("EML pliega el asunto Unicode y limita las lineas MIME", () => {
  const s = state();
  s.article.headline = "Niñez, educación y comunidad ".repeat(10);
  const draft = prepareDelivery(s);
  const eml = buildEmailFile(draft);
  const words = eml.split("\r\n\r\n")[0].match(/=\?UTF-8\?B\?[^?]+\?=/g);
  assert.ok(words.every(word => word.length <= 75));
  assert.equal(words.map(word => Buffer.from(word.slice(10, -2), "base64").toString("utf8")).join(""), draft.subject);
  assert.ok(eml.split("\r\n\r\n")[1].split("\r\n").every(line => line.length <= 76));
});
test("preparar la entrega no modifica texto, progreso ni estado de envio", () => {
  const s = state();
  const before = structuredClone(s);
  prepareDelivery(s, true);
  assert.deepEqual(s, before);
});
test("no se habilita una entrega sin noticia", () => {
  assert.equal(prepareDelivery({}).hasText, false);
  assert.equal(prepareDelivery({ article: { headline: "   " } }).hasText, false);
});
