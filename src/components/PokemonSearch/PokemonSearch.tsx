import { useState } from "react";
import type { SubmitEvent } from "react";

interface PokemonSearchProps {
    onSearch: (query: string) => void;
    isLoading: boolean;
}

export function PokemonSearch({onSearch, isLoading}: PokemonSearchProps) {
    const [query, setQuery] = useState("");

    const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!query.trim()) return;
        onSearch(query);
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscador de pokemon"/>
            <button type="submit" disabled={isLoading}>
                {isLoading ? "Buscando..." : "Buscar pokemon"}
            </button>
        </form>

    );

}