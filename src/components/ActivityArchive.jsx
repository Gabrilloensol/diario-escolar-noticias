import { useRef, useState } from "react";
import { ArrowUpRight, Check, ChevronDown, Newspaper, Search } from "lucide-react";
import { schoolActivities, schoolPhotoCredit } from "../data/schoolActivities.js";

const categories = [...new Set(schoolActivities.map(item => item.category))];

export default function ActivityArchive({ activity, onSelect, initiallyOpen = false }) {
  const archive = useRef(null);
  const [open, setOpen] = useState(initiallyOpen);
  const [category, setCategory] = useState("");
  const visibleActivities = category ? schoolActivities.filter(item => item.category === category) : schoolActivities;
  function select(id) {
    onSelect(id);
    setOpen(false);
    archive.current.querySelector("summary").focus();
  }

  return (
    <section className="activity-archive" aria-labelledby="archive-title">
      <h2 id="archive-title"><Newspaper size={24} strokeWidth={1.5} aria-hidden="true" /> Historias de Pullinque</h2>
      <p>Elige una actividad del archivo escolar o investiga un hecho propio.</p>
      <details ref={archive} className="editorial-details activity-picker" open={open} onToggle={event => setOpen(event.currentTarget.open)}>
        <summary>
          {activity ? "Cambiar actividad" : `Explorar ${schoolActivities.length} actividades`}
          <ChevronDown size={17} aria-hidden="true" />
        </summary>
        <div className="archive-filter">
          <div className="archive-filter-control">
            <label htmlFor="archive-category">Sección</label>
            <select id="archive-category" value={category} onChange={event => setCategory(event.target.value)}>
              <option value="">Todas las secciones</option>
              {categories.map(name => <option key={name}>{name}</option>)}
            </select>
          </div>
          <span className="archive-count" role="status">{visibleActivities.length} {visibleActivities.length === 1 ? "actividad" : "actividades"}</span>
        </div>
        <ul className="activity-grid">
          {visibleActivities.map(item => (
            <li key={item.id}>
              <button type="button" aria-pressed={item.id === activity?.id} onClick={() => select(item.id)}>
                <span className="archive-thumbnail"><img loading="lazy" decoding="async" src={item.photo} alt="" /></span>
                <span className="activity-card-text">
                  <span className="activity-meta">{item.category}</span>
                  <strong>{item.title}</strong>
                  <span className="archive-date">{item.date}</span>
                  {item.id === activity?.id && <span className="activity-selected"><Check size={14} />Elegida</span>}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </details>
      {activity && (
        <article key={activity.id} className="activity-brief" aria-label="Actividad elegida">
          <div className="activity-meta">{activity.category} · Fecha de publicación: {activity.date}</div>
          <h3>{activity.title}</h3>
          <p>{activity.note}</p>
          <div className="reporting-question"><Search size={18} aria-hidden="true" /><p><strong>Pregunta para investigar</strong>{activity.question}</p></div>
          <figure>
            <img src={activity.photo} alt={activity.photoAlt} decoding="async" />
            <figcaption>{schoolPhotoCredit}</figcaption>
          </figure>
          <div className="button-row">
            <a className="button" href={activity.source} target="_blank" rel="noreferrer">
              Leer noticia original <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <button type="button" className="button button-quiet" onClick={() => select("")}>Usar un tema propio</button>
          </div>
        </article>
      )}
    </section>
  );
}
