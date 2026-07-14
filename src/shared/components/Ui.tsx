import { useEffect, useRef, type PropsWithChildren } from "react";
import { Link } from "react-router-dom";
import type { Game, GameStatus } from "../../features/games/types";

export function Rating({value}:{value:number|null}) { return <span className="rating" aria-label={value?`${value} de 10`:"Sin calificación"}>★ {value?.toFixed(1) ?? "—"}</span>; }
export function StatusBadge({status}:{status:GameStatus}) { return <span className={`status status--${status.toLowerCase()}`}>{status}</span>; }
export function StatCard({icon,label,value,detail}:{icon:string;label:string;value:string|number;detail?:string}) { return <article className="stat-card"><span className="stat-card__icon">{icon}</span><div><p>{label}</p><strong>{value}</strong>{detail&&<small>{detail}</small>}</div></article>; }
export function EmptyState({title="No hay resultados",message="Prueba ajustando los filtros.",action}:{title?:string;message?:string;action?:React.ReactNode}) { return <div className="empty-state"><span>⌁</span><h3>{title}</h3><p>{message}</p>{action}</div>; }
export function LoadingState() { return <div className="loading-state" aria-live="polite"><i/><i/><i/><span>Cargando biblioteca…</span></div>; }
export function ErrorState({message="No pudimos cargar esta sección."}:{message?:string}) { return <div className="notice notice--error">⚠ {message}</div>; }
export function GameCard({game}:{game:Game}) { return <article className="game-card"><Link to={`/catalogo/${game.slug}`} className="game-card__cover"><img src={game.coverImage} alt={`Portada de ${game.title}`} loading="lazy"/><Rating value={game.averageRating}/></Link><div className="game-card__body"><p className="eyebrow">{game.genres.slice(0,2).join(" · ")}</p><h3><Link to={`/catalogo/${game.slug}`}>{game.title}</Link></h3><p className="game-card__meta">{new Date(game.releaseDate).getFullYear()} · {game.platforms.slice(0,2).join(", ")}{game.platforms.length>2?" +":""}</p><Link className="button button--ghost button--full" to={`/catalogo/${game.slug}`}>Ver detalles <span>→</span></Link></div></article>; }
export function GameGrid({games}:{games:Game[]}) { return <div className="game-grid">{games.map(game=><GameCard key={game.id} game={game}/>)}</div>; }

export function ConfirmDialog({open,title,message,onConfirm,onCancel}:{open:boolean;title:string;message:string;onConfirm:()=>void;onCancel:()=>void}) {
  const cancelRef=useRef<HTMLButtonElement>(null); useEffect(()=>{if(open)cancelRef.current?.focus()},[open]); if(!open)return null;
  return <div className="dialog-backdrop" role="presentation" onMouseDown={onCancel}><div className="dialog" role="alertdialog" aria-modal="true" aria-labelledby="dialog-title" onMouseDown={e=>e.stopPropagation()}><span className="dialog__icon">!</span><h3 id="dialog-title">{title}</h3><p>{message}</p><div className="dialog__actions"><button ref={cancelRef} className="button button--ghost" onClick={onCancel}>Cancelar</button><button className="button button--danger" onClick={onConfirm}>Eliminar</button></div></div></div>;
}
export function PageHeader({eyebrow,title,description,children}:{eyebrow:string;title:string;description:string}&PropsWithChildren){return <header className="page-header"><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p>{description}</p></div>{children}</header>}
