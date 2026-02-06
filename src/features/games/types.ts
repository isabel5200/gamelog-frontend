export type GameStatus = "playing" | "completed" | "backlog";

export type Game = {
    id: string;
    title: string;
    status: GameStatus;
    platform?: string | null;
    rating?: number | null;
    createdAt?: string;
    updatedAt?: string;
};
