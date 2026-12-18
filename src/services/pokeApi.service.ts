import { POKEAPI_BASE_URL } from "../constants/pokemon.constants";
import { adaptPokemon } from "../adapters/pokemon.adapter";
import type { PokeApiPokemonDto } from "../models/pokeapi.dto";
import type { Pokemon } from "../models/pokemon.model";

/**
 * Todo async tiene un fetch y un promise, dado que internet no es instantáneo, se promete que cuando acabe la función se retorne un pokemon
 * Así se reserva el espacio y se espera esta respuesta
 */
export async function fetchPokemon (query: string | number): Promise<Pokemon> {

    /**Limpiamos con operador terniarios, si es string, se eliminan espacios y mayúsculas
     * Si es number, se entrega tal cual
     */
    const clearQuery = typeof query === "string" ? query.trim().toLowerCase() : query;

    /**
     * La respuesta, usando un await para esperar resultado y un fetch que buscará ese resultado, indicando que sólo pausará esta función sin pausar toda la aplicación en espera de la respuesta
     * El await SOLO se usan en funciones declaradas como async
     */
    const response = await fetch(`${POKEAPI_BASE_URL}/pokemon/${clearQuery}`);

    if (!response.ok) {
        throw new Error(`No existe el pokemon con nombre o id ${clearQuery}`);
    }

    /**
     * Con respuesta positiva u ok, se transforma en json y se recibe el DTO con lo solicitado
     */
    const data: PokeApiPokemonDto = await response.json();

    /**
     * Finalmente se retorna el adaptador que transforma el DTO en un modelo usable
     */
    return adaptPokemon(data);

}