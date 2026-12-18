import { useState, useEffect } from "react";
import type { Pokemon } from "../models/pokemon.model";
import { LOCAL_STORAGE_KEY, MAX_TEAM_SIZE } from "../constants/pokemon.constants";

export function usePokemonTeam() {
    /**
     * UseState tiene 2 valores, el estado y el cambiador de estados, el primero lee lo que está almacenado, el segundo lo modifica
     */
    const [team, setTeam] = useState<Pokemon[]>(() => {
        const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
        /**
         * Verifica si existe un archivo guardado, en caso contrario (recibió "null"), crea un arreglo vacío
         */
        return saved ? JSON.parse(saved) : [];
    })

    useEffect(() => {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(team));
    }, [team])

    const add = (pokemon : Pokemon) => {
        if (team.length >= MAX_TEAM_SIZE) return;
        const alreadyInTeam = team.some((item) => item.id === pokemon.id);
        if (alreadyInTeam) return;
        /**
         * Prev permite tener la versión más reciente del arreglo que será pintado por la página, a diferencia de push, puede usarse y actualizarse sin modificar el array final
         */
        setTeam((prev) => [...prev, pokemon])
    }

    const remove = (id: number) => {
        /**
         * Nuevamente se usa el prev, pero esta vez filtra sus valores, eliminando los que coinciden con el id entregado
         */
        setTeam((prev) => prev.filter((item) => item.id !== id));
    }

    const clearTeam = () => setTeam([]);

    /**
     * Booleano simple, si el tamaño del equipo es igual o mayor a 6, retorna true
     */
    const isTeamFull = team.length >= MAX_TEAM_SIZE;

    return {
        team, add, remove, clearTeam, isTeamFull
    };
}

