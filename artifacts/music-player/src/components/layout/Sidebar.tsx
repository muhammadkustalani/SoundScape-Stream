import { Link, useLocation } from "wouter";
import { Home, Search, Music } from "lucide-react";

export function Sidebar() {
  const [location] = useLocation();

  return (
    <aside className="w-64 bg-black flex-shrink-0 flex flex-col h-full">
      <div className="p-6">
        <Link href="/" className="flex items-center gap-2 text-white font-bold text-xl mb-8">
          <Music className="w-8 h-8 text-primary" />
          <span>Spotify Clone</span>
        </Link>
        <nav className="space-y-4">
          <Link href="/">
            <div className={`flex items-center gap-4 text-sm font-semibold cursor-pointer transition-colors ${location === '/' ? 'text-white' : 'text-zinc-400 hover:text-white'}`}>
              <Home className="w-6 h-6" />
              Home
            </div>
          </Link>
          <Link href="/search">
            <div className={`flex items-center gap-4 text-sm font-semibold cursor-pointer transition-colors ${location === '/search' ? 'text-white' : 'text-zinc-400 hover:text-white'}`}>
              <Search className="w-6 h-6" />
              Search
            </div>
          </Link>
        </nav>
      </div>
    </aside>
  );
}