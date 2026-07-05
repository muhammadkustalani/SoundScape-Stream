import { TrackCard } from "@/components/music/TrackCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Music } from "lucide-react";
import { useGetTrending, getGetTrendingQueryKey } from "@workspace/api-client-react";
import type { Track } from "@workspace/api-client-react";

const STATIC_FALLBACK: Track[] = [
  { videoId: "JGwWNGJdvx8", title: "Shape of You", channelName: "Ed Sheeran", thumbnail: "https://i.ytimg.com/vi/JGwWNGJdvx8/hqdefault.jpg", duration: "3:54", viewCount: "6.2B views", publishedAt: "8 tahun yang lalu" },
  { videoId: "kTJczUoc26U", title: "Starboy", channelName: "The Weeknd", thumbnail: "https://i.ytimg.com/vi/kTJczUoc26U/hqdefault.jpg", duration: "3:50", viewCount: "2.1B views", publishedAt: "9 tahun yang lalu" },
  { videoId: "H5v3kku4y6Q", title: "Blinding Lights", channelName: "The Weeknd", thumbnail: "https://i.ytimg.com/vi/H5v3kku4y6Q/hqdefault.jpg", duration: "3:20", viewCount: "4.1B views", publishedAt: "5 tahun yang lalu" },
  { videoId: "SlPhMPnQ58k", title: "Levitating", channelName: "Dua Lipa", thumbnail: "https://i.ytimg.com/vi/SlPhMPnQ58k/hqdefault.jpg", duration: "3:23", viewCount: "1.4B views", publishedAt: "4 tahun yang lalu" },
  { videoId: "OPf0YbXqDm0", title: "Uptown Funk", channelName: "Mark Ronson ft. Bruno Mars", thumbnail: "https://i.ytimg.com/vi/OPf0YbXqDm0/hqdefault.jpg", duration: "4:30", viewCount: "5.2B views", publishedAt: "10 tahun yang lalu" },
  { videoId: "2Vv-BfVoq4g", title: "Perfect", channelName: "Ed Sheeran", thumbnail: "https://i.ytimg.com/vi/2Vv-BfVoq4g/hqdefault.jpg", duration: "4:40", viewCount: "3.1B views", publishedAt: "7 tahun yang lalu" },
  { videoId: "YqeW9_5kURI", title: "Stay", channelName: "The Kid LAROI, Justin Bieber", thumbnail: "https://i.ytimg.com/vi/YqeW9_5kURI/hqdefault.jpg", duration: "2:21", viewCount: "980M views", publishedAt: "4 tahun yang lalu" },
  { videoId: "n1WpP7iowLc", title: "Bad Guy", channelName: "Billie Eilish", thumbnail: "https://i.ytimg.com/vi/n1WpP7iowLc/hqdefault.jpg", duration: "3:14", viewCount: "1.5B views", publishedAt: "5 tahun yang lalu" },
  { videoId: "60ItHLz5WEA", title: "Faded", channelName: "Alan Walker", thumbnail: "https://i.ytimg.com/vi/60ItHLz5WEA/hqdefault.jpg", duration: "3:33", viewCount: "3.2B views", publishedAt: "9 tahun yang lalu" },
  { videoId: "pRpeEdMmmQ0", title: "Shake It Off", channelName: "Taylor Swift", thumbnail: "https://i.ytimg.com/vi/pRpeEdMmmQ0/hqdefault.jpg", duration: "3:39", viewCount: "3.6B views", publishedAt: "10 tahun yang lalu" },
  { videoId: "Zi_XLOBDo_Y", title: "Believer", channelName: "Imagine Dragons", thumbnail: "https://i.ytimg.com/vi/Zi_XLOBDo_Y/hqdefault.jpg", duration: "3:24", viewCount: "1.9B views", publishedAt: "7 tahun yang lalu" },
  { videoId: "7wtfhZwyrcc", title: "Thunder", channelName: "Imagine Dragons", thumbnail: "https://i.ytimg.com/vi/7wtfhZwyrcc/hqdefault.jpg", duration: "3:07", viewCount: "1.8B views", publishedAt: "7 tahun yang lalu" },
  { videoId: "09R8_2nJtjg", title: "Sugar", channelName: "Maroon 5", thumbnail: "https://i.ytimg.com/vi/09R8_2nJtjg/hqdefault.jpg", duration: "3:55", viewCount: "3.9B views", publishedAt: "10 tahun yang lalu" },
  { videoId: "lYBUbBu4W08", title: "Memories", channelName: "Maroon 5", thumbnail: "https://i.ytimg.com/vi/lYBUbBu4W08/hqdefault.jpg", duration: "3:09", viewCount: "1.6B views", publishedAt: "5 tahun yang lalu" },
  { videoId: "hT_nvWreIhg", title: "Counting Stars", channelName: "OneRepublic", thumbnail: "https://i.ytimg.com/vi/hT_nvWreIhg/hqdefault.jpg", duration: "4:17", viewCount: "3.5B views", publishedAt: "11 tahun yang lalu" },
  { videoId: "CevxZvSJLk8", title: "Roar", channelName: "Katy Perry", thumbnail: "https://i.ytimg.com/vi/CevxZvSJLk8/hqdefault.jpg", duration: "3:43", viewCount: "3.7B views", publishedAt: "11 tahun yang lalu" },
  { videoId: "RgKAFK5djSk", title: "See You Again", channelName: "Wiz Khalifa ft. Charlie Puth", thumbnail: "https://i.ytimg.com/vi/RgKAFK5djSk/hqdefault.jpg", duration: "3:51", viewCount: "6.1B views", publishedAt: "9 tahun yang lalu" },
  { videoId: "3tmd-ClpJxA", title: "Happier", channelName: "Marshmello & Bastille", thumbnail: "https://i.ytimg.com/vi/3tmd-ClpJxA/hqdefault.jpg", duration: "3:35", viewCount: "1.2B views", publishedAt: "6 tahun yang lalu" },
  { videoId: "Y2NkuFNB_W4", title: "Without Me", channelName: "Halsey", thumbnail: "https://i.ytimg.com/vi/Y2NkuFNB_W4/hqdefault.jpg", duration: "3:36", viewCount: "850M views", publishedAt: "6 tahun yang lalu" },
  { videoId: "y6120QOlsfU", title: "Sandstorm", channelName: "Darude", thumbnail: "https://i.ytimg.com/vi/y6120QOlsfU/hqdefault.jpg", duration: "3:44", viewCount: "620M views", publishedAt: "13 tahun yang lalu" },
];

export default function Home() {
  const { data, isLoading } = useGetTrending({}, {
    query: {
      queryKey: getGetTrendingQueryKey(),
      staleTime: 5 * 60 * 1000,
      retry: 1,
    },
  });

  const tracks = (data && data.length > 0) ? data : STATIC_FALLBACK;
  const usingFallback = !data || data.length === 0;

  return (
    <div className="flex-1 h-full bg-gradient-to-b from-[#1e1e1e] to-black overflow-y-auto p-4 md:p-6 pb-4">
      {/* Mobile header */}
      <div className="flex items-center gap-2 mb-4 md:hidden">
        <Music className="w-6 h-6 text-primary" />
        <span className="text-white font-bold text-lg">Spotify Clone</span>
      </div>

      <div className="flex items-center justify-between mb-4 md:mb-6">
        <h1 className="text-white text-2xl md:text-3xl font-bold">
          {usingFallback && !isLoading ? "Musik Populer" : "Trending di Indonesia"}
        </h1>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-6">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="bg-[#181818] p-3 md:p-4 rounded-md">
              <Skeleton className="w-full aspect-square rounded-md mb-3 bg-zinc-800" />
              <Skeleton className="h-4 w-3/4 mb-2 bg-zinc-800" />
              <Skeleton className="h-3 w-1/2 bg-zinc-800" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-6">
          {tracks.map((track) => (
            <TrackCard key={track.videoId} track={track} queue={tracks} />
          ))}
        </div>
      )}
    </div>
  );
}
