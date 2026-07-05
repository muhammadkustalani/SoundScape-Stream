import { useState, useEffect, useRef } from "react";
import { TrackRow } from "@/components/music/TrackRow";
import { Search as SearchIcon, X } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useSearchMusic, getSearchMusicQueryKey } from "@workspace/api-client-react";

export default function Search() {
  const [inputValue, setInputValue] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setDebouncedQuery(inputValue.trim());
    }, 400);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [inputValue]);

  const enabled = debouncedQuery.length > 0;
  const { data: results, isLoading, isError } = useSearchMusic(
    { q: debouncedQuery, limit: 25 },
    {
      query: {
        queryKey: getSearchMusicQueryKey({ q: debouncedQuery, limit: 25 }),
        enabled,
        staleTime: 2 * 60 * 1000,
        retry: 1,
      },
    }
  );

  return (
    <div className="flex-1 h-full bg-black overflow-y-auto">
      {/* Sticky search bar */}
      <div className="sticky top-0 bg-black/95 backdrop-blur z-10 p-4 md:p-6 pb-3">
        <div className="relative w-full md:max-w-md">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-zinc-400 pointer-events-none" />
          <input
            ref={inputRef}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Cari lagu, artis, atau album..."
            className="w-full pl-9 md:pl-10 pr-10 h-11 md:h-12 bg-[#242424] text-white rounded-full text-sm md:text-base outline-none border-2 border-transparent focus:border-white transition-colors placeholder:text-zinc-400"
          />
          {inputValue && (
            <button
              onClick={() => {
                setInputValue("");
                setDebouncedQuery("");
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {enabled && isLoading && (
          <p className="text-zinc-500 text-xs mt-2 ml-1">Mencari di YouTube…</p>
        )}
        {enabled && !isLoading && results && results.length > 0 && (
          <p className="text-zinc-500 text-xs mt-2 ml-1">
            {results.length} hasil untuk &ldquo;{debouncedQuery}&rdquo;
          </p>
        )}
      </div>

      {/* Results area */}
      <div className="px-2 md:px-6 pb-4 max-w-7xl mx-auto">
        {!enabled ? (
          <div className="text-center py-16 md:py-24">
            <SearchIcon className="w-12 h-12 text-zinc-700 mx-auto mb-4" />
            <p className="text-zinc-400 font-semibold text-lg">
              Cari lagu apa saja
            </p>
            <p className="text-zinc-600 text-sm mt-1">
              Ketik nama lagu atau artis favorit kamu
            </p>
          </div>
        ) : isLoading ? (
          <div className="space-y-1 mt-2">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="flex items-center px-3 py-2">
                <Skeleton className="w-10 h-10 bg-zinc-800 mr-3 rounded flex-shrink-0" />
                <div className="flex-1">
                  <Skeleton className="w-2/3 h-4 bg-zinc-800 mb-1.5" />
                  <Skeleton className="w-1/3 h-3 bg-zinc-800" />
                </div>
                <Skeleton className="w-10 h-3 bg-zinc-800 hidden md:block ml-4" />
              </div>
            ))}
          </div>
        ) : isError ? (
          <div className="text-center py-16">
            <p className="text-zinc-400 text-lg font-semibold">
              Pencarian gagal. Coba lagi.
            </p>
            <p className="text-zinc-600 text-sm mt-2">
              Pastikan koneksi internet stabil
            </p>
          </div>
        ) : results && results.length > 0 ? (
          <div>
            {results.map((track, i) => (
              <TrackRow
                key={track.videoId}
                track={track}
                queue={results}
                index={i}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-zinc-400 text-lg font-semibold">
              Tidak ada hasil untuk &ldquo;{debouncedQuery}&rdquo;
            </p>
            <p className="text-zinc-600 text-sm mt-2">
              Coba kata kunci yang berbeda
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
