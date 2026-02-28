import { Link } from "react-router-dom";
import { Pokemon } from "../../types/pokemon";

export const PokemonCard = ({ name, thumbnail }: Pokemon) => (
  <Link
    to={`/pokemon/${name}`}
    className="
      group
      relative
      bg-white
      rounded-2xl
      shadow-md
      p-5
      text-center
      overflow-hidden
      transition-all
      duration-300
      hover:shadow-xl
      hover:-translate-y-2
    "
  >
    {/* Background decorativo */}
    <div
      className="
      absolute
      inset-0
      bg-gradient-to-br
      from-red-100
      to-transparent
      opacity-0
      group-hover:opacity-100
      transition
    "
    />

    {/* Imagen */}
    <div className="relative z-10 flex justify-center">
      <img
        src={thumbnail}
        alt={name}
        className="
          w-32
          h-32
          object-contain
          transition-transform
          duration-300
          group-hover:scale-110
        "
      />
    </div>

    {/* Nombre */}
    <h2
      className="
      relative
      z-10
      mt-4
      font-bold
      text-lg
      capitalize
      tracking-wide
      text-gray-700
    "
    >
      {name}
    </h2>

    {/* Badge Pokéball */}
    <div
      className="
      absolute
      top-3
      right-3
      w-6
      h-6
      rounded-full
      border-2
      border-gray-300
      bg-white
      flex
      items-center
      justify-center
    "
    >
      <div className="w-2 h-2 bg-gray-400 rounded-full" />
    </div>
  </Link>
);
