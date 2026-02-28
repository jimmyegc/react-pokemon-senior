import { Outlet } from "react-router-dom";

export const PokedexLayout = () => {
  return (
    <div
      className="
      min-h-screen
      bg-gradient-to-b
      from-red-400
      via-red-300
      to-yellow-100
      py-10
    "
    >
      <div
        className="
        max-w-6xl
        mx-auto
        bg-white/90
        backdrop-blur
        rounded-3xl
        shadow-2xl
        p-8
      "
      >
        {/* Header Pokédex */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-extrabold">🔴 Pokédex</h1>

          <div className="flex gap-2">
            <div className="w-4 h-4 bg-red-500 rounded-full animate-pulse" />
            <div className="w-4 h-4 bg-yellow-400 rounded-full" />
            <div className="w-4 h-4 bg-green-500 rounded-full" />
          </div>
        </div>

        {/* Contenido dinámico */}
        <Outlet />
      </div>
    </div>
  );
};
