import { useGetTrending, getGetTrendingQueryKey } from "@workspace/api-client-react";
import { TrackCard } from "@/components/music/TrackCard";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const { data: trendingMusic, isLoading } = useGetTrending(
    { category: "music" }, 
    { query: { queryKey: getGetTrendingQueryKey({ category: "music" }) } }
  );

  return (
    <div className="flex-1 bg-gradient-to-b from-[#1e1e1e] to-black overflow-y-auto p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-white text-3xl font-bold mb-6">Trending Now</h1>
        
        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="bg-[#181818] p-4 rounded-md">
                <Skeleton className="w-full aspect-square rounded-md mb-4 bg-zinc-800" />
                <Skeleton className="h-5 w-3/4 mb-2 bg-zinc-800" />
                <Skeleton className="h-4 w-1/2 bg-zinc-800" />
              </div>
            ))}
          </div>
        ) : trendingMusic && trendingMusic.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {trendingMusic.map((track) => (
              <TrackCard key={track.videoId} track={track} queue={trendingMusic} />
            ))}
          </div>
        ) : (
          <div className="text-zinc-400 text-center py-20">No trending music found.</div>
        )}
      </div>
    </div>
  );
}