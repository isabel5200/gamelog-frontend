import { Link } from "react-router-dom";
import { useCollection } from "../../../context/CollectionContext";
import { gameRepository } from "../../../services/gameRepository";
import { mockUser } from "../../../mocks/user";
import { GameGrid, Rating, StatCard, StatusBadge } from "../../../shared/components/Ui";
import { GAME_STATUSES } from "../../games/types";

export function DashboardPage() {
  const { entries } = useCollection();
  const games = gameRepository.getAll();
  const rated = entries.filter((entry) => entry.rating);
  const average = rated.reduce((total, entry) => total + (entry.rating ?? 0), 0) / (rated.length || 1);
  const count = (status: string) => entries.filter((entry) => entry.status === status).length;
  const playing = entries.filter((entry) => entry.status === "Jugando");
  const recent = [...entries].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 4);
  const featured = games.find((game) => game.id === "g6") ?? games[0];
  const recommendations = games.filter((game) => !entries.some((entry) => entry.gameId === game.id)).slice(0, 4);

  return <>
    <section className="home-hero" style={{ "--hero-image": `url(${featured.coverImage})` } as React.CSSProperties}>
      <div className="home-hero__content">
        <p className="eyebrow">Tu próxima gran aventura</p>
        <span className="home-hero__welcome">Hola, {mockUser.name.split(" ")[0]}. Tenemos una recomendación para ti.</span>
        <h1>{featured.title}</h1>
        <p>{featured.description}</p>
        <div className="home-hero__meta"><Rating value={featured.averageRating}/><span>{featured.genres.join(" · ")}</span><span>{new Date(featured.releaseDate).getFullYear()}</span></div>
        <div className="home-hero__actions"><Link className="button button--primary" to={`/catalogo/${featured.slug}`}>Ver juego <span>→</span></Link><Link className="button button--soft" to="/catalogo">Explorar catálogo</Link></div>
      </div>
      <div className="home-hero__cover"><img src={featured.coverImage} alt={`Portada de ${featured.title}`}/><span>Recomendado para ti</span></div>
    </section>

    <section className="stats-grid home-stats" aria-label="Resumen de tu colección">
      <StatCard icon="▣" label="En tu colección" value={entries.length} detail="juegos registrados"/>
      <StatCard icon="✓" label="Completados" value={count("Completado")} detail={`${Math.round(count("Completado") / entries.length * 100)}% de tu colección`}/>
      <StatCard icon="▶" label="Jugando ahora" value={count("Jugando")} detail="aventuras activas"/>
      <StatCard icon="★" label="Tu calificación media" value={average.toFixed(1)} detail={`${rated.length} juegos calificados`}/>
    </section>

    {playing.length > 0 && <section className="home-section">
      <div className="section-heading section-heading--home"><div><p className="eyebrow">Retoma la partida</p><h2>Continúa jugando</h2></div><Link to="/coleccion">Ver mi colección →</Link></div>
      <div className="continue-grid">{playing.map((entry) => { const game = games.find((item) => item.id === entry.gameId)!; return <Link className="continue-card" to={`/catalogo/${game.slug}`} key={entry.id}><img src={game.coverImage} alt=""/><div><StatusBadge status={entry.status}/><h3>{game.title}</h3><p>{entry.platform}</p><span>Continuar registro →</span></div></Link> })}</div>
    </section>}

    <div className="dashboard-grid home-dashboard">
      <section className="panel"><div className="section-heading"><div><p className="eyebrow">Actividad reciente</p><h2>Últimos agregados</h2></div><Link to="/coleccion">Ver todo →</Link></div><div className="recent-list">{recent.map((entry) => { const game = games.find((item) => item.id === entry.gameId)!; return <Link to={`/catalogo/${game.slug}`} key={entry.id} className="recent-item"><img src={game.coverImage} alt=""/><div><strong>{game.title}</strong><small>{entry.platform}</small></div><StatusBadge status={entry.status}/><Rating value={entry.rating}/></Link> })}</div></section>
      <section className="panel"><div className="section-heading"><div><p className="eyebrow">De un vistazo</p><h2>Tu progreso</h2></div></div><div className="distribution">{GAME_STATUSES.map((status) => { const total = count(status); return <div key={status}><div><StatusBadge status={status}/><strong>{total}</strong></div><div className="progress"><i className={`bar--${status.toLowerCase()}`} style={{ width: `${entries.length ? total / entries.length * 100 : 0}%` }}/></div><small>{Math.round(total / (entries.length || 1) * 100)}% del total</small></div> })}</div></section>
    </div>

    <section className="home-section home-discover"><div className="section-heading section-heading--home"><div><p className="eyebrow">Amplía tu biblioteca</p><h2>Quizá también te gusten</h2></div><Link to="/catalogo">Ver catálogo completo →</Link></div><GameGrid games={recommendations}/></section>
  </>;
}
