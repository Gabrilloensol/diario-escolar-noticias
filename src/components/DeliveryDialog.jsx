import { useEffect, useMemo, useRef, useState } from "react";
import { Check, Clipboard, Download, ExternalLink, Mail, X } from "lucide-react";
import { institution } from "../data/institution.js";
import { buildEmailFile, prepareDelivery } from "../utils/delivery.js";

export default function DeliveryDialog({ state, onClose }) {
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const [includeReview, setIncludeReview] = useState(false);
  const [message, setMessage] = useState("");
  const draft = useMemo(() => prepareDelivery(state, includeReview), [state, includeReview]);
  const named = Boolean(state.student.name.trim());
  const core = ["headline", "lead", "body"].every(key => state.article[key].trim());
  const sourced = Boolean(state.plan.source.trim());
  useEffect(() => {
    const trigger = document.activeElement;
    const dialog = dialogRef.current;
    dialog.showModal();
    closeRef.current?.focus();
    return () => { dialog.close(); if (trigger?.isConnected) trigger.focus(); };
  }, []);
  async function copy() {
    try { await navigator.clipboard.writeText(draft.body); setMessage("Texto completo copiado. Pégalo en el cuerpo de tu correo antes de enviarlo."); }
    catch { setMessage("No se pudo copiar. Selecciona el texto de la vista previa o descarga el borrador de correo."); }
  }
  function download() {
    const url = URL.createObjectURL(new Blob([buildEmailFile(draft)], { type: "message/rfc822" }));
    const link = document.createElement("a"); link.href = url; link.download = "noticia-para-profesor-gabriel-vergara.eml"; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setMessage("Borrador .eml descargado, no enviado. Ábrelo con una aplicación de correo compatible; revisa el destinatario y el contenido.");
  }
  return <dialog ref={dialogRef} className="delivery-dialog" aria-labelledby="delivery-title" onCancel={onClose}>
    <header className="delivery-heading"><span className="delivery-symbol" aria-hidden="true"><Mail size={25} strokeWidth={1.5} /></span><div><span className="eyebrow">MESA DE ENTREGA</span><h2 id="delivery-title">Tu noticia tiene destinatario.</h2></div><button ref={closeRef} className="icon-button" aria-label="Cerrar entrega" title="Cerrar entrega" onClick={onClose}><X size={20} /></button></header>
    <div className="delivery-content">
      <div className="envelope-address"><span>PARA</span><strong>Profesor {institution.teacher}</strong><span className="recipient-email">{draft.to}</span><small>{institution.school} · {institution.commune}</small></div>
      <ul className="delivery-checklist">{[[named, "Firma del estudiante"], [core, "Titular, entrada y desarrollo"], [sourced, "Fuente identificada"]].map(([done, label]) => <li key={label} data-ready={done}>{done ? <Check size={15} /> : <span className="pending-dot" />}<span>{label}</span><small>{done ? "Registrado" : "Pendiente"}</small></li>)}</ul>
      {(!named || !core || !sourced) && <p className="delivery-note">Puedes compartir un borrador para recibir ayuda. Estos indicadores revisan datos presentes, no la calidad de tu noticia.</p>}
      <label className="check-row"><input type="checkbox" checked={includeReview} onChange={event => { setIncludeReview(event.target.checked); setMessage(""); }} />Incluir mi pauta de revisión y sus evidencias</label>
      <label className="editor-field"><span>Asunto</span><input readOnly value={draft.subject} /></label>
      <label className="editor-field"><span>Texto completo del correo</span><textarea readOnly rows={9} value={draft.body} /></label>
      {draft.long && <p className="delivery-warning">Tu texto es largo. Copia el contenido completo y pégalo en tu correo. El enlace abrirá solo el destinatario y el asunto, sin recortar tu noticia.</p>}
      {!draft.hasText && <p className="delivery-warning">Escribe una noticia antes de preparar su entrega.</p>}
      <div className="delivery-actions"><button className="button" disabled={!draft.hasText} onClick={copy}><Clipboard size={16} />Copiar texto</button>{draft.hasText ? <a className="button button-dark" href={draft.mailto} onClick={() => setMessage("Se solicitó abrir tu aplicación de correo. El envío todavía no está confirmado.")}><ExternalLink size={16} />{draft.long ? "Abrir correo sin texto" : "Abrir mi correo"}</a> : <button className="button button-dark" disabled><Mail size={16} />Abrir mi correo</button>}<button className="button" disabled={!draft.hasText} onClick={download}><Download size={16} />Descargar correo (.eml)</button></div>
      {message && <p className="delivery-feedback" role="status">{message}</p>}
      <p className="delivery-note">Tú confirmas el envío desde tu correo. Esta app no envía mensajes por sí sola ni comprueba su recepción. La fotografía no se adjunta: puedes guardar el diario como PDF y adjuntarlo manualmente.</p>
    </div>
  </dialog>;
}
