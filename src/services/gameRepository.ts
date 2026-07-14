import { mockGames } from "../mocks/games";
import type { Game } from "../features/games/types";
export const gameRepository = {
  getAll: (): Game[] => [...mockGames],
  getBySlug: (slug: string) => mockGames.find((game) => game.slug === slug),
  getById: (id: string) => mockGames.find((game) => game.id === id),
};
