import { mockCollection } from "../mocks/collection";
import type { CollectionEntry } from "../features/games/types";
const KEY = "gamelog.collection.v1";
export const collectionRepository = {
  get(): CollectionEntry[] { try { const value = localStorage.getItem(KEY); return value ? JSON.parse(value) as CollectionEntry[] : [...mockCollection]; } catch { return [...mockCollection]; } },
  save(entries: CollectionEntry[]) { localStorage.setItem(KEY, JSON.stringify(entries)); },
  reset() { localStorage.removeItem(KEY); return [...mockCollection]; },
};
