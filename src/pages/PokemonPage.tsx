import { useState } from "react";
import { SearchBar } from "../components/search/SearchBar";
import { PokemonList } from "../components/pokemon/PokemonList";
import { PokemonLoader } from "../components/pokemon/PokemonLoader";
import { useDebounce } from "../hooks/useDebounce";
import { usePokemons } from "../hooks/usePokemons";

export const PokemonPage = () => {
  const [search, setSearch] = useState("");
  const debounced = useDebounce(search);

  const { data = [], isLoading, isError } = usePokemons(debounced);

  if (isError) return <p>Error loading data</p>;

  return (
    <>
      <div
        className="
      bg-gray-100
      rounded-xl
      p-4
      shadow-inner
      mb-6
    "
      >
        <SearchBar value={search} onChange={setSearch} />
      </div>

      {/* Listado */}
      <div
        className="
      bg-gradient-to-b
      from-white
      to-gray-50
      rounded-2xl
      p-6
      min-h-[300px]
    "
      >
        {isLoading ? <PokemonLoader /> : <PokemonList pokemons={data} />}
      </div>
    </>
  );
};
