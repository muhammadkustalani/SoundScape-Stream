import { Library, Heart, Plus } from "lucide-react";

export default function LibraryPage() {
  return (
    <div className="flex-1 h-full bg-gradient-to-b from-zinc-900 to-black overflow-y-auto p-5 md:p-8">
      <h1 className="text-white text-2xl md:text-3xl font-bold mb-1">Koleksiku</h1>
      <p className="text-zinc-500 text-sm mb-8">Lagu dan playlist yang kamu simpan</p>

      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-20 h-20 bg-zinc-800 rounded-full flex items-center justify-center mb-6">
          <Library className="w-9 h-9 text-zinc-500" />
        </div>
        <h2 className="text-white text-xl font-bold mb-2">Koleksimu masih kosong</h2>
        <p className="text-zinc-500 text-sm max-w-xs leading-relaxed mb-8">
          Lagu yang kamu suka akan muncul di sini. Mulai jelajahi musik dan tambahkan ke koleksimu.
        </p>
        <div className="flex gap-3">
          <a href="/" className="flex items-center gap-2 bg-primary text-black font-bold text-sm px-5 py-2.5 rounded-full hover:bg-primary/90 transition-colors">
            <Plus className="w-4 h-4" />
            Jelajahi Musik
          </a>
          <button className="flex items-center gap-2 border border-zinc-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:border-zinc-500 transition-colors">
            <Heart className="w-4 h-4" />
            Lagu Favorit
          </button>
        </div>
      </div>
    </div>
  );
}
