
import { useAuth } from "../hooks/useAuth";
import { Link } from 'react-router-dom';
export default function Navbar() {
    const { logout } = useAuth();
  return (
    <header className="sticky top-0 z-15 bg-black/60 backdrop-blur-md shadow-lg p-4 flex items-center justify-between border-b border-gray-800">
            <h2 className="md:text-2xl font-extrabold tracking-wide text-green-400 animate-fade-down">
              🌌 Star Wars
            </h2>
            <Link className="md:text-2xl font-extrabold tracking-wide text-green-400 animate-fade-down" to={"/infinite"}>InfiniteScroll</Link>
            <div className="flex items-center gap-4">
              <button
                onClick={logout}
                className="md:px-4 md:py-2 p-1 bg-linear-to-r from-green-500 to-green-700 text-white rounded-lg
                           font-semibold shadow-md hover:from-green-600 hover:to-green-800
                           transition-all duration-300 transform hover:scale-105"
              >
                Logout
              </button>
            </div>
          </header>
  )
}
