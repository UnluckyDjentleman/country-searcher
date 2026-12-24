'use client'
import { useEffect, useState } from "react"
import { CountriesAPI } from "../api/api"
import { AxiosError } from "axios"
import Country from "@/app/types/country"
import SearchInputs from "@/app/types/search-inputs"

export default function useCountries(q: SearchInputs){
    const [countries, setCountries]=useState<Country[]>([])
    const [isLoading, setIsLoading]=useState<boolean>(false)
    const [error, setError]=useState<AxiosError>()

    useEffect(()=>{
        setIsLoading(true)
        CountriesAPI.GetCountries(q)
        .then(data=>setCountries(data))
        .catch(err=>setError(err))
        .finally(()=>setIsLoading(false))
    },[q])

    return {countries, isLoading, error}
}