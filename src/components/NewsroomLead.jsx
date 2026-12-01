import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, BookOpen } from "lucide-react";
import { getSchoolActivity, schoolActivities } from "../data/schoolActivities.js";

const feature = getSchoolActivity("un-zorro-en-el-wenumapu-teatro-2026");
const featuredActivities = [
  "encuentro-comunal-cueca-panguipulli-2026",
  "matetun-septimo-octavo-junio-2026",
  "reforestacion-arboles-nativos-2026"
].map(getSchoolActivity);

export default function NewsroomLead({ onReport, onReadModel, onChooseActivity }) {
  const reduceMotion = useReducedMotion();

  return (
    <>
      <section className="newsroom-lead" aria-labelledby="newsroom-title">
        <figure className="lead-photo">
          <img src={feature.photo} alt={feature.photoAlt} fetchPriority="high" width="1080" height="608" />
          <figcaption>
            <cite>Un zorro en el wenumapu</cite>
            <span>Archivo Escuela Rural Pullinque</span>
          </figcaption>
        </figure>
        <motion.div
          className="newsroom-lead-copy"
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, ease: [0.2, 0.65, 0.3, 1] }}
        >
          <p className="lead-kicker">Taller de periodismo · Pullinque</p>
          <h1 id="newsroom-title">Diario Escolar</h1>
          <p className="lead-deck">Investiga un hecho de tu escuela y conviértelo en noticia.</p>
          <div className="button-row lead-actions">
            <button type="button" className="button lead-primary" onClick={onReport}>
              Explorar el archivo <ArrowRight size={18} aria-hidden="true" />
            </button>
            <button type="button" className="button lead-secondary" onClick={onReadModel}>
              <BookOpen size={17} aria-hidden="true" /> Leer el modelo
            </button>
          </div>
        </motion.div>
      </section>
      <section className="front-stories" aria-labelledby="front-stories-title">
        <header className="front-stories-header">
          <h2 id="front-stories-title">Historias de Pullinque</h2>
          <button type="button" className="front-stories-all" onClick={onReport}>
            <span>Ver las {schoolActivities.length} actividades</span><ArrowRight size={17} aria-hidden="true" />
          </button>
        </header>
        <ul className="front-stories-grid">
          {featuredActivities.map(activity => (
            <li key={activity.id}>
              <button type="button" className="front-story" onClick={() => onChooseActivity(activity.id)}>
                <span className="front-story-photo"><img src={activity.photo} alt="" loading="lazy" decoding="async" /></span>
                <span className="front-story-copy"><span className="front-story-category">{activity.category}</span><strong>{activity.title}</strong></span>
                <ArrowUpRight className="front-story-arrow" size={17} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
