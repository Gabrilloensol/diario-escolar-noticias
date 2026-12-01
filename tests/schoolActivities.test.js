import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { schoolActivities, schoolPhotoCredit } from "../src/data/schoolActivities.js";
import { draftFromReporting, getPublicationPhoto, publicationDefaults, replacePublicationPhoto, selectReportingActivity } from "../src/utils/editorial.js";
import { prepareDelivery } from "../src/utils/delivery.js";

const [first, second] = schoolActivities;
const blank = () => ({ plan: { activityId: "", source: "", topic: "" }, article: {}, publication: { ...publicationDefaults } });

test("cada actividad tiene una fuente institucional propia y una foto JPEG empaquetable", () => {
  assert.equal(new Set(schoolActivities.map(activity => activity.id)).size, schoolActivities.length);
  for (const activity of schoolActivities) {
    assert.equal(activity.source, `https://escuelaruralpullinque.cl/noticias/${activity.id}`);
    const photo = readFileSync(new URL(`../public${activity.photo}`, import.meta.url));
    assert.deepEqual([...photo.subarray(0, 3)], [255, 216, 255]);
    assert.ok(activity.photoAlt && activity.question && activity.date);
  }
});

test("elegir una ficha conserva el trabajo y no completa el borrador ni las fuentes consultadas", () => {
  const state = blank();
  state.plan.fact = "Un dato registrado por el estudiante";
  state.article.headline = "Mi titular";
  const selected = selectReportingActivity(state, first.id);
  assert.equal(selected.plan.fact, state.plan.fact);
  assert.equal(selected.plan.source, "");
  assert.equal(selected.article, state.article);
  const withReferenceOnly = selectReportingActivity(blank(), first.id);
  assert.ok(Object.values(draftFromReporting(withReferenceOnly)).every(value => !value));
  assert.match(prepareDelivery(withReferenceOnly).body, /Publicación de referencia/);
  assert.doesNotMatch(prepareDelivery(withReferenceOnly).body, /Fuentes consultadas/);
});

test("la foto del archivo se elige explícitamente y se retira al cambiar de actividad", () => {
  const selected = selectReportingActivity(blank(), first.id);
  assert.equal(getPublicationPhoto(selected), "");
  const illustrated = replacePublicationPhoto(selected, { activityId: first.id });
  assert.equal(getPublicationPhoto(JSON.parse(JSON.stringify(illustrated))), first.photo);
  assert.equal(illustrated.publication.photoCredit, schoolPhotoCredit);
  assert.equal(illustrated.publication.photoAlt, first.photoAlt);
  assert.equal(replacePublicationPhoto(selected, { activityId: second.id }), selected);
  const changed = selectReportingActivity(illustrated, second.id);
  assert.equal(getPublicationPhoto(changed), "");
  assert.equal(changed.publication.photoCredit, "");
});

test("las imágenes propias de borradores anteriores siguen funcionando", () => {
  const state = blank();
  const legacy = { ...state, publication: { photo: "data:image/png;base64,abc", photoCredit: "Crédito propio" } };
  assert.equal(getPublicationPhoto(selectReportingActivity(legacy, first.id)), legacy.publication.photo);
  assert.equal(getPublicationPhoto(replacePublicationPhoto(legacy)), "");
});
