import { Link, useLocation } from "wouter";
import { Home, Search, Library, Headphones, Radio } from "lucide-react";

const navItems = [
  { href: "/",         icon: Home,       label: "Beranda" },
  { href: "/search",   icon: Search,     label: "Cari" },
  { href: "/library",  icon: Library,    label: "Koleksi" },
  { href: "/podcast",  icon: Headphones, label: "Podcast" },
];

export function Sidebar() {
  const [location] = useLocation();

  return (
    <aside className="hidden md:flex w-60 bg-zinc-950 flex-shrink-0 flex-col h-full border-r border-zinc-800/50">
      {/* Brand */}
      <Link href="/">
        <div className="px-6 py-6 flex items-center gap-2.5 cursor-pointer group">
          <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/30 group-hover:scale-105 transition-transform">
            <Radio className="w-5 h-5 text-black" />
          </div>
          <span className="text-white font-black text-2xl tracking-tight">Bunyi</span>
        </div>
      </Link>

      {/* Nav */}
      <nav className="px-3 space-y-1 flex-1">
        {navItems.map(({ href, icon: Icon, label }) => {
          const active = location === href;
          return (
            <Link key={href} href={href}>
              <div className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold cursor-pointer transition-all duration-200 ${
                active
                  ? "bg-zinc-800 text-white"
                  : "text-zinc-400 hover:text-white hover:bg-zinc-800/60"
              }`}>
                <Icon className={`w-5 h-5 flex-shrink-0 ${active ? "text-primary" : ""}`} />
                {label}
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-zinc-800/50">
        <p className="text-zinc-600 text-xs">Bunyi &copy; 2025</p>
        <p className="text-zinc-700 text-[10px] mt-0.5">Powered by YouTube</p>
      </div>
    </aside>
  );
}
