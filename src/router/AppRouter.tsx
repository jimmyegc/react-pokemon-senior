import { Routes, Route } from "react-router-dom";
import { PokedexLayout } from "../layouts/PokedexLayout";
import { PokemonPage } from "../pages/PokemonPage";
import { PokemonDetail } from "../pages/PokemonDetail";

export const AppRouter = () => (
  <Routes>
    <Route element={<PokedexLayout />}>
      <Route path="/" element={<PokemonPage />} />
      <Route path="/pokemon/:name" element={<PokemonDetail />} />
    </Route>
  </Routes>
);
