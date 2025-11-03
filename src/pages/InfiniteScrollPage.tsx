import React, { useEffect, useState, useRef, useCallback } from "react";
import { api } from "../utils/fetcher";
import CharacterCard from "../components/CharacterCard";
import CharacterModal from "../components/CharacterModal";

interface Character {
  name: string;
  url: string;
  homeworld: string;
  films: string[];
  height: string;
  mass: string;
  birth_year: string;
}

const InfiniteScrollPage: React.FC = () => {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [nextPageUrl, setNextPageUrl] = useState<string | null>(
    "https://swapi.dev/api/people/"
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedCharacter, setSelectedCharacter] = useState<string | null>(
    null
  );

  const observerRef = useRef<HTMLDivElement | null>(null);

  const fetchCharacters = useCallback(async () => {
    if (!nextPageUrl) return;
    try {
      setLoading(true);
      setError("");
      const res = await api.get(nextPageUrl);
      setCharacters((prev) => [...prev, ...res.data.results]);
      setNextPageUrl(res.data.next);
    } catch (err) {
      console.error(err);
      setError("Failed to load characters");
    } finally {
      setLoading(false);
    }
  }, [nextPageUrl]);

  useEffect(() => {
    fetchCharacters();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const first = entries[0];
        if (first.isIntersecting && !loading && nextPageUrl) {
          fetchCharacters();
        }
      },
      { threshold: 1 }
    );

    if (observerRef.current) observer.observe(observerRef.current);

    return () => {
      if (observerRef.current) observer.unobserve(observerRef.current);
    };
  }, [fetchCharacters, loading, nextPageUrl]);

  return (
    <div
      className="min-h-screen text-white 
                 bg-linear-to-b from-black via-gray-900 to-green-950
                 p-6 relative overflow-hidden"
    >
      
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(34,197,94,0.2),transparent_50%)] pointer-events-none"></div>

      <header className="text-center mb-8 animate-fade-up">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-green-400 drop-shadow-lg">
          Star Wars Characters
        </h1>
        <p className="text-gray-400 mt-2">Infinite Scroll Edition</p>
      </header>

      {error && <p className="text-red-500 text-center">{error}</p>}

      <main
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 
                   gap-6 animate-fade-up"
      >
        {characters.map((char, idx) => (
          <div
            key={idx}
            className="animate-fade-up"
            style={{ animationDelay: `${idx * 50}ms` }}
          >
            <CharacterCard
              character={char}
              onClick={() => setSelectedCharacter(char.url)}
              index={idx}
            />
          </div>
        ))}
      </main>

      {loading && (
        <p className="text-center py-6 text-green-400 animate-pulse text-lg">
          Loading more characters...
        </p>
      )}

      <div ref={observerRef} className="h-10" />

      {selectedCharacter && (
        <CharacterModal
          url={selectedCharacter}
          onClose={() => setSelectedCharacter(null)}
        />
      )}
    </div>
  );
};

export default InfiniteScrollPage;
