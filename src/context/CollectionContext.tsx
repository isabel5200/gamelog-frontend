/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState, type PropsWithChildren } from "react";
import { collectionRepository } from "../services/collectionRepository";
import type { CollectionDraft, CollectionEntry } from "../features/games/types";
type Value = { entries: CollectionEntry[]; addOrUpdate:(gameId:string,draft:CollectionDraft)=>void; update:(id:string,changes:Partial<CollectionEntry>)=>void; remove:(id:string)=>void; reset:()=>void };
const Context = createContext<Value | null>(null);
export function CollectionProvider({children}:PropsWithChildren) {
  const [entries,setEntries] = useState(() => collectionRepository.get());
  useEffect(() => collectionRepository.save(entries),[entries]);
  const value = useMemo<Value>(() => ({ entries,
    addOrUpdate(gameId,draft) { setEntries(current => { const found=current.find(e=>e.gameId===gameId); return found ? current.map(e=>e.id===found.id?{...e,...draft}:e) : [{...draft,id:`c-${Date.now()}`,userId:"u1",gameId,createdAt:new Date().toISOString()},...current]; }); },
    update(id,changes) { setEntries(current=>current.map(e=>e.id===id?{...e,...changes}:e)); },
    remove(id) { setEntries(current=>current.filter(e=>e.id!==id)); }, reset(){setEntries(collectionRepository.reset());}
  }),[entries]);
  return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function useCollection(){const value=useContext(Context);if(!value)throw new Error("CollectionProvider no encontrado");return value;}
