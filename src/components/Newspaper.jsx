import { Camera, PenLine } from "lucide-react";
import { institution } from "../data/institution.js";
import InstitutionBrand from "./InstitutionBrand.jsx";
import { articleFields, getPublicationPhoto } from "../utils/editorial.js";
import { getSchoolActivity } from "../data/schoolActivities.js";

function editionDate(value) {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return "Fecha de edición pendiente";
  const date = new Date(`${value}T12:00:00`);
  return Number.isNaN(date.getTime()) ? "Fecha de edición pendiente" : new Intl.DateTimeFormat("es-CL", { day: "numeric", month: "long", year: "numeric" }).format(date);
}

export default function Newspaper({ state, compact = false, model = false, onEdit, activeField }) {
  const { article, student, plan, publication = {} } = state;
  const paragraphs = (article.body || "").split(/\n\s*\n|\n/).map(text => text.trim()).filter(Boolean);
  const layout = publication.layout === "magazine" ? "magazine" : "classic";
  const textSize = publication.textSize === "large" ? "large" : "normal";
  const activity = getSchoolActivity(plan.activityId);
  const photo = getPublicationPhoto(state);
  const hasStory = Boolean(article.headline || article.lead || article.body);
  const editable = field => onEdit ? <button type="button" className="paper-edit" onClick={() => onEdit(field)} aria-label={`Editar ${articleFields.find(([key]) => key === field)[1].toLowerCase()}`} title="Editar en la redacción"><PenLine size={14} /></button> : null;
  const selection = field => ({ "data-paper-field": field, "data-active": activeField === field });

  return (
    <article className={`edition edition--${layout} ${compact ? "edition--compact" : ""} edition--${textSize}`} aria-label={model ? "Noticia de ejemplo ficticia" : "Vista de la noticia como diario"}>
      <InstitutionBrand compact />
      <div className="edition-topline"><span>{institution.commune}</span><span>{model ? "Modelo ficticio" : "Prensa escolar"}</span></div>
      <header className="edition-masthead"><p>El Diario Escolar</p><span>Historias que nos conectan</span></header>
      <div className="edition-dateline"><time dateTime={student.date || undefined}>{editionDate(student.date)}</time><span>{publication.section || "Comunidad"}</span><span>Edición escolar</span></div>
      <div className="edition-kicker"><span>{publication.section || "Comunidad"}</span>{!model && <span className="draft-stamp">Borrador</span>}</div>
      <div className="edition-headline" {...selection("headline")}><h2 className={!article.headline ? "paper-placeholder" : ""}>{article.headline || "Tu próxima historia comienza aquí"}</h2>{editable("headline")}</div>
      <div {...selection("standfirst")}>{article.standfirst ? <p className="edition-deck">{article.standfirst}</p> : <p className="edition-deck paper-placeholder screen-only">La bajada ampliará el titular con un dato relevante.</p>}{editable("standfirst")}</div>
      <div className="edition-byline"><span>Por <strong>{student.name || "Autoría pendiente"}</strong>{student.course && ` · ${student.course}`}</span></div>
      {photo ? <figure className="edition-photo"><img src={photo} alt={publication.photoAlt || article.caption || "Fotografía de la noticia escolar"} onError={event => { event.currentTarget.alt = "No se pudo mostrar la fotografía"; }} /><figcaption {...selection("caption")}>{article.caption}{publication.photoCredit && <span>Fotografía: {publication.photoCredit}</span>}{editable("caption")}</figcaption></figure> : !hasStory && <div className="edition-empty screen-only"><Camera size={28} strokeWidth={1} /><p>Un hecho real.<br /><em>Tu mirada para contarlo.</em></p><span>La portada se compone mientras escribes.</span></div>}
      <div className="edition-lead" {...selection("lead")}><p className={!article.lead ? "paper-placeholder screen-only" : ""}>{article.lead || "La entrada presentará qué ocurrió, quiénes participaron, cuándo y dónde."}</p>{editable("lead")}</div>
      <div className="edition-columns" {...selection("body")}>
        {paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        {!paragraphs.length && <p className="paper-placeholder screen-only">El desarrollo reunirá los detalles, los datos y las voces de tu comunidad.</p>}
        {article.closing && <p className="edition-closing" {...selection("closing")}>{article.closing}{editable("closing")}</p>}
        {editable("body")}
      </div>
      {!article.closing && activeField === "closing" && <div className="closing-guide screen-only" {...selection("closing")}>El cierre aparecerá aquí.{editable("closing")}</div>}
      {(plan.source || activity) && <div className="edition-source">
        {plan.source && <><strong>Fuentes consultadas</strong><p>{plan.source}</p></>}
        {activity && <p>Publicación de referencia: <a href={activity.source} target="_blank" rel="noreferrer">{activity.title}</a></p>}
      </div>}
      <footer className="edition-footer"><span>El Diario Escolar</span><span>{model ? "Ejemplo para aprender" : "Comunidad · Aprendizaje · Información"}</span></footer>
      <p className="edition-app-credit">{institution.credit}</p>
    </article>
  );
}
