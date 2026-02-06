import { useGames } from "../hooks/useGames";

export function GamesPage() {
    const { data, isLoading, isError } = useGames();

    if (isLoading) return <p>Cargando juegos...</p>;
    if (isError) return <p>Error cargando juegos.</p>;

    if (!data || data.length === 0) {
        return <p>No hay juegos todavía.</p>;
    }

    return (
        <div>
            <h2>Games</h2>

            <ul>
                {data.map((g) => (
                    <li key={g.id}>
                        <strong>{g.title}</strong> ({g.status})
                    </li>
                ))}
            </ul>
        </div>
    );
}
