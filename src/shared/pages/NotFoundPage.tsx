import { Link } from "react-router-dom";
export function NotFoundPage(){return <div className="not-found"><span>404</span><h1>Te saliste del mapa</h1><p>Esta zona todavía no ha sido desbloqueada.</p><Link className="button button--primary" to="/">Volver al inicio</Link></div>}
