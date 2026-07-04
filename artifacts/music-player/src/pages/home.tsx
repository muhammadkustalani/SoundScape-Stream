import { useGetTrending, getGetTrendingQueryKey } from "@workspace/api-client-react";
import { TrackCard } from "@/components/music/TrackCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Music } from "lucide-react";

export default function Home() {
  const { data: trendingMusic, isLoading } = useGetTrending(
    { category: "music" },
    { query: { queryKey: getGetTrendingQueryKey({ category: "music" }) } }
  );

  return (
    <div className="flex-1 h-full bg-gradient-to-b from-[#1e1e1e] to-black overflow-y-auto p-4 md:p-6 pb-4">
      {/* Mobile header with app name */}
      <div className="flex items-center gap-2 mb-4 md:hidden">
        <Music className="w-6 h-6 text-primary" />
        <span className="text-white font-bold text-lg">Spotify Clone</span>
      </div>

      <h1 className="text-white text-2xl md:text-3xl font-bold mb-4 md:mb-6">
        Trending Now
      </h1>

      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-6">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="bg-[#181818] p-3 md:p-4 rounded-md">
              <Skeleton className="w-full aspect-square rounded-md mb-3 bg-zinc-800" />
              <Skeleton className="h-4 w-3/4 mb-2 bg-zinc-800" />
              <Skeleton className="h-3 w-1/2 bg-zinc-800" />
            </div>
          ))}
        </div>
      ) : trendingMusic && trendingMusic.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-6">
          {trendingMusic.map((track) => (
            <TrackCard key={track.videoId} track={track} queue={trendingMusic} />
          ))}
        </div>
      ) : (
        <div className="text-zinc-400 text-center py-20">No trending music found.</div>
      )}
    </div>
  );
}
