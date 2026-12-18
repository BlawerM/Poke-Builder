/**
* ¿Por qué existe? Para no tener magic strings ni números sueltos regados por todo el proyecto. Si mañana decides cambiar el límite del equipo o la URL de la * API, lo editas en un solo lugar.

* Qué deberías exportar (en mayúsculas por convención SNAKE_CASE):

*    La URL base de la PokéAPI: '[https://pokeapi.co/api/v2](https://pokeapi.co/api/v2)'

*    El tamaño máximo del equipo: 6

*    La clave que usarás en localStorage (ej. 'poke-builder-team')

*    El total aproximado de Pokémon para el futuro botón Random (por ejemplo, 1025).
 */

/**
 * URL base de la PokeAPI
 */
export const POKEAPI_BASE_URL = "https://pokeapi.co/api/v2"

/**
 * Tamaño máximo del equipo
 */
export const MAX_TEAM_SIZE = 6

/**
 * Tamaño de pokemons totales para randomizar
 */
export const TOTAL_POKEMON_RANDOM = 1025

/**
 * Clave para almacenamiento local
 */
export const LOCAL_STORAGE_KEY = "Pokebuilder"