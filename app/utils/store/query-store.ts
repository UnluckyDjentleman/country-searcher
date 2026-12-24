import SearchInputs from "@/app/types/search-inputs";
import { createStore } from "zustand";

export type QueryState=SearchInputs

export const defaultQueryState: SearchInputs = {
    order: "asc",
    limit: 12,
    offset: 0
}

export type QueryActions={
    setQuery: (query: Partial<SearchInputs>)=>void,
    resetQuery: ()=>void
}

export type QueryStore=QueryState&QueryActions

export const createQueryStore=(initState: QueryState=defaultQueryState)=>{
    return createStore<QueryStore>()((set)=>({
        ...initState,
        setQuery: (query: Partial<SearchInputs>)=>set((state)=>({...state, ...query})),
        resetQuery: ()=>set(()=>({...defaultQueryState}))
    }))
}

