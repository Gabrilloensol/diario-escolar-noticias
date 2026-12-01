import { useEffect, useRef, useState } from "react";
import { ArrowRight, Award, Check, ChevronDown, Eye, Flag, Mic, PenLine, RotateCcw, ShieldCheck, X } from "lucide-react";
import { editorialChallenges } from "../utils/missions.js";

const icons = { eye: Eye, mic: Mic, pen: PenLine, revision: RotateCcw, shield: ShieldCheck, flag: Flag };
const levels = ["Explora la noticia", "Construye tu historia", "Cuida tu edición"];
const routeNames = ["Mirar", "Investigar", "Redactar", "Reescribir", "Revisar", "Reflexionar"];

export default function MissionDesk({ progress, activeStep, go, studentName }) {
  const [open, setOpen] = useState(false);
  const navigate = index => { setOpen(false); go(index); };
  const [celebration, setCelebration] = useState(null);
  const nextLevel = progress.points < 35 ? 35 : progress.points < 70 ? 70 : 100;
  const current = progress.missions.find(mission => mission.step === activeStep && !mission.done)
    ?? progress.missions.find(mission => mission.step === activeStep);
  const announced = useRef(new Set(progress.missions.filter(m => m.done).map(m => m.id)));
  useEffect(() => {
    const earned = progress.missions.filter(m => m.done && !announced.current.has(m.id));
    if (earned.length) {
      earned.forEach(m => announced.current.add(m.id));
      setCelebration(earned.map(m => m.title).join(" · "));
    }
  }, [progress]);
  useEffect(() => {
    if (!celebration) return;
    const timer = setTimeout(() => setCelebration(null), 7000);
    return () => clearTimeout(timer);
  }, [celebration]);

  return <section className="mission-desk" aria-label="Misiones de la redacción">
    <div className="mission-strip">
      <div className="press-credential"><span className="credential-seal" aria-hidden="true"><Award size={27} strokeWidth={1.4} /><b>{progress.level}</b></span><div><span className="micro-label">PASE DE PRENSA / NIVEL {progress.level}</span><strong>{levels[progress.level - 1]}</strong><span className="credential-owner">{studentName?.trim() || "Corresponsal en formación"}</span><span>{progress.completed} de 6 sellos · {progress.points === 100 ? "Ruta completada" : `${nextLevel - progress.points} PP para ${progress.level < 3 ? "el siguiente nivel" : "completar la ruta"}`}</span></div></div>
      <div className="mission-next"><span className="micro-label">{progress.next ? "TU PRÓXIMA MISIÓN" : "RUTA COMPLETADA"}</span><button onClick={() => navigate(progress.next?.step ?? 5)}>{progress.next?.title || "Comparte lo que aprendiste"}<ArrowRight size={16} /></button></div>
      <div className="mission-score"><strong>{progress.points}<span>/100</span></strong><span>Puntos de proceso</span><progress className="sr-only" max="100" value={progress.points} aria-label="Puntos de proceso" /><div className="mission-meter" aria-hidden="true"><div style={{ transform: `scaleX(${progress.points / 100})` }} /></div></div>
      <button className="mission-toggle" aria-expanded={open} aria-controls="mission-passport" onClick={() => setOpen(v => !v)}><span>{open ? "Cerrar misiones" : "Ver misiones"}</span><ChevronDown size={17} /></button>
    </div>
    <nav className="mission-route" aria-label="Recorrido de misiones">{progress.missions.map((mission, index) => {
      const Icon = icons[mission.icon];
      const active = current?.id === mission.id;
      const recommended = progress.next?.id === mission.id;
      return <button key={mission.id} className={`route-node ${mission.done ? "route-done" : ""} ${active ? "route-active" : ""}`} aria-current={active ? "step" : undefined} title={`${mission.title}: ${mission.done ? "sello obtenido" : mission.progress}`} onClick={() => navigate(mission.step)}><span className="route-symbol" aria-hidden="true">{mission.done ? <Check size={19} /> : <Icon size={19} />}</span><span className="route-name">{routeNames[index]}</span><span className="route-state">{mission.done ? "Completada" : active ? "En curso" : recommended ? "Sugerida" : "Pendiente"}</span></button>;
    })}</nav>
    {open && <div id="mission-passport" className="mission-passport"><div className="passport-heading"><h2>Tu colección de sellos</h2><p>Señalan acciones registradas, no una calificación. Si retiras datos, la misión vuelve a quedar pendiente.</p></div><div className="mission-grid">{progress.missions.map((mission, index) => {
      const Icon = icons[mission.icon];
      return <article key={mission.id} style={{ "--card-order": index }} className={`mission-card ${mission.done ? "is-earned" : ""}`}><div className="mission-card-top"><span className="mission-medal" aria-hidden="true"><Icon size={25} strokeWidth={1.5} /></span><span className="mission-value">{mission.points} PP</span></div><span className="micro-label">MISIÓN 0{index + 1}</span><h3>{mission.title}</h3><p>{mission.detail}</p><div className="mission-card-status">{mission.done && <Check size={14} />} {mission.done ? "Sello obtenido" : mission.progress}</div><button onClick={() => navigate(mission.step)}>{mission.done ? "Volver a esta etapa" : mission.action}<ArrowRight size={14} /></button></article>;
    })}</div><p className="passport-note">Sin límite de tiempo ni competencia entre estudiantes. Cada misión aporta puntos una sola vez al total actual.</p></div>}
    {celebration && <div className="mission-celebration" role="status"><div className="reward-particles" aria-hidden="true">{Array.from({ length: 8 }, (_, i) => <i key={i} style={{ "--particle": i }} />)}</div><span className="celebration-check" aria-hidden="true"><Award size={24} /></span><div><strong>Nuevo sello en tu pase</strong><span>{celebration}</span></div><button className="icon-button" title="Cerrar logro" aria-label="Cerrar logro" onClick={() => setCelebration(null)}><X size={17} /></button></div>}
  </section>;
}

export function EditorialChallenge({ answers, update }) {
  const [index, setIndex] = useState(() => Math.max(0, editorialChallenges.findIndex(c => answers[c.id] !== c.answer)));
  const challenge = editorialChallenges[index];
  return <section className="editorial-challenge" aria-label="Retos de criterio periodístico">
    <div className="challenge-topline"><span className="challenge-tag"><Eye size={14} />ENTRENA TU MIRADA</span><span>{editorialChallenges.filter(c => answers[c.id] === c.answer).length}/3 resueltos</span></div>
    <nav className="challenge-tabs" aria-label="Elegir reto">{editorialChallenges.map((c, i) => <button key={c.id} aria-label={`Reto ${i + 1}: ${c.title}`} aria-pressed={index === i} onClick={() => setIndex(i)}>{answers[c.id] === c.answer ? <Check size={15} /> : `0${i + 1}`}<span>{c.skill}</span></button>)}</nav>
    <ChallengeQuestion key={challenge.id} challenge={challenge} answer={answers[challenge.id]} onAnswer={value => update("quizAnswers", challenge.id, value)} />
    {index < editorialChallenges.length - 1 && <button className="button button-quiet challenge-next" onClick={() => setIndex(i => i + 1)}>Siguiente reto<ArrowRight size={15} /></button>}
  </section>;
}

function ChallengeQuestion({ challenge, answer, onAnswer }) {
  const [selected, setSelected] = useState(answer || "");
  const submitted = Boolean(answer) && answer === selected;
  const correct = submitted && answer === challenge.answer;
  return <form onSubmit={event => { event.preventDefault(); if (selected) onAnswer(selected); }}>
    <fieldset><legend>{challenge.question}</legend>{challenge.options.map(([id, label], i) => <label key={id} className={`challenge-option ${selected === id ? "is-selected" : ""}`}><input type="radio" name={challenge.id} value={id} checked={selected === id} onChange={() => setSelected(id)} /><span className="option-letter" aria-hidden="true">{String.fromCharCode(65 + i)}</span><span>{label}</span></label>)}</fieldset>
    <button className="button button-dark" type="submit" disabled={!selected || submitted}>{correct ? "Reto resuelto" : "Comprobar respuesta"}{correct && <Check size={15} />}</button>
    {submitted && <div className={`challenge-feedback ${correct ? "is-correct" : ""}`} role="status"><strong>{correct ? "Esa decisión tiene fundamento." : "Piensa en esta pista."}</strong><p>{correct ? challenge.explanation : challenge.hint}</p></div>}
    {submitted && <button className="button button-quiet" type="button" onClick={() => { setSelected(""); onAnswer(""); }}>Volver a intentar</button>}
  </form>;
}
