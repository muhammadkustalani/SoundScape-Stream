import { Headphones } from "lucide-react";
import { TrackCard } from "@/components/music/TrackCard";
import { Skeleton } from "@/components/ui/skeleton";
import { useSearchMusic, getSearchMusicQueryKey } from "@workspace/api-client-react";

const PODCAST_QUERY = "podcast indonesia motivasi wawancara terbaru";

export default function Podcast() {
  const { data: podcasts, isLoading } = useSearchMusic(
    { q: PODCAST_QUERY, limit: 12 },
    {
      query: {
        queryKey: getSearchMusicQueryKey({ q: PODCAST_QUERY, limit: 12 }),
        staleTime: 10 * 60 * 1000,
        retry: 1,
      },
    }
  );

  return (
    <div className="flex-1 h-full overflow-y-auto bg-gradient-to-b from-zinc-900 to-black">
      <div className="p-4 md:p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center">
            <Headphones className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="text-white text-2xl font-black tracking-tight">Podcast</h1>
            <p className="text-zinc-500 text-sm">Konten talk & wawancara terpopuler</p>
          </div>
        </div>

        {/* Grid */}
        {isLoading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="bg-zinc-900 p-3 rounded-xl">
                <Skeleton className="w-full aspect-square rounded-lg mb-3 bg-zinc-800" />
                <Skeleton className="h-4 w-3/4 mb-1.5 bg-zinc-800" />
                <Skeleton className="h-3 w-1/2 bg-zinc-800" />
              </div>
            ))}
          </div>
        ) : podcasts && podcasts.length > 0 ? (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
              {podcasts.map(pod => (
                <TrackCard key={pod.videoId} track={pod} queue={podcasts} />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-20">
            <Headphones className="w-12 h-12 text-zinc-700 mx-auto mb-4" />
            <p className="text-white font-bold text-lg mb-1">Podcast tidak tersedia</p>
            <p className="text-zinc-500 text-sm">Coba periksa koneksi internetmu</p>
          </div>
        )}
      </div>
    </div>
  );
}
