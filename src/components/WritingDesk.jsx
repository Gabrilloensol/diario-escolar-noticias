import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Check, Clipboard, Focus, Link2, PenLine } from "lucide-react";
import { getSchoolActivity } from "../data/schoolActivities.js";
import { articleFields, cohesionTools } from "../utils/editorial.js";
import { wordCount } from "../utils/progress.js";

export default function WritingDesk({ state, update, generateDraft, activeField, onSelect, focused, onFocusMode, onRead, onReview }) {
  const editor = useRef(null);
  const focusPending = useRef(false);
  const [connection, setConnection] = useState(0);
  const index = Math.max(0, articleFields.findIndex(([key]) => key === activeField));
  const [key, label, hint, placeholder] = articleFields[index];
  const value = state.article[key] || "";
  const written = articleFields.filter(([field]) => state.article[field]?.trim()).length;
  const activity = getSchoolActivity(state.plan.activityId);
  const choose = field => {
    if (field === key) editor.current?.focus();
    else { focusPending.current = true; onSelect(field); }
  };
  useEffect(() => {
    if (focusPending.current) { editor.current?.focus({ preventScroll: true }); focusPending.current = false; }
  }, [key]);
  const common = { ref: editor, id: `article-${key}`, value, onChange: event => update("article", key, event.target.value), placeholder, lang: "es", spellCheck: true, "aria-describedby": "writing-hint" };

  return <section className="writing-desk" aria-label="Mesa de escritura">
    <div className="writing-desk-toolbar"><span><PenLine size={16} />MESA DE ESCRITURA</span><div><button className="icon-button" title="Leer mi noticia" aria-label="Leer mi noticia" onClick={onRead}><BookOpen size={18} /></button>{!focused && <button className="button" onClick={onFocusMode}><Focus size={16} />Concentrarme</button>}</div></div>
    {activity && !focused && <a className="writing-source" href={activity.source} target="_blank" rel="noreferrer">
      <img src={activity.photo} alt="" width="68" height="48" decoding="async" />
      <span><small>Fuente de referencia</small><strong>{activity.title}</strong></span>
      <ArrowUpRight size={18} aria-hidden="true" />
    </a>}
    <nav className="story-sections" aria-label="Apartados de la noticia">{articleFields.map(([field, title], i) => <button key={field} aria-pressed={field === key} aria-controls="writing-surface" onClick={() => choose(field)}><span className="section-token" aria-hidden="true">{state.article[field]?.trim() ? <Check size={14} /> : `0${i + 1}`}</span><span>{title}</span><span className="sr-only">{state.article[field]?.trim() ? ", con texto" : ", sin texto"}</span></button>)}</nav>
    <div className="writing-surface" id="writing-surface">
      <div className="writing-section-meta"><span>Apartado {index + 1} de {articleFields.length}</span>{key === "caption" && <span>Opcional · si usas fotografía</span>}</div>
      <label className="writing-input-label" htmlFor={`article-${key}`}>{label}</label><p id="writing-hint">{hint}</p>
      <div key={key} className={`writing-page writing-page--${key}`}>{key === "headline" || key === "caption" ? <input {...common} /> : <textarea {...common} rows={key === "body" ? 10 : 6} />}</div>
      <div className="writing-surface-footer">
        <span>{wordCount(value)} palabras en este apartado</span>
        <div className="writing-completion">
          <span>{written}/{articleFields.length} apartados con texto</span>
          <span className="writing-completion-track" aria-hidden="true">
            {articleFields.map(([field]) => <i key={field} data-written={Boolean(state.article[field]?.trim())} />)}
          </span>
        </div>
      </div>
    </div>
    <div className="writing-section-controls"><button className="icon-button" disabled={index === 0} title="Apartado anterior" aria-label="Apartado anterior" onClick={() => choose(articleFields[index - 1][0])}><ArrowLeft size={18} /></button><button className="button" onClick={() => index === articleFields.length - 1 ? onReview() : choose(articleFields[index + 1][0])}>{index === articleFields.length - 1 ? "Revisar mi noticia" : `Seguir: ${articleFields[index + 1][1]}`}<ArrowRight size={15} /></button></div>
    <details className="writing-reference"><summary><Clipboard size={16} />Mi cuaderno de reporteo</summary><dl>{[["what", "Hecho"], ["who", "Protagonistas"], ["when", "Fecha"], ["where", "Lugar"], ["source", "Fuente"], ["fact", "Dato verificable"], ["quote", "Cita registrada"]].map(([field, title]) => <div key={field}><dt>{title}</dt><dd>{state.plan[field]?.trim() || "Por registrar"}</dd></div>)}</dl><button className="button" onClick={generateDraft}><Clipboard size={15} />Usar mis datos</button></details>
    <details className="writing-reference"><summary><Link2 size={16} />Conectar las ideas</summary><div className="connection-choices" aria-label="Tipo de conexión">{cohesionTools.map(([title], i) => <button key={title} aria-pressed={connection === i} onClick={() => setConnection(i)}>{title}</button>)}</div><div className="connection-example" key={connection}><strong>{cohesionTools[connection][1]}</strong><p>{cohesionTools[connection][2]}</p></div></details>
  </section>;
}
