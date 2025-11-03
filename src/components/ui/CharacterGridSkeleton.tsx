
function CharacterCardSkeleton() {
  return (
    <div
      className="relative rounded-xl p-4 overflow-hidden
                 bg-linear-to-br from-gray-800 to-gray-700
                 text-white shadow-lg animate-pulse"
    >

      <div className="w-full h-44 bg-gray-700 rounded-lg mb-3"></div>

      <div className="h-6 bg-gray-600 rounded w-3/4 mb-2"></div>
      <div className="h-4 bg-gray-600 rounded w-1/2"></div>
    </div>
  );
}

export default function CharacterGridSkeleton() {
  return (
    <div
      className="
        grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4
        gap-6 mt-6 px-4 sm:px-6 lg:px-8
        w-full max-w-[1400px] mx-auto
      "
    >
      {Array.from({ length: 12 }).map((_, i) => (
        <CharacterCardSkeleton key={i} />
      ))}
    </div>
  );
}
