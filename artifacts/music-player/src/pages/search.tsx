import { useState, useEffect, useRef } from "react";
import { useSearch } from "wouter";
import { TrackRow } from "@/components/music/TrackRow";
import { Search as SearchIcon, X } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useSearchMusic, getSearchMusicQueryKey } from "@workspace/api-client-react";

export default function Search() {
  const searchString = useSearch();
  const urlQuery = new URLSearchParams(searchString).get("q") ?? "";

  const [inputValue, setInputValue] = useState(urlQuery);
  const [debouncedQuery, setDebouncedQuery] = useState(urlQuery);
  const inputRef = useRef<HTMLInputElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Sync input when navigating from genre cards (URL param changes)
  useEffect(() => {
    setInputValue(urlQuery);
    setDebouncedQuery(urlQuery);
  }, [urlQuery]);

  // Auto-focus on mount
  useEffect(() => {
    if (!urlQuery) inputRef.current?.focus();
  }, [urlQuery]);

  // Debounce manual typing
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setDebouncedQuery(inputValue.trim());
    }, 400);
    return () => { if (debounceRef.current) clearTimeout(debounceRef.current); };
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

  const clearSearch = () => {
    setInputValue("");
    setDebouncedQuery("");
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  return (
    <div className="flex-1 h-full bg-black overflow-y-auto">
      {/* Sticky header */}
      <div className="sticky top-0 bg-black/95 backdrop-blur-md z-10 px-4 md:px-6 pt-4 md:pt-6 pb-3 border-b border-zinc-900">
        <div className="relative w-full md:max-w-lg">
          <SearchIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 pointer-events-none" />
          <input
            ref={inputRef}
            value={inputValue}
            onChange={e => setInputValue(e.target.value)}
            placeholder="Cari lagu, artis, atau album…"
            className="w-full pl-10 pr-10 h-11 md:h-12 bg-zinc-900 text-white rounded-xl text-sm md:text-base outline-none ring-0 border border-zinc-800 focus:border-zinc-600 transition-colors placeholder:text-zinc-600"
          />
          {inputValue && (
            <button
              onClick={clearSearch}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
        {enabled && !isLoading && results && results.length > 0 && (
          <p className="text-zinc-600 text-xs mt-2">
            {results.length} hasil untuk &ldquo;{debouncedQuery}&rdquo;
          </p>
        )}
        {enabled && isLoading && (
          <p className="text-zinc-600 text-xs mt-2 animate-pulse">Mencari di YouTube…</p>
        )}
      </div>

      {/* Results */}
      <div className="max-w-4xl mx-auto pb-4">
        {!enabled ? (
          <div className="text-center py-20 px-6">
            <div className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center mx-auto mb-4">
              <SearchIcon className="w-7 h-7 text-zinc-600" />
            </div>
            <p className="text-white font-bold text-lg mb-1">Cari Musik</p>
            <p className="text-zinc-500 text-sm">Ketik nama lagu, artis, atau album favorit kamu</p>
          </div>
        ) : isLoading ? (
          <div className="space-y-1 p-2">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="flex items-center px-3 py-2 gap-3">
                <Skeleton className="w-10 h-10 rounded bg-zinc-800 flex-shrink-0" />
                <div className="flex-1 space-y-1.5">
                  <Skeleton className="w-2/3 h-3.5 bg-zinc-800" />
                  <Skeleton className="w-1/3 h-3 bg-zinc-800" />
                </div>
              </div>
            ))}
          </div>
        ) : isError ? (
          <div className="text-center py-20 px-6">
            <p className="text-white font-bold text-lg mb-1">Pencarian gagal</p>
            <p className="text-zinc-500 text-sm">Periksa koneksi internetmu dan coba lagi</p>
          </div>
        ) : results && results.length > 0 ? (
          <div className="p-2">
            {results.map((track, i) => (
              <TrackRow key={track.videoId} track={track} queue={results} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 px-6">
            <p className="text-white font-bold text-lg mb-1">Tidak ada hasil</p>
            <p className="text-zinc-500 text-sm">Coba kata kunci yang berbeda</p>
          </div>
        )}
      </div>
    </div>
  );
}
