import React, { useEffect, useState } from "react";
import { api } from "../utils/fetcher";
import { formatDate } from "../utils/formatDate";
import CharacterModalSkeleton from "./ui/CharacterModalSkeleton";

export default function CharacterModal({
  url,
  onClose,
}: {
  url: string;
  onClose: () => void;
}) {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any>(null);
  const [home, setHome] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
    console.group(url,"url")
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    api
      .get(url)
      .then(async (res) => {
        if (cancelled) return;
        setData(res.data);

        try {
          const hw = await api.get(res.data.homeworld);
          if (!cancelled) setHome(hw.data);
        } catch {
          if (!cancelled) setError("Homeworld load failed");
        }
      })
      .catch((err) => !cancelled && setError(err.message))
      .finally(() => !cancelled && setLoading(false));

    return () => {
      cancelled = true;
    };
  }, [url]);

  
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  
  const Wrapper = ({ children }: { children: React.ReactNode }) => (
    <div className="fixed inset-0 bg-black/70 flex items-baseline justify-center backdrop-blur-sm z-50">
      <div className="bg-linear-to-br from-gray-800 to-gray-900 text-white p-6 rounded-xl shadow-xl animate-zoom-in origin-center">
        {children}
      </div>
    </div>
  );

  if (loading) return <Wrapper><CharacterModalSkeleton/></Wrapper>;
  if (error) return <Wrapper>{error}</Wrapper>;

  return (
    <div
      className="fixed inset-0  bg-black/70 flex items-start justify-center z-15 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-linear-to-br  from-gray-900 via-black to-gray-800 text-white rounded-2xl 
                   p-6 sm:p-8 w-[90%] sm:w-[85%] md:w-[70%] lg:w-160 shadow-2xl border border-green-800/40 
                   transform transition-all duration-500 animate-zoom-in origin-center overflow-y-auto max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
     
        <div className="flex justify-between items-start mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-green-400 tracking-wide wrap-break-words">
            {data.name}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-green-400 transition transform hover:scale-110 text-2xl"
          >
            ✕
          </button>
        </div>

      
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2 text-gray-200 text-sm sm:text-base">
            <p>
              <strong>Height:</strong>{" "}
              {Number(data.height)
                ? (Number(data.height) / 100).toFixed(2) + " m"
                : data.height}
            </p>
            <p>
              <strong>Mass:</strong> {data.mass} kg
            </p>
            <p>
              <strong>Birth Year:</strong> {data.birth_year}
            </p>
            <p>
              <strong>Films:</strong> {data.films?.length}
            </p>
            <p>
              <strong>Date Added:</strong> {formatDate()}
            </p>
          </div>

         
          <div className="bg-white/5 p-4 sm:p-5 rounded-lg border border-green-700/30 text-sm sm:text-base">
            <h3 className="font-semibold text-green-400 mb-2">Homeworld</h3>
            {home ? (
              <div className="text-sm space-y-1 text-gray-300">
                <p>
                  <strong>Name:</strong> {home.name}
                </p>
                <p>
                  <strong>Terrain:</strong> {home.terrain}
                </p>
                <p>
                  <strong>Climate:</strong> {home.climate}
                </p>
                <p>
                  <strong>Population:</strong> {home.population}
                </p>
              </div>
            ) : (
              <p className="text-sm text-gray-400">No homeworld info</p>
            )}
          </div>
        </div>
      </div>

    
     
    </div>
  );
}
