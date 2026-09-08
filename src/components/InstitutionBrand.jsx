import { institution } from "../data/institution.js";

export default function InstitutionBrand({ compact = false }) {
  return <div className={`institution-brand ${compact ? "institution-brand--compact" : ""}`}>
    <img className="school-emblem" src={institution.schoolLogo} alt="Escudo de la Escuela Rural Pullinque" width="1024" height="1024" />
    <div className="institution-identity"><strong>{institution.school}</strong><span>{institution.commune} · SLEP Valdivia</span>{!compact && <small>Lenguaje y Comunicación · Prensa escolar</small>}</div>
    <img className="service-emblem" src={institution.serviceLogo} alt={institution.service} width="4361" height="1447" />
  </div>;
}
