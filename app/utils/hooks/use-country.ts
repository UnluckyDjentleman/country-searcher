'use client'
import { useEffect, useState } from "react"
import { CountriesAPI } from "../api/api"
import { AxiosError } from "axios"
import Country from "@/app/types/country"

export default function useCountry(id: string){
    const [country, setCountry]=useState<Country[]>([])
    const [isLoading, setIsLoading]=useState<boolean>(false)
    const [error, setError]=useState<AxiosError>()

    useEffect(()=>{
        setIsLoading(true)
        CountriesAPI.GetCountryById(id)
        .then(data=>setCountry(data))
        .catch(err=>setError(err))
        .finally(()=>setIsLoading(false))
    },[id])

    return {country, isLoading, error}
}