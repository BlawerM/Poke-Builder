import type { PokeApiPokemonDto } from "../models/pokeapi.dto";
import type { Pokemon } from "../models/pokemon.model";

//Para recordar: Entre los paréntesis es la entrada, los 2 puntos externos la salida del adapter
export function adaptPokemon (dto: PokeApiPokemonDto): Pokemon {
    return {
        id: dto.id,
        name: dto.name,
        /**
         * Para los sprites, se hace un operador ternario para verificar que no retorne null
         */
        sprite: dto.sprites.champions?.front_default ?? dto.sprites.front_default ?? '',
        types: dto.types.map((item) => item.type.name),
        abilities: dto.abilities.map((items) => items.ability.name),
        /**
         * Los stats usan el map con normalidad, pero crear un JS al tener los datos tanto dentro como fuera de los valores
         * Su entrada en DTO es: base_stat, stat{name}, por lo que al adaptarse, se pasan a los valores que pide el model
         * base_stat => value: base_stat, stat{name} => name: stat.name
         */
        stats: dto.stats.map((item) => ({name: item.stat.name, value: item.base_stat})),
        moves: dto.moves.map((item)=> item.move.name),
        weaknesses: []
    }
}