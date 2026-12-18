/**
 * ¿Por qué existe? Es la "verdad interna" de tu aplicación. Ningún componente (PokemonCard, TeamSlots) debería saber cómo estructura PokéAPI sus datos; solo * deben conocer tu interfaz Pokemon.
 */

export interface PokemonStat {
    name: string;
    value: number;
}

export interface Pokemon {
    id: number;
    name: string;
    sprite: string; //URL específica
    types: string[];
    abilities: string[];
    stats: PokemonStat[];
    moves: string[];
    weaknesses: string[];
}