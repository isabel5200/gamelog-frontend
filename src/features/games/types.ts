export const GAME_STATUSES = ["Pendiente", "Jugando", "Completado", "Abandonado"] as const;
export type GameStatus = (typeof GAME_STATUSES)[number];

export type Game = {
  id: string; title: string; slug: string; description: string; coverImage: string;
  releaseDate: string; developer: string; publisher: string; genres: string[];
  platforms: string[]; averageRating: number;
};

export type CollectionEntry = {
  id: string; userId: string; gameId: string; status: GameStatus; platform: string;
  rating: number | null; review: string; startedAt: string; completedAt: string; createdAt: string;
};
export type CollectionDraft = Omit<CollectionEntry, "id" | "userId" | "gameId" | "createdAt">;
