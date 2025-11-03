import { useMemo } from "react";
import { type Character } from "../hooks/useCharacters";

export default function FilterBar({
  data,
  homeworldFilter,
  setHomeworldFilter,
}: {
  data: Character[];
  homeworldFilter: string;
  setHomeworldFilter: (s: string) => void;
}) {

  const homes = useMemo(() => {
    const set = new Set<string>();
    data.forEach((d) => set.add(d.homeworld));
    return Array.from(set).slice(0, 10);
  }, [data]);

  return (
    <div className="flex items-center justify-between flex-wrap gap-4 mb-6 px-4">

      <div className="text-xl font-semibold text-green-400 tracking-wider">
        🌍 Filter by Homeworld
      </div>


      <select
        className="bg-gray-900 text-green-300 border border-green-700/40 rounded-xl 
                   px-4 py-2 w-full sm:w-56 focus:outline-none 
                   focus:ring-2 focus:ring-green-500 transition-all duration-300 
                   hover:border-green-500"
        value={homeworldFilter}
        onChange={(e) => setHomeworldFilter(e.target.value)}
      >
        <option value="">All Homeworlds</option>
        {homes.map((h) => (
          <option key={h} value={h}>
            {h}
          </option>
        ))}
      </select>
    </div>
  );
}
