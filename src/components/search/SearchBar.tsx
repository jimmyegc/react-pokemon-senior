interface Props {
  value: string;
  onChange: (value: string) => void;
}

export const SearchBar = ({ value, onChange }: Props) => (
  <div
    className="
    flex
    items-center
    gap-3
    bg-white
    border-2
    border-gray-200
    rounded-xl
    px-4
    py-3
    shadow-sm
    focus-within:border-red-400
    focus-within:ring-2
    focus-within:ring-red-200
    transition
  "
  >
    {/* Icono */}
    <span className="text-gray-400 text-lg">🔍</span>

    {/* Input */}
    <input
      type="text"
      placeholder="Search Pokémon..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="
        w-full
        outline-none
        bg-transparent
        text-gray-700
        placeholder-gray-400
      "
    />

    {/* Indicador activo */}
    {value && (
      <button
        onClick={() => onChange("")}
        className="
          text-gray-400
          hover:text-red-500
          transition
          font-bold
        "
      >
        ✕
      </button>
    )}
  </div>
);
