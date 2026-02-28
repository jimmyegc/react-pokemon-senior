import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchPokemonByName } from "../api/pokemon.service";

export const PokemonDetail = () => {
  const { name } = useParams();
  const navigate = useNavigate();

  const { data, isLoading } = useQuery({
    queryKey: ["pokemon", name],
    queryFn: () => fetchPokemonByName(name!),
  });

  if (isLoading) return <p>Cargando Pokédex...</p>;

  const image = `https://img.pokemondb.net/artwork/${name}.jpg`;

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-200 to-white flex justify-center items-center p-6">
      <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 text-center">
        {/* Botón regresar */}
        <button
          onClick={() => navigate(-1)}
          className="mb-4 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
        >
          ← Regresar
        </button>

        {/* Imagen */}
        <img src={image} alt={name} className="w-60 mx-auto" />

        {/* Nombre */}
        <h1 className="text-3xl font-bold capitalize mt-4">{data.name}</h1>

        {/* Tipos */}
        <div className="flex justify-center gap-2 mt-3">
          {data.types.map((t: any) => (
            <span
              key={t.type.name}
              className="px-3 py-1 bg-gray-200 rounded-full capitalize"
            >
              {t.type.name}
            </span>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-6 text-left">
          <h2 className="font-bold mb-2">Stats</h2>

          {data.stats.map((stat: any) => (
            <div key={stat.stat.name} className="mb-2">
              <p className="capitalize text-sm">
                {stat.stat.name}: {stat.base_stat}
              </p>

              <div className="w-full bg-gray-200 rounded h-2">
                <div
                  className="bg-green-500 h-2 rounded"
                  style={{ width: `${stat.base_stat}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Altura / Peso */}
        <div className="flex justify-between mt-6 text-sm">
          <p>Altura: {data.height}</p>
          <p>Peso: {data.weight}</p>
        </div>
      </div>
    </div>
  );
};
