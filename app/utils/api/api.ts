import SearchInputs from "@/app/types/search-inputs";
import axios from "axios";

export class CountriesAPI{
    public static async GetCountries(query: SearchInputs){
        const resp=await axios.get(process.env.NEXT_PUBLIC_API+`?sort=${query.order}&limit=${query.limit}&offset=${query.offset}`)
        return resp.data
    }
    public static async GetCountryById(id:string){
        const resp=await axios.get(process.env.NEXT_PUBLIC_API+`/alpha/${id}`)
        return resp.data
    }
    public static async GetRandomCountry(){
        const resp=await axios.get(process.env.NEXT_PUBLIC_API+`/random`)
        return resp.data
    }
}