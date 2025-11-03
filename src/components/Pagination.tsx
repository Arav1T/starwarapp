export default function Pagination({
  next,
  previous,
  onNavigate,
}: {
  next: string | null;
  previous: string | null;
  onNavigate: (u: any) => void;
}) {
  return (
    <div className="flex justify-center gap-6 mt-10 animate-fade-up">
  
      <button
        onClick={() => onNavigate(previous || "/people/")}
        disabled={!previous}
        className={`
          px-6 py-2 rounded-lg font-semibold text-white 
          transition-all duration-300 transform
          ${previous
            ? "bg-linear-to-r from-green-600 to-green-800 hover:from-green-700 hover:to-green-900 hover:scale-[1.05] shadow-md hover:shadow-lg"
            : "bg-gray-600 cursor-not-allowed opacity-60"}
        `}
      >
        ← Previous
      </button>


      <button
        onClick={() => onNavigate(next || "/people/?page=2")}
        disabled={!next}
        className={`
          px-6 py-2 rounded-lg font-semibold text-white 
          transition-all duration-300 transform
          ${next
            ? "bg-linear-to-r from-green-600 to-green-800 hover:from-green-700 hover:to-green-900 hover:scale-[1.05] shadow-md hover:shadow-lg"
            : "bg-gray-600 cursor-not-allowed opacity-60"}
        `}
      >
        Next →
      </button>
    </div>
  );
}
