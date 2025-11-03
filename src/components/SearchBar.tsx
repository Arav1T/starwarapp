export default function SearchBar({
  value,
  onChange,
}: {
  value: string;
  onChange: (s: string) => void;
}) {
  return (
    <div className="relative w-full sm:w-72">

      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-green-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z"
        />
      </svg>

      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by name..."
        className="w-full pl-10 pr-4 py-2 rounded-xl border border-green-700/40
                   bg-gray-900 text-green-300 placeholder-green-500/60
                   focus:outline-none focus:ring-2 focus:ring-green-500
                   hover:border-green-500 transition-all duration-300
                   shadow-inner"
      />
    </div>
  );
}
