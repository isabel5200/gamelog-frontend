import { apiClient } from "../../../api/apiClient";
import type { Game } from "../types";

export async function getGames() {
    const res = await apiClient.get<Game[]>("/games");

    return res.data;
}
