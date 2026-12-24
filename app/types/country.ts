import Currency from "./currency";

interface Country{
    area: number,
    cioc: string,
    name: string,
    flag: string,
    latng: number[],
    capital: string,
    languages: string[],
    subregion: string,
    timezones: string[],
    currencies: Currency[],
    nativeName: string,
    population: number,
    populationDensity: number,
    independent: boolean,
    topLevelDomain: string[],
    callingCodes: string[]
}

export default Country