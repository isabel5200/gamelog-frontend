import { Link } from "react-router-dom";
import { communityReviews, communityStats, forumThreads } from "../../../mocks/community";
import { gameRepository } from "../../../services/gameRepository";
import { Rating } from "../../../shared/components/Ui";

const format = (value: number) => new Intl.NumberFormat("es-MX").format(value);

export function PublicHomePage() {
  const games = gameRepository.getAll();
  const popular = ["g3", "g6", "g1", "g10", "g7"].map((id) => games.find((game) => game.id === id)!);

  return <div className="public-page">
    <header className="public-nav">
      <Link className="brand" to="/"><span className="brand__mark">G</span><span>Game<span>Log</span></span></Link>
      <nav aria-label="Navegación pública"><a href="#descubre">Descubre</a><Link to="/comunidad">Comunidad</Link><a href="#como-funciona">Cómo funciona</a></nav>
      <div><Link className="public-login" to="/login">Iniciar sesión</Link><Link className="button button--primary" to="/login">Crear cuenta</Link></div>
    </header>

    <main>
      <section className="public-hero">
        <div className="public-hero__glow"/>
        <div className="public-hero__copy"><p className="eyebrow"><span/> La comunidad que juega contigo</p><h1>Todos tus juegos.<br/><em>Todas tus historias.</em></h1><p>Registra lo que juegas, descubre tu próxima aventura y comparte cada experiencia con una comunidad que habla tu mismo idioma.</p><div className="public-hero__actions"><Link className="button button--primary" to="/login">Empieza tu GameLog <span>→</span></Link><Link className="button button--soft" to="/inicio">Ver demo personal</Link></div><small>Gratis para siempre · Sin tarjeta · Tu colección es tuya</small></div>
        <div className="cover-stage" aria-label="Selección de videojuegos populares">{popular.slice(0,3).map((game,index)=><div className={`cover-stage__card cover-stage__card--${index+1}`} key={game.id}><img src={game.coverImage} alt={`Portada de ${game.title}`}/>{index===1&&<div><Rating value={game.averageRating}/><strong>{game.title}</strong></div>}</div>)}<span className="stage-note stage-note--top">+12 mil jugadores</span><span className="stage-note stage-note--bottom">Reseñas reales</span></div>
      </section>

      <section className="public-stats" aria-label="Estadísticas de GameLog"><div><strong>{format(communityStats.players)}<em>+</em></strong><span>jugadores registrados</span></div><div><strong>{format(communityStats.gamesLogged)}<em>+</em></strong><span>juegos registrados</span></div><div><strong>{format(communityStats.reviews)}<em>+</em></strong><span>reseñas compartidas</span></div><div><strong><i/> {communityStats.activeNow}</strong><span>jugando ahora</span></div></section>

      <section className="public-section" id="descubre"><div className="public-section__heading"><div><p className="eyebrow">Tendencias de la semana</p><h2>Lo que todos están jugando</h2></div><Link to="/inicio">Explorar catálogo <span>→</span></Link></div><div className="popular-row">{popular.map((game,index)=><Link className="popular-card" to="/inicio" key={game.id}><span className="popular-card__rank">0{index+1}</span><img src={game.coverImage} alt={`Portada de ${game.title}`}/><div><h3>{game.title}</h3><p>{game.genres[0]}</p><Rating value={game.averageRating}/></div></Link>)}</div></section>

      <section className="public-community" id="comunidad"><div className="community-copy"><p className="eyebrow">Más que una biblioteca</p><h2>La partida continúa<br/>en la comunidad.</h2><p>Intercambia estrategias, encuentra jugadores con tus mismos gustos y convierte cada juego en una conversación.</p><div className="community-features"><div><span>♬</span><div><strong>Foros por juego</strong><small>Consejos, guías y conversaciones organizadas.</small></div></div><div><span>✦</span><div><strong>Mensajes privados</strong><small>Conecta de forma directa con otros jugadores.</small></div><b>Requiere cuenta</b></div><div><span>◎</span><div><strong>Perfiles y afinidad</strong><small>Descubre quién comparte tus géneros favoritos.</small></div></div></div><Link className="button button--primary" to="/comunidad">Explorar la comunidad</Link></div><div className="forum-preview"><div className="forum-preview__top"><div><i/><span>{communityStats.activeNow} en línea</span></div><Link to="/comunidad">Ver todos</Link></div><h3>Conversaciones activas</h3>{forumThreads.slice(0,3).map((thread)=><article key={thread.id}><Link to={`/usuarios/${thread.username}`} className="thread-avatar">{thread.avatar}</Link><div><span>{thread.category}</span><Link to="/comunidad"><strong>{thread.title}</strong></Link><small>por {thread.author} · {thread.time}</small></div><b>◌ {thread.replies}</b></article>)}<div className="message-teaser"><span>✉</span><div><strong>¿Quieres responder o enviar un mensaje?</strong><small>Inicia sesión para participar en la comunidad.</small></div><Link to="/login">Entrar</Link></div></div></section>

      <section className="public-section public-reviews"><div className="public-section__heading"><div><p className="eyebrow">Opiniones de la comunidad</p><h2>Cada juego deja una historia</h2></div></div><div>{communityReviews.map((review)=>{const game=games.find((item)=>item.id===review.gameId)!;return <article key={review.gameId}><div><img src={game.coverImage} alt=""/><div><strong>{game.title}</strong><Rating value={review.rating}/></div></div><p>“{review.text}”</p><footer><span className="thread-avatar">{review.author.slice(0,2).toUpperCase()}</span><strong>{review.author}</strong><small>Jugador verificado</small></footer></article>})}</div></section>

      <section className="how-section" id="como-funciona"><p className="eyebrow">Tu aventura, organizada</p><h2>Empieza en tres pasos</h2><div><article><span>01</span><h3>Crea tu perfil</h3><p>Únete gratis y cuéntanos qué te gusta jugar.</p></article><article><span>02</span><h3>Construye tu colección</h3><p>Registra juegos, progreso, notas y reseñas.</p></article><article><span>03</span><h3>Encuentra tu comunidad</h3><p>Comparte, descubre y conecta con otros jugadores.</p></article></div></section>

      <section className="public-cta"><div><p className="eyebrow">Tu próxima partida empieza aquí</p><h2>Haz que cada juego cuente.</h2><p>Únete a miles de jugadores que ya están construyendo la historia de todo lo que juegan.</p><Link className="button button--primary" to="/login">Crear mi GameLog gratis <span>→</span></Link></div></section>
    </main>
    <footer className="public-footer"><Link className="brand" to="/"><span className="brand__mark">G</span><span>Game<span>Log</span></span></Link><p>Tu vida gamer, en un solo lugar.</p><nav><a href="#descubre">Descubre</a><Link to="/comunidad">Comunidad</Link><Link to="/login">Iniciar sesión</Link></nav><small>© 2026 GameLog. Prototipo demostrativo.</small></footer>
  </div>;
}
