export interface PokeApiPokemonDto {
    id: number;
    name: string;
    abilities: {
        ability: {
            name: string;
            url: string;
        }
    }[];
    moves: {
        move: {
            name: string;
            url: string;
        }
    }[];

    sprites: {
    front_default: string | null;
    front_shiny: string | null;
    champions?: {
        front_default: string | null;
        front_shiny: string | null;
        };
    };
    stats: {
        base_stat: number,
        stat: {
            name: string;
            url: string;
        }
    }[];
    types: {
        type: {
            name: string;
            url: string;
        }
    }[]
}