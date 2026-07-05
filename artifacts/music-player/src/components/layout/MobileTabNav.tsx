import { Link, useLocation } from "wouter";
import { Home, Search, Library, Headphones } from "lucide-react";

const tabs = [
  { href: "/",        icon: Home,       label: "Beranda" },
  { href: "/search",  icon: Search,     label: "Cari" },
  { href: "/library", icon: Library,    label: "Koleksi" },
  { href: "/podcast", icon: Headphones, label: "Podcast" },
];

export function MobileTabNav() {
  const [location] = useLocation();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-zinc-950/95 backdrop-blur-md border-t border-zinc-800/60 flex items-center justify-around safe-area-pb">
      {tabs.map(({ href, icon: Icon, label }) => {
        const active = location === href;
        return (
          <Link key={href} href={href}>
            <div className={`flex flex-col items-center gap-0.5 px-4 py-2.5 cursor-pointer transition-all duration-200 ${
              active ? "text-primary" : "text-zinc-500"
            }`}>
              <Icon className={`w-[22px] h-[22px] transition-all ${active ? "stroke-[2.5px]" : "stroke-[1.8px]"}`} />
              <span className={`text-[10px] font-semibold transition-all ${active ? "opacity-100" : "opacity-70"}`}>{label}</span>
            </div>
          </Link>
        );
      })}
    </nav>
  );
}
