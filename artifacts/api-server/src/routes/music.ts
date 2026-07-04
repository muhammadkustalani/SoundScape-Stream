import { Router, type IRouter } from "express";
import {
  SearchMusicQueryParams,
  GetTrendingQueryParams,
  GetTrackParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

// Curated trending tracks with real YouTube video IDs
const TRENDING_TRACKS = [
  {
    videoId: "JGwWNGJdvx8",
    title: "Shape of You",
    channelName: "Ed Sheeran",
    thumbnail: "https://i.ytimg.com/vi/JGwWNGJdvx8/hqdefault.jpg",
    duration: "3:54",
    viewCount: "6.2B views",
    publishedAt: "2017",
  },
  {
    videoId: "kTJczUoc26U",
    title: "Starboy",
    channelName: "The Weeknd",
    thumbnail: "https://i.ytimg.com/vi/kTJczUoc26U/hqdefault.jpg",
    duration: "3:50",
    viewCount: "2.1B views",
    publishedAt: "2016",
  },
  {
    videoId: "SlPhMPnQ58k",
    title: "Levitating",
    channelName: "Dua Lipa",
    thumbnail: "https://i.ytimg.com/vi/SlPhMPnQ58k/hqdefault.jpg",
    duration: "3:23",
    viewCount: "1.4B views",
    publishedAt: "2020",
  },
  {
    videoId: "H5v3kku4y6Q",
    title: "Blinding Lights",
    channelName: "The Weeknd",
    thumbnail: "https://i.ytimg.com/vi/H5v3kku4y6Q/hqdefault.jpg",
    duration: "3:20",
    viewCount: "4.1B views",
    publishedAt: "2019",
  },
  {
    videoId: "RgKAFK5djSk",
    title: "See You Again",
    channelName: "Wiz Khalifa ft. Charlie Puth",
    thumbnail: "https://i.ytimg.com/vi/RgKAFK5djSk/hqdefault.jpg",
    duration: "3:51",
    viewCount: "6.1B views",
    publishedAt: "2015",
  },
  {
    videoId: "2Vv-BfVoq4g",
    title: "Perfect",
    channelName: "Ed Sheeran",
    thumbnail: "https://i.ytimg.com/vi/2Vv-BfVoq4g/hqdefault.jpg",
    duration: "4:40",
    viewCount: "3.1B views",
    publishedAt: "2017",
  },
  {
    videoId: "YqeW9_5kURI",
    title: "Stay",
    channelName: "The Kid LAROI, Justin Bieber",
    thumbnail: "https://i.ytimg.com/vi/YqeW9_5kURI/hqdefault.jpg",
    duration: "2:21",
    viewCount: "980M views",
    publishedAt: "2021",
  },
  {
    videoId: "CevxZvSJLk8",
    title: "Roar",
    channelName: "Katy Perry",
    thumbnail: "https://i.ytimg.com/vi/CevxZvSJLk8/hqdefault.jpg",
    duration: "3:43",
    viewCount: "3.7B views",
    publishedAt: "2013",
  },
  {
    videoId: "OPf0YbXqDm0",
    title: "Mark Ronson - Uptown Funk ft. Bruno Mars",
    channelName: "Mark Ronson",
    thumbnail: "https://i.ytimg.com/vi/OPf0YbXqDm0/hqdefault.jpg",
    duration: "4:30",
    viewCount: "5.2B views",
    publishedAt: "2014",
  },
  {
    videoId: "09R8_2nJtjg",
    title: "Sugar",
    channelName: "Maroon 5",
    thumbnail: "https://i.ytimg.com/vi/09R8_2nJtjg/hqdefault.jpg",
    duration: "3:55",
    viewCount: "3.9B views",
    publishedAt: "2015",
  },
  {
    videoId: "hT_nvWreIhg",
    title: "Counting Stars",
    channelName: "OneRepublic",
    thumbnail: "https://i.ytimg.com/vi/hT_nvWreIhg/hqdefault.jpg",
    duration: "4:17",
    viewCount: "3.5B views",
    publishedAt: "2013",
  },
  {
    videoId: "Zi_XLOBDo_Y",
    title: "Believer",
    channelName: "Imagine Dragons",
    thumbnail: "https://i.ytimg.com/vi/Zi_XLOBDo_Y/hqdefault.jpg",
    duration: "3:24",
    viewCount: "1.9B views",
    publishedAt: "2017",
  },
  {
    videoId: "3tmd-ClpJxA",
    title: "Happier",
    channelName: "Marshmello & Bastille",
    thumbnail: "https://i.ytimg.com/vi/3tmd-ClpJxA/hqdefault.jpg",
    duration: "3:35",
    viewCount: "1.2B views",
    publishedAt: "2018",
  },
  {
    videoId: "n1WpP7iowLc",
    title: "Bad Guy",
    channelName: "Billie Eilish",
    thumbnail: "https://i.ytimg.com/vi/n1WpP7iowLc/hqdefault.jpg",
    duration: "3:14",
    viewCount: "1.5B views",
    publishedAt: "2019",
  },
  {
    videoId: "60ItHLz5WEA",
    title: "Alan Walker - Faded",
    channelName: "Alan Walker",
    thumbnail: "https://i.ytimg.com/vi/60ItHLz5WEA/hqdefault.jpg",
    duration: "3:33",
    viewCount: "3.2B views",
    publishedAt: "2015",
  },
  {
    videoId: "pRpeEdMmmQ0",
    title: "Shake It Off",
    channelName: "Taylor Swift",
    thumbnail: "https://i.ytimg.com/vi/pRpeEdMmmQ0/hqdefault.jpg",
    duration: "3:39",
    viewCount: "3.6B views",
    publishedAt: "2014",
  },
  {
    videoId: "nfWlot6h_JM",
    title: "Shake It Off (Taylor's Version)",
    channelName: "Taylor Swift",
    thumbnail: "https://i.ytimg.com/vi/nfWlot6h_JM/hqdefault.jpg",
    duration: "3:39",
    viewCount: "890M views",
    publishedAt: "2023",
  },
  {
    videoId: "7wtfhZwyrcc",
    title: "Thunder",
    channelName: "Imagine Dragons",
    thumbnail: "https://i.ytimg.com/vi/7wtfhZwyrcc/hqdefault.jpg",
    duration: "3:07",
    viewCount: "1.8B views",
    publishedAt: "2017",
  },
  {
    videoId: "Y2NkuFNB_W4",
    title: "Without Me",
    channelName: "Halsey",
    thumbnail: "https://i.ytimg.com/vi/Y2NkuFNB_W4/hqdefault.jpg",
    duration: "3:36",
    viewCount: "850M views",
    publishedAt: "2018",
  },
  {
    videoId: "lYBUbBu4W08",
    title: "Memories",
    channelName: "Maroon 5",
    thumbnail: "https://i.ytimg.com/vi/lYBUbBu4W08/hqdefault.jpg",
    duration: "3:09",
    viewCount: "1.6B views",
    publishedAt: "2019",
  },
];

router.get("/music/search", async (req, res): Promise<void> => {
  const parsed = SearchMusicQueryParams.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { q, limit = 20 } = parsed.data;

  try {
    const ytsr = (await import("ytsr")).default;
    const results = await ytsr(q, { limit: limit as number });

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const tracks = (results.items as any[])
      .filter((item) => item.type === "video")
      .map((item) => ({
        videoId: item.id ?? "",
        title: item.title ?? "",
        channelName: item.author?.name ?? "Unknown",
        thumbnail:
          (item.bestThumbnail?.url ?? null) ||
          (item.thumbnails?.[0]?.url ?? null) ||
          `https://i.ytimg.com/vi/${item.id}/hqdefault.jpg`,
        duration: item.duration ?? null,
        viewCount: item.views ? `${item.views.toLocaleString()} views` : null,
        publishedAt: item.uploadedAt ?? null,
      }))
      .filter((t) => t.videoId);

    res.json(tracks);
  } catch (err) {
    req.log.error({ err }, "ytsr search failed, falling back to curated results");
    // Fallback: filter trending tracks by query
    const q_lower = (q as string).toLowerCase();
    const fallback = TRENDING_TRACKS.filter(
      (t) =>
        t.title.toLowerCase().includes(q_lower) ||
        t.channelName.toLowerCase().includes(q_lower)
    );
    res.json(fallback.slice(0, limit as number));
  }
});

router.get("/music/trending", async (req, res): Promise<void> => {
  const parsed = GetTrendingQueryParams.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { category = "all" } = parsed.data;

  // Try live search for category, fallback to curated list
  try {
    const ytsr = (await import("ytsr")).default;
    const queries: Record<string, string> = {
      all: "top hits 2024 official music video",
      pop: "pop hits 2024 official music video",
      rock: "rock hits official music video",
      indie: "indie music 2024 official",
      electronic: "electronic music 2024",
    };
    const searchQuery = queries[category as string] ?? queries.all;
    const results = await ytsr(searchQuery, { limit: 20 });

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const tracks = (results.items as any[])
      .filter((item) => item.type === "video")
      .map((item) => ({
        videoId: item.id ?? "",
        title: item.title ?? "",
        channelName: item.author?.name ?? "Unknown",
        thumbnail:
          (item.bestThumbnail?.url ?? null) ||
          (item.thumbnails?.[0]?.url ?? null) ||
          `https://i.ytimg.com/vi/${item.id}/hqdefault.jpg`,
        duration: item.duration ?? null,
        viewCount: item.views ? `${item.views.toLocaleString()} views` : null,
        publishedAt: item.uploadedAt ?? null,
      }))
      .filter((t) => t.videoId);

    if (tracks.length > 0) {
      res.json(tracks);
      return;
    }
  } catch (err) {
    req.log.warn({ err }, "ytsr trending fetch failed, using curated list");
  }

  res.json(TRENDING_TRACKS);
});

router.get("/music/track/:videoId", async (req, res): Promise<void> => {
  const params = GetTrackParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const { videoId } = params.data;
  const found = TRENDING_TRACKS.find((t) => t.videoId === videoId);
  if (!found) {
    // Return a minimal track object using thumbnail URL convention
    res.json({
      videoId,
      title: "Unknown Track",
      channelName: "Unknown",
      thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
      duration: null,
      viewCount: null,
      publishedAt: null,
    });
    return;
  }

  res.json(found);
});

export default router;
