'use client'

import { StoreApi, useStore } from "zustand"

import { type QueryState, type QueryStore, createQueryStore } from "../query-store"
import { createContext, ReactNode, useState, useContext } from "react"

export const QueryStateContext=createContext<StoreApi<QueryStore>|undefined>(undefined)

export interface QueryStoreProviderProps{
    initState?: QueryState,
    children?: ReactNode
}

export const QueryStateProvider=({initState, children}: QueryStoreProviderProps)=>{
    const [store]=useState(()=>createQueryStore(initState))
    return <QueryStateContext.Provider value={store}>{children}</QueryStateContext.Provider>
}

export const useQueryStateStore=<T,>(selector: (state: QueryStore)=>T):T=>{
    const queryStateContext=useContext(QueryStateContext)
    if(!queryStateContext){
        throw new Error("useQueryStore must be used within QueryStateProvider")
    }

    return useStore(queryStateContext, selector)
}