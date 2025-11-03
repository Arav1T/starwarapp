

export default function CharacterModalSkeleton() {
  return (
    <div className="fixed inset-0  bg-black/70 flex items-start justify-center backdrop-blur-sm z-15">
      <div className="bg-linear-to-br from-gray-900 to-gray-800 text-white p-6 sm:p-8 rounded-2xl shadow-2xl border border-green-800/40 w-[90%] sm:w-[85%] md:w-[70%] lg:w-160 animate-pulse">
        

        <div className="flex justify-between items-start mb-6">
          <div className="h-6 sm:h-8 w-1/3 bg-gray-700 rounded"></div>
          <div className="h-6 w-6 bg-gray-700 rounded-full"></div>
        </div>


        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-4 w-2/3 bg-gray-700 rounded"></div>
            ))}
          </div>


          <div className="bg-white/5 p-4 sm:p-5 rounded-lg border border-green-700/30 space-y-3">
            <div className="h-5 w-1/2 bg-gray-700 rounded mb-3"></div>
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-4 w-3/4 bg-gray-700 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
