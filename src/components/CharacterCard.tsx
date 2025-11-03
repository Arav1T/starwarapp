import { useEffect, useState } from "react";
import { type Character } from "../hooks/useCharacters";

export default function CharacterCard({
  character,
  onClick,
  index,
}: {
  character: Character;
  onClick: () => void;
  index: number;
}) {
  const [gradient, setGradient] = useState("from-gray-800 to-gray-700");

  useEffect(() => {

    const gradients = [
      "from-rose-500/80 to-pink-700/80",
      "from-amber-400/80 to-orange-700/80",
      "from-lime-400/80 to-green-700/80",
      "from-cyan-400/80 to-blue-700/80",
      "from-violet-400/80 to-purple-700/80",
      "from-sky-400/80 to-indigo-700/80",
    ];
    setGradient(gradients[index % gradients.length]);
  }, [index]);

  return (
    <div
      onClick={onClick}
      className={`
        group relative z-10 rounded-xl p-4 cursor-pointer overflow-hidden
        shadow-lg transform transition-all duration-500
        hover:scale-[1.04] hover:shadow-2xl
        bg-linear-to-br ${gradient} text-white animate-fade-up
      `}
    >
      <div className="relative">
        <img
          src={`https://picsum.photos/300?random=${encodeURIComponent(character.url)}`}
          alt={character.name}
          className="w-full h-44 object-cover rounded-lg mb-3 transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 rounded-lg transition-all duration-500"></div>
      </div>

      <h3 className="text-xl font-bold tracking-wide">{character.name}</h3>
      <p className="text-sm text-gray-100 mt-1">Birth Year: {character.birth_year}</p>
    </div>
  );
}
