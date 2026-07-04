import { Link, useLocation } from "wouter";
import { Home, Search } from "lucide-react";

export function MobileTabNav() {
  const [location] = useLocation();

  return (
    <nav className="md:hidden fixed bottom-[72px] left-0 right-0 z-40 bg-zinc-900 border-t border-zinc-800 flex items-center justify-around px-2 py-2 safe-area-pb">
      <Link href="/">
        <div
          className={`flex flex-col items-center gap-1 px-6 py-1 cursor-pointer transition-colors ${
            location === "/" ? "text-white" : "text-zinc-500"
          }`}
          data-testid="tab-home"
        >
          <Home className={`w-6 h-6 ${location === "/" ? "fill-white stroke-white" : ""}`} />
          <span className="text-[10px] font-semibold">Home</span>
        </div>
      </Link>
      <Link href="/search">
        <div
          className={`flex flex-col items-center gap-1 px-6 py-1 cursor-pointer transition-colors ${
            location === "/search" ? "text-white" : "text-zinc-500"
          }`}
          data-testid="tab-search"
        >
          <Search className={`w-6 h-6 ${location === "/search" ? "stroke-white" : ""}`} />
          <span className="text-[10px] font-semibold">Search</span>
        </div>
      </Link>
    </nav>
  );
}
