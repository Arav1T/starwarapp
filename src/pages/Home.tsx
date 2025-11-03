import { useState, useMemo } from "react";
import { useCharacters } from "../hooks/useCharacters";
// import CharacterCard from "../components/CharacterCard";
import CharacterModal from "../components/CharacterModal";
import Pagination from "../components/Pagination";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";
import Navbar from "./Navbar";
import CharacterGridSkeleton from "../components/ui/CharacterGridSkeleton";
import HoverEffect from "../components/ui/card-hover-effect";



export default function Home() {
  const { data, next, previous, loading, setPageUrl } = useCharacters();
  const [selected, setSelected] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [homeworldFilter, setHomeworldFilter] = useState("");
  

  const filtered = useMemo(() => {
    return data
      .filter((c) => c.name.toLowerCase().includes(search.toLowerCase()))
      .filter((c) => (homeworldFilter ? c.homeworld.includes(homeworldFilter) : true));
  }, [data, search, homeworldFilter]);

  return (
    <div className="min-h-screen bg-linear-to-b from-gray-900 via-black to-gray-800 text-white">

      <Navbar/>

      <main className="p-6 max-w-7xl mx-auto animate-fade-up">
        <div className="mb-6 flex flex-col sm:flex-row gap-4 justify-between items-center">
          <SearchBar value={search} onChange={setSearch} />
          <FilterBar
            data={data}
            homeworldFilter={homeworldFilter}
            setHomeworldFilter={setHomeworldFilter}
          />
        </div>

        {loading && (
          <CharacterGridSkeleton/>
        )}
  
        <div className=" gap-6 mt-6 ">
            <HoverEffect  data={filtered} onSelect={(url) => setSelected(url)} />

          {/* {filtered.map((c, idx) => (
            <CharacterCard
              key={c.url}
              character={c}
              onClick={() => setSelected(c.url)}
              index={idx}
            />
          ))} */}
        </div>

        <div className="mt-10 flex justify-center">
          <Pagination next={next} previous={previous} onNavigate={(url: any) => setPageUrl(url)} />
        </div>

        {selected && <CharacterModal url={selected} onClose={() => setSelected(null)} />}
      </main>

      
    </div>
  );
}
