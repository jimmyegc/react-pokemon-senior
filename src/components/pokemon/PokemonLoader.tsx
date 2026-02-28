export const PokemonLoader = () => {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-6">
      {/* Pokeball */}
      <div className="relative w-20 h-20 animate-spin">
        {/* Parte superior */}
        <div className="absolute top-0 w-full h-1/2 bg-red-500 rounded-t-full" />

        {/* Parte inferior */}
        <div className="absolute bottom-0 w-full h-1/2 bg-white rounded-b-full border-t-4 border-black" />

        {/* Línea central */}
        <div className="absolute top-1/2 left-0 w-full h-[4px] bg-black -translate-y-1/2" />

        {/* Botón */}
        <div
          className="
          absolute
          top-1/2
          left-1/2
          w-6
          h-6
          bg-white
          border-4
          border-black
          rounded-full
          -translate-x-1/2
          -translate-y-1/2
          animate-pulse
        "
        />
      </div>

      {/* Texto */}
      <p className="text-gray-600 font-semibold tracking-wide animate-pulse">
        Scanning Pokémon...
      </p>
    </div>
  );
};
