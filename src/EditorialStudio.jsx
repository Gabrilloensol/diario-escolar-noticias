import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, BookOpen, Clipboard, ClipboardCheck, Download, Eye, ImagePlus, Mail, Maximize2, Newspaper as NewspaperIcon, PenLine, Printer, RefreshCcw, Star, X } from "lucide-react";
import { STORAGE_KEY, defaultState, modelArticle, sourceOptions, steps } from "./data/learningPath.js";
import { articleWordCount, buildFullText } from "./utils/progress.js";
import { articleFields, draftFromReporting, getPublicationPhoto, publicationDefaults, replacePublicationPhoto, reviewPrompts, selectReportingActivity } from "./utils/editorial.js";
import { getSchoolActivity } from "./data/schoolActivities.js";
import ActivityArchive from "./components/ActivityArchive.jsx";
import Newspaper from "./components/Newspaper.jsx";
import MissionDesk, { EditorialChallenge } from "./components/MissionDesk.jsx";
import { editorialChallenges, getMissionProgress } from "./utils/missions.js";
import { institution } from "./data/institution.js";
import InstitutionBrand from "./components/InstitutionBrand.jsx";
import DeliveryDialog from "./components/DeliveryDialog.jsx";
import WritingDesk from "./components/WritingDesk.jsx";
import NewsroomLead from "./components/NewsroomLead.jsx";

const stageNames = ["Preparar", "Leer un modelo", "Reportear", "Redactar", "Revisar", "Mi edición"];
const modelState = {
  student: { name: "Redacción de ejemplo", course: "", date: "2026-06-18" },
  article: { ...modelArticle, body: `${modelArticle.body}\n\n${modelArticle.quote}` },
  plan: { source: "Personajes y declaraciones ficticios para esta actividad." },
  publication: { ...publicationDefaults, section: "Cultura" }
};
const freshState = () => {
  const base = structuredClone(defaultState);
  return { ...base, plan: { ...base.plan, activityId: "" }, publication: { ...publicationDefaults }, reviewEvidence: {}, quizAnswers: {}, beforeRevision: null };
};
function loadState() {
  const base = freshState();
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (!saved || typeof saved !== "object") return base;
    for (const section of ["student", "plan", "article", "selfAssessment", "checks", "publication"]) for (const [key, fallback] of Object.entries(base[section])) if (typeof saved[section]?.[key] === typeof fallback) base[section][key] = saved[section][key];
    base.currentStep = Number.isInteger(saved.currentStep) ? Math.max(0, Math.min(5, saved.currentStep)) : 0;
    base.selfAssessment.confidence = Math.max(1, Math.min(5, base.selfAssessment.confidence));
    for (const [key] of reviewPrompts) if (typeof saved.reviewEvidence?.[key] === "string") base.reviewEvidence[key] = saved.reviewEvidence[key];
    for (const [key] of reviewPrompts) if (!base.reviewEvidence[key]?.trim()) base.checks[key] = false;
    for (const challenge of editorialChallenges) if (challenge.options.some(([id]) => id === saved.quizAnswers?.[challenge.id])) base.quizAnswers[challenge.id] = saved.quizAnswers[challenge.id];
    if (saved.beforeRevision && articleFields.every(([key]) => typeof saved.beforeRevision[key] === "string")) base.beforeRevision = saved.beforeRevision;
    return base;
  } catch { return base; }
}

export default function EditorialStudio() {
  const [state, setState] = useState(loadState);
  const [view, setView] = useState("studio");
  const [notice, setNotice] = useState("");
  const [saveStatus, setSaveStatus] = useState("Guardado en este dispositivo");
  const [focusField, setFocusField] = useState(null);
  const [activeField, setActiveField] = useState("headline");
  const [focusMode, setFocusMode] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [deliveryOpen, setDeliveryOpen] = useState(false);
  const [showArchive, setShowArchive] = useState(false);
  const reduceMotion = useReducedMotion();
  const readerRef = useRef(null);
  const previewTrigger = useRef(null);
  const stageTitle = useRef(null);
  const focusStage = useRef(false);
  const words = articleWordCount(state.article);
  const missionProgress = useMemo(() => getMissionProgress(state), [state]);
  const showingModel = view === "studio" && state.currentStep === 1;
  const writing = view === "studio" && state.currentStep === 3;
  const focused = writing && focusMode;
  const showLead = view === "studio" && state.currentStep === 0;
  const StageTitle = showLead ? "h2" : "h1";
  const badges = useMemo(() => missionProgress.missions.map(mission => ({ title: mission.title, unlocked: mission.done })), [missionProgress]);
  const summary = useMemo(() => buildFullText(state, badges), [state, badges]);
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); setSaveStatus("Guardado en este dispositivo"); }
    catch { setSaveStatus("No se pudo guardar. Descarga el resumen antes de cerrar."); }
  }, [state]);
  useEffect(() => {
    if (!focusStage.current) return;
    focusStage.current = false;
    stageTitle.current?.focus();
  }, [state.currentStep]);
  useEffect(() => {
    if (focusField && view === "studio" && state.currentStep === 3) {
      const timer = setTimeout(() => { document.getElementById(`article-${focusField}`)?.focus(); setFocusField(null); }, 240);
      return () => clearTimeout(timer);
    }
  }, [focusField, view, state.currentStep]);
  useEffect(() => {
    if (!previewOpen) return;
    const dialog = readerRef.current;
    const trigger = document.activeElement;
    dialog?.showModal();
    dialog?.querySelector('[aria-label="Cerrar lectura ampliada"]')?.focus();
    return () => { dialog?.close(); trigger?.focus(); };
  }, [previewOpen]);
  const update = (section, key, value) => setState(current => ({ ...current, [section]: { ...current[section], [key]: value }, ...(section === "article" || section === "plan" ? { checks: { ...defaultState.checks } } : {}) }));
  const go = (index, archive = false) => { if (index !== 3) setFocusMode(false); setShowArchive(archive); setState(current => ({ ...current, currentStep: Math.max(0, Math.min(5, index)) })); setView("studio"); window.scrollTo({ top: 0, behavior: reduceMotion ? "instant" : "smooth" }); };
  const openFromLead = (index, archive = false) => {
    focusStage.current = true;
    go(index, archive);
  };
  const edit = field => { setPreviewOpen(false); go(3); setActiveField(field); setFocusField(field); };
  const download = () => { const url = URL.createObjectURL(new Blob([summary], { type: "text/plain;charset=utf-8" })); const a = document.createElement("a"); a.href = url; a.download = "mi-noticia-escolar.txt"; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); setNotice("Resumen descargado. Usa Imprimir / PDF para conservar la diagramación."); };
  const copy = async () => { try { await navigator.clipboard.writeText(summary); setNotice("Resumen copiado."); } catch { setNotice("No se pudo copiar. Puedes descargar el resumen."); } };
  const reset = () => { if (window.confirm("¿Reiniciar esta noticia? Se borrarán el texto, la fotografía y las revisiones de este dispositivo.")) { setState(freshState()); setView("studio"); setNotice("Nueva noticia preparada."); } };
  const generateDraft = () => { setState(current => ({ ...current, article: draftFromReporting(current), checks: { ...defaultState.checks } })); setNotice("Datos trasladados a los apartados vacíos. Reescribe esta base para dar fluidez a la noticia."); };
  const selectActivity = id => setState(current => selectReportingActivity(current, id));
  const chooseFromLead = id => {
    selectActivity(id);
    openFromLead(2);
  };
  const replacePhoto = photo => setState(current => replacePublicationPhoto(current, photo));

  return <MotionConfig reducedMotion="user"><main className={`editorial-app ${focused ? "is-focused" : ""}`} onKeyDown={event => { if (event.key === "Escape" && focused && !previewOpen && !deliveryOpen) { setFocusMode(false); setFocusField(activeField); } }}>
    <div className="app-chrome">
      {focused && <div className="focus-workbar"><div><NewspaperIcon size={20} /><h1>Diario Escolar</h1><span>En concentración</span></div><span className="save-status" role="status"><span className="status-dot" />{saveStatus}</span><button className="button" onClick={() => { setFocusMode(false); setFocusField(activeField); }}><X size={16} />Volver al taller</button></div>}
      <header className="studio-header">
        <InstitutionBrand />
        <div className="brand-row"><a className="studio-brand" href="#workspace"><NewspaperIcon size={22} strokeWidth={1.7} aria-hidden="true" /><span>Diario Escolar</span></a><div className="header-actions"><button className="button delivery-trigger" onClick={() => setDeliveryOpen(true)}><Mail size={16} />Entregar al profesor</button><button className="button button-dark" onClick={() => { setView("edition"); window.scrollTo({ top: 0 }); }}><Eye size={16} />Ver mi diario</button></div></div>
        <nav className="stage-nav" aria-label="Etapas de escritura">{steps.map((step, index) => <button key={step.id} aria-current={view === "studio" && state.currentStep === index ? "step" : undefined} onClick={() => go(index)}><span className="stage-number">0{index + 1}</span>{stageNames[index]}</button>)}</nav>
      </header>
      {showLead && <NewsroomLead onReport={() => openFromLead(2, true)} onReadModel={() => openFromLead(1)} onChooseActivity={chooseFromLead} />}
      <div className="workspace-topline"><div className="view-switch" aria-label="Vista de trabajo"><button aria-pressed={view === "studio"} onClick={() => setView("studio")}><PenLine size={15} />Taller</button><button aria-pressed={view === "edition"} onClick={() => setView("edition")}><NewspaperIcon size={15} />Edición del diario</button></div><div className="workspace-status"><span>{words} palabras <span className="dot-divider">·</span> Escritura guiada</span><span className="save-status" role="status"><span className="status-dot" />{saveStatus}</span></div></div>
      {view === "studio" && <MissionDesk progress={missionProgress} activeStep={state.currentStep} go={go} studentName={state.student.name} />}
      {notice && <div role="status" className="notice">{notice}<button aria-label="Cerrar aviso" onClick={() => setNotice("")}><X size={16} /></button></div>}
      <div id="workspace" className={view === "studio" ? "workspace" : "publication-workspace"}>
        {view === "studio" ? <>
          <section className="learning-panel"><div className="stage-heading"><span className="eyebrow">Etapa {state.currentStep + 1} de {steps.length} · {stageNames[state.currentStep]}</span><StageTitle ref={stageTitle} tabIndex={-1}>{["Prepara tu cobertura", "Aprende a leer una noticia", "Reúne los hechos", "Redacta tu noticia", "Revisa y reescribe", "Prepara tu edición"][state.currentStep]}</StageTitle></div>
            <AnimatePresence mode="wait" initial={false}><motion.div key={state.currentStep} initial={{ opacity: 0, y: reduceMotion ? 0 : 7 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0 : 0.18, ease: [0.2, 0.65, 0.3, 1] }}>
              {state.currentStep === 0 ? <Preparation state={state} update={update} /> : state.currentStep === 1 ? <ModelLesson state={state} update={update} /> : state.currentStep === 2 ? <Reporting state={state} update={update} selectActivity={selectActivity} showArchive={showArchive} /> : state.currentStep === 3 ? <WritingDesk state={state} update={update} generateDraft={generateDraft} activeField={activeField} onSelect={setActiveField} focused={focused} onFocusMode={() => { setFocusMode(v => !v); setFocusField(activeField); window.scrollTo({ top: 0 }); }} onRead={() => setPreviewOpen(true)} onReview={() => go(4)} /> : state.currentStep === 4 ? <Revision state={state} update={update} setState={setState} go={go} /> : <Closing state={state} update={update} summary={summary} copy={copy} download={download} go={go} onDelivery={() => setDeliveryOpen(true)} />}
            </motion.div></AnimatePresence>
            <nav className="step-footer" aria-label="Avanzar entre etapas"><button className="button button-quiet" disabled={state.currentStep === 0} onClick={() => go(state.currentStep - 1)}><ArrowLeft size={16} />Anterior</button><span>{state.currentStep + 1} de 6</span><button className="button button-dark" onClick={() => state.currentStep === 5 ? setView("edition") : go(state.currentStep + 1)}>{state.currentStep === 5 ? "Ver edición" : "Continuar"}<ArrowRight size={16} /></button></nav>
          </section>
          <aside className="live-preview"><div className="preview-heading"><span><span className="status-dot" />{showingModel ? "NOTICIA MODELO / FICTICIA" : writing ? `EN EDICIÓN / ${articleFields.find(([key]) => key === activeField)?.[1].toUpperCase()}` : "TU DIARIO, EN VIVO"}</span><button ref={previewTrigger} className="icon-button" onClick={() => setPreviewOpen(true)} title="Ampliar lectura" aria-label="Ampliar lectura"><Maximize2 size={17} /></button></div><Newspaper state={showingModel ? modelState : state} compact model={showingModel} activeField={writing ? activeField : undefined} onEdit={showingModel ? undefined : edit} /><div className="preview-footnote"><span>{showingModel ? "Un ejemplo para analizar, no una noticia real." : "Vista previa del borrador"}</span>{!showingModel && <button onClick={() => { setFocusMode(false); setView("edition"); }}>Diagramar <ArrowRight size={14} /></button>}</div></aside>
        </> : <><PublicationTools state={state} update={update} replacePhoto={replacePhoto} setNotice={setNotice} /><section className="publication-canvas"><div className="publication-toolbar"><span>VISTA DE EDICIÓN</span><div><button ref={previewTrigger} className="icon-button" onClick={() => setPreviewOpen(true)} title="Ampliar lectura" aria-label="Ampliar lectura"><Maximize2 size={18} /></button><button className="button button-dark" onClick={() => window.print()}><Printer size={16} />Imprimir / PDF</button></div></div><motion.div initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.24 }}><Newspaper state={state} onEdit={edit} /></motion.div></section></>}
      </div>
      <footer className="studio-footer"><div className="studio-credit"><strong>{institution.school} · {institution.commune}</strong><span>{institution.credit}</span><a href={`mailto:${institution.email}`}>{institution.email}</a></div><div className="footer-tools"><button className="button button-quiet" onClick={reset}><RefreshCcw size={14} />Nueva noticia</button></div></footer>
    </div>
    {previewOpen && <dialog ref={readerRef} className="reader-dialog" aria-label="Lectura ampliada del diario" onCancel={event => { event.stopPropagation(); setPreviewOpen(false); }} onClose={() => setPreviewOpen(false)}><div className="reader-toolbar"><span>{showingModel ? "Lectura del modelo ficticio" : "Modo lectura"}</span>{!showingModel && <button className="button" onClick={() => window.print()}><Printer size={16} />Imprimir / PDF</button>}<button className="icon-button" autoFocus aria-label="Cerrar lectura ampliada" title="Cerrar lectura ampliada" onClick={() => setPreviewOpen(false)}><X size={20} /></button></div><Newspaper state={showingModel ? modelState : state} model={showingModel} /></dialog>}
    {deliveryOpen && <DeliveryDialog state={state} onClose={() => setDeliveryOpen(false)} />}
    <div className="print-edition"><Newspaper state={state} /></div>
  </main></MotionConfig>;
}

function Field({ label, hint, value, onChange, id, multiline = false, rows = 3, type = "text", placeholder }) {
  return <label className="editor-field"><span>{label}</span>{hint && <small>{hint}</small>}{multiline ? <textarea id={id} rows={rows} value={value || ""} onChange={e => onChange(e.target.value)} placeholder={placeholder} lang="es" spellCheck /> : <input id={id} type={type} value={value || ""} onChange={e => onChange(e.target.value)} placeholder={placeholder} lang="es" spellCheck />}</label>;
}
function Preparation({ state, update }) {
  return <div className="step-content"><p className="intro">Agrega tu firma a la edición y sigue al modelo para reconocer las partes de una noticia.</p><div className="section-label">TU FIRMA EN EL DIARIO</div><Field label="Nombre del estudiante" value={state.student.name} onChange={v => update("student", "name", v)} placeholder="Tu nombre y apellido" /><div className="field-pair"><Field label="Curso" value={state.student.course} onChange={v => update("student", "course", v)} /><Field label="Fecha de edición" type="date" value={state.student.date} onChange={v => update("student", "date", v)} /></div><details className="editorial-details"><summary><BookOpen size={16} />Aprendizajes de escritura</summary><p>Organizar ideas, sostenerlas con fuentes y revisar cómo se conectan. Referencia para 6.º básico de Chile: OA 15 y 18 de Lenguaje y Comunicación.</p><a href="https://www.curriculumnacional.cl/curriculum/1o-6o-basico/lenguaje-comunicacion/6-basico/le06-oa-15" target="_blank" rel="noreferrer">OA 15: artículos informativos</a><a href="https://www.curriculumnacional.cl/curriculum/1o-6o-basico/lenguaje-comunicacion/6-basico/le06-oa-18" target="_blank" rel="noreferrer">OA 18: escritura y revisión</a></details></div>;
}

function ModelLesson({ state, update }) {
  return <div className="step-content">
    <p className="intro">Una noticia organiza hechos para que otra persona los comprenda. Este ejemplo es ficticio: no informa una actividad real de la escuela.</p>
    <div className="model-anatomy">{[
      ["Titular y bajada", "El titular presenta el hecho. La bajada añade información, sin repetirlo."],
      ["Entrada", "Reúne lo esencial: qué, quién, cuándo y dónde. El propósito se atribuye a la organización."],
      ["Desarrollo y fuente", "Amplía los hechos. «Durante» ubica la acción; «según» identifica de dónde viene un dato. La cita conserva la voz de su autora."],
      ["Cierre", "Termina con información confirmada. No inventes una valoración ni un plan futuro para cerrar tu texto."]
    ].map(([title, text], index) => <details className="editorial-details" key={title}><summary><span className="stage-number">0{index + 1} </span>{title}</summary><p>{text}</p></details>)}</div>
    <EditorialChallenge answers={state.quizAnswers} update={update} />
  </div>;
}

function Reporting({ state, update, selectActivity, showArchive }) {
  const activity = getSchoolActivity(state.plan.activityId);
  return <div className="step-content">
    <p className="intro">Tu cuaderno de reporteo. Registra lo que sabes y confirma lo que falta antes de convertirlo en noticia.</p>
    <ActivityArchive activity={activity} onSelect={selectActivity} initiallyOpen={showArchive} />
    <Field label="Tema o enfoque de tu noticia" value={state.plan.topic} onChange={v => update("plan", "topic", v)} placeholder="Escribe qué aspecto quieres contar" />
    <div className="section-label">LAS PREGUNTAS DEL REPORTERO</div>
    {[
      ["what", "¿Qué ocurrió?", "Describe el hecho, no tu opinión."],
      ["who", "¿Quiénes participaron?", "Identifica personas, grupos y sus roles."],
      ["when", "¿Cuándo ocurrió?", "Confirma la fecha de la actividad. Puede ser distinta de la fecha de publicación."],
      ["where", "¿Dónde ocurrió?", "Identifica el lugar."],
      ["why", "¿Por qué se realizó?", "Confirma el motivo con una fuente; no lo supongas."],
      ["how", "¿Cómo se desarrolló?", "Ordena los momentos o acciones principales."]
    ].map(([key, label, hint]) => <Field key={key} label={label} hint={hint} value={state.plan[key]} onChange={v => update("plan", key, v)} multiline rows={2} />)}
    <div className="section-label">VOCES Y EVIDENCIAS</div>
    <label className="editor-field"><span>Fuente consultada</span><small>Nombre, rol y cómo obtuviste la información. Evita datos personales innecesarios.</small><input list="news-sources" value={state.plan.source} onChange={e => update("plan", "source", e.target.value)} placeholder="Por ejemplo: docente responsable, entrevista" /><datalist id="news-sources">{sourceOptions.map(source => <option key={source} value={source} />)}</datalist></label>
    <Field label="Cita textual" hint="Solo palabras que la persona realmente dijo. No completes ni inventes declaraciones." value={state.plan.quote} onChange={v => update("plan", "quote", v)} multiline />
    <Field label="Dato verificable" hint="Anota el dato y el registro o la persona que permite comprobarlo." value={state.plan.fact} onChange={v => update("plan", "fact", v)} multiline />
    <Field label="Idea para la fotografía" hint="La imagen debe mostrar el hecho y contar con autorización." value={state.plan.image} onChange={v => update("plan", "image", v)} />
  </div>;
}

function Closing({ state, update, summary, copy, download, go, onDelivery }) {
  const reviewed = reviewPrompts.filter(([key]) => state.checks[key] && state.reviewEvidence[key]?.trim()).length;
  const hasCore = ["headline", "lead", "body"].every(key => state.article[key].trim());
  return <div className="step-content">
    <p className="intro">Antes de compartir, relee la edición y conversa con tu docente sobre sus fuentes, claridad y cuidado de las personas mencionadas.</p>
    <dl className="edition-recap" aria-label="Estado de tu edición">
      <div><dt><PenLine size={16} aria-hidden="true" /> Texto principal</dt><dd>{hasCore ? "Redactado" : "En proceso"}</dd></div>
      <div><dt><ClipboardCheck size={16} aria-hidden="true" /> Criterios revisados</dt><dd>{reviewed}/6</dd></div>
      <div><dt><Star size={16} aria-hidden="true" /> Tu confianza</dt><dd>{state.selfAssessment.confidence}/5</dd></div>
    </dl>
    {(!hasCore || reviewed < 6) && <p className="intro">Aún hay trabajo por revisar. Puedes diagramar e imprimir tu borrador mientras lo mejoras.</p>}
    <button className="button" onClick={() => go(4)}><PenLine size={16} />Revisar mi noticia</button>
    <label className="editor-field"><span>¿Qué tan seguro te sientes con tu noticia?</span><input type="range" min="1" max="5" value={state.selfAssessment.confidence} onChange={e => update("selfAssessment", "confidence", Number(e.target.value))} /><small>{state.selfAssessment.confidence} de 5</small></label>
    <Field label="Hoy aprendí que…" value={state.selfAssessment.learned} onChange={v => update("selfAssessment", "learned", v)} multiline />
    <Field label="Mi próximo paso será…" value={state.selfAssessment.nextImprove} onChange={v => update("selfAssessment", "nextImprove", v)} multiline />
    <details className="editorial-details"><summary>Resumen de mi proceso</summary><pre className="process-summary">{summary}</pre></details>
    <section className="delivery-invitation"><Mail size={23} aria-hidden="true" /><div><h2>De tu redacción al profesor</h2><p>Comparte la noticia para recibir retroalimentación.</p><button className="button button-dark" onClick={onDelivery}>Preparar entrega<ArrowRight size={16} /></button></div></section>
    <div className="button-row"><button className="button" onClick={copy}><Clipboard size={16} />Copiar resumen</button><button className="button" onClick={download}><Download size={16} />Descargar resumen</button></div>
  </div>;
}
function Revision({ state, update, setState, go }) {
  return <div className="step-content"><p className="intro">Lee con los ojos de otra persona. Anota qué revisaste en tu texto antes de marcar cada criterio.</p><button className="button" onClick={() => { if (!state.beforeRevision || window.confirm("¿Reemplazar la versión guardada para comparar?")) setState(s => ({ ...s, beforeRevision: { ...s.article } })); }}><Clipboard size={16} />{state.beforeRevision ? "Actualizar versión de comparación" : "Guardar versión para comparar"}</button>{reviewPrompts.map(([key, title, prompt]) => <section className="review-item" key={key}><h2>{title}</h2><p>{prompt}</p><Field label="Mi evidencia o cambio" value={state.reviewEvidence[key] || ""} multiline rows={2} onChange={v => { update("reviewEvidence", key, v); if (!v.trim()) update("checks", key, false); }} placeholder="Cita un fragmento o explica qué mejoraste" /><label className="check-row"><input type="checkbox" checked={Boolean(state.checks[key])} disabled={!state.reviewEvidence[key]?.trim()} onChange={e => update("checks", key, e.target.checked)} />Revisado en mi noticia</label></section>)}<button className="button button-dark" onClick={() => go(3)}><PenLine size={16} />Volver a reescribir</button>{state.beforeRevision && <details className="editorial-details"><summary>Comparar mis versiones</summary>{articleFields.filter(([key]) => key !== "caption").map(([key, label]) => <div className="comparison" key={key}><h3>{label}</h3><div><section><small>ANTES</small><p>{state.beforeRevision[key] || "Sin texto"}</p></section><section><small>AHORA</small><p>{state.article[key] || "Sin texto"}</p></section></div></div>)}</details>}</div>;
}

function PublicationTools({ state, update, replacePhoto, setNotice }) {
  const fileInput = useRef(null);
  const [loading, setLoading] = useState(false);
  const requestId = useRef(0);
  const activity = getSchoolActivity(state.plan.activityId);
  const hasPhoto = Boolean(getPublicationPhoto(state));
  const usesArchive = activity && state.publication.activityPhotoId === activity.id;
  useEffect(() => () => { requestId.current += 1; }, []);
  async function upload(event) {
    const file = event.target.files?.[0]; event.target.value = ""; if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 8 * 1024 * 1024) { setNotice("Elige una fotografía JPG, PNG o WebP de hasta 8 MB."); return; }
    const token = ++requestId.current; setLoading(true); let bitmap;
    try {
      bitmap = await createImageBitmap(file); const ratio = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
      const canvas = document.createElement("canvas"); canvas.width = Math.max(1, Math.round(bitmap.width * ratio)); canvas.height = Math.max(1, Math.round(bitmap.height * ratio));
      const context = canvas.getContext("2d"); context.fillStyle = "#fff"; context.fillRect(0, 0, canvas.width, canvas.height); context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      if (token === requestId.current) { replacePhoto({ upload: canvas.toDataURL("image/jpeg", 0.82) }); setNotice("Fotografía incorporada. Añade su descripción y crédito, y revisa el pie."); }
    } catch { if (token === requestId.current) setNotice("No se pudo abrir esa imagen. Prueba con otra fotografía."); }
    finally { bitmap?.close(); if (token === requestId.current) setLoading(false); }
  }
  return <aside className="publication-settings">
    <span className="eyebrow">MESA DE EDICIÓN</span>
    <h1>Tu noticia.<br /><em>Tu diario.</em></h1>
    <p className="settings-intro">La misma historia, una presentación a tu medida.</p>
    <fieldset><legend>Composición</legend><div className="layout-choices">{[["classic", "Clásica"], ["magazine", "Revista"]].map(([value, label]) => <button key={value} aria-pressed={state.publication.layout === value} onClick={() => update("publication", "layout", value)}><span className={`layout-thumbnail ${value}`} aria-hidden="true"><i /><i /><i /></span>{label}</button>)}</div></fieldset>
    <label className="editor-field"><span>Sección del diario</span><select value={state.publication.section} onChange={e => update("publication", "section", e.target.value)}>{["Comunidad", "Cultura", "Deportes", "Ciencia", "Medioambiente", "Convivencia"].map(section => <option key={section}>{section}</option>)}</select></label>
    <fieldset><legend>Tamaño de lectura</legend><div className="segmented-control">{[["normal", "Normal"], ["large", "Ampliado"]].map(([value, label]) => <button key={value} aria-pressed={state.publication.textSize === value} onClick={() => update("publication", "textSize", value)}>{label}</button>)}</div></fieldset>
    <div className="section-label">FOTOGRAFÍA DE LA NOTICIA</div>
    {activity && <div className="archive-photo-option">
      <img src={activity.photo} alt={activity.photoAlt} loading="lazy" />
      <strong>{activity.title}</strong>
      <button type="button" className="button" disabled={loading || usesArchive} onClick={() => {
        if (hasPhoto && !window.confirm("¿Reemplazar la fotografía actual por la del archivo escolar?")) return;
        replacePhoto({ activityId: activity.id });
        setNotice("Fotografía del archivo incorporada. Escribe o revisa el pie antes de compartir tu edición.");
      }}>
        <ImagePlus size={16} aria-hidden="true" />{usesArchive ? "Foto del archivo incorporada" : "Usar foto del archivo escolar"}
      </button>
    </div>}
    <input ref={fileInput} hidden type="file" accept="image/jpeg,image/png,image/webp" onChange={upload} />
    <button className="photo-upload" disabled={loading} onClick={() => fileInput.current?.click()}><ImagePlus size={24} /><span>{loading ? "Preparando fotografía…" : hasPhoto ? "Cambiar por una foto propia" : "Añadir una foto propia"}</span><small>JPG, PNG o WebP · hasta 8 MB</small></button>
    {hasPhoto && <button className="button button-quiet" onClick={() => { requestId.current += 1; setLoading(false); replacePhoto(); }}>Quitar fotografía</button>}
    <Field label="Descripción de la imagen" hint="Para quienes usan un lector de pantalla." value={state.publication.photoAlt} onChange={v => update("publication", "photoAlt", v)} />
    <Field label="Pie de fotografía" value={state.article.caption} onChange={v => update("article", "caption", v)} />
    <Field label="Crédito fotográfico" value={state.publication.photoCredit} onChange={v => update("publication", "photoCredit", v)} placeholder="Nombre de quien tomó la foto" />
    <p className="settings-note">Revisa con tu docente la autorización antes de compartir fotos de personas. Las fotos que subes quedan guardadas en este dispositivo.</p>
  </aside>;
}
