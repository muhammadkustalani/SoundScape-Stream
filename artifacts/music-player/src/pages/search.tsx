import { useState, useEffect } from "react";
import { useSearchMusic, getSearchMusicQueryKey } from "@workspace/api-client-react";
import { TrackRow } from "@/components/music/TrackRow";
import { Search as SearchIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";

export default function Search() {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), 500);
    return () => clearTimeout(timer);
  }, [query]);

  const { data: searchResults, isLoading } = useSearchMusic(
    { q: debouncedQuery },
    { query: { enabled: !!debouncedQuery, queryKey: getSearchMusicQueryKey({ q: debouncedQuery }) } }
  );

  return (
    <div className="flex-1 h-full bg-black overflow-y-auto">
      <div className="sticky top-0 bg-black/95 backdrop-blur z-10 p-4 md:p-6 pb-2">
        <div className="relative w-full md:max-w-sm">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 text-zinc-400" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="What do you want to listen to?"
            autoFocus
            className="w-full pl-9 md:pl-10 h-11 md:h-12 bg-[#242424] border-transparent text-white rounded-full focus-visible:ring-1 focus-visible:ring-white placeholder:text-zinc-400 text-sm"
            data-testid="search-input"
          />
        </div>
      </div>

      <div className="p-4 md:p-6 pt-2 max-w-7xl mx-auto">
        {!debouncedQuery ? (
          <div className="text-center py-16 md:py-20 text-zinc-400 font-bold text-lg md:text-xl">
            Search for any song...
          </div>
        ) : isLoading ? (
          <div className="space-y-1 mt-2">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="flex items-center px-3 md:px-4 py-2">
                <Skeleton className="w-6 h-4 bg-zinc-800 mr-3 md:mr-4 hidden md:block" />
                <Skeleton className="w-10 h-10 bg-zinc-800 mr-3 md:mr-4 rounded flex-shrink-0" />
                <div className="flex-1">
                  <Skeleton className="w-2/3 md:w-1/3 h-4 bg-zinc-800 mb-1" />
                  <Skeleton className="w-1/3 md:w-1/4 h-3 bg-zinc-800" />
                </div>
                <Skeleton className="w-10 h-3 bg-zinc-800 hidden md:block" />
              </div>
            ))}
          </div>
        ) : searchResults && searchResults.length > 0 ? (
          <div className="mt-2">
            {searchResults.map((track, i) => (
              <TrackRow key={track.videoId} track={track} queue={searchResults} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 md:py-20 text-zinc-400 font-bold text-lg md:text-xl">
            No results found for "{debouncedQuery}"
          </div>
        )}
      </div>
    </div>
  );
}
