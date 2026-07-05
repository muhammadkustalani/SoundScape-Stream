import { Router, type IRouter } from "express";
import {
  SearchMusicQueryParams,
  GetTrendingQueryParams,
  GetTrackParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

// YouTube's internal web API — no user key required
// This key is YouTube's own public web client key embedded in their site
const YT_API_KEY = "AIzaSyAO_FJ2SlqU8Q4STEHLGCilw_Y9_11qcW8";
const YT_BASE = "https://www.youtube.com/youtubei/v1";
const YT_CONTEXT = {
  client: {
    clientName: "WEB",
    clientVersion: "2.20240101.00.00",
    hl: "id",
    gl: "ID",
  },
};
const YT_HEADERS = {
  "Content-Type": "application/json",
  "User-Agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
  "Accept-Language": "id-ID,id;q=0.9,en;q=0.8",
  Origin: "https://www.youtube.com",
  Referer: "https://www.youtube.com/",
  "X-YouTube-Client-Name": "1",
  "X-YouTube-Client-Version": "2.20240101.00.00",
};

async function ytFetch(endpoint: string, body: object): Promise<unknown> {
  const res = await fetch(`${YT_BASE}/${endpoint}?key=${YT_API_KEY}`, {
    method: "POST",
    headers: YT_HEADERS,
    body: JSON.stringify({ context: YT_CONTEXT, ...body }),
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) throw new Error(`YouTube API ${res.status}`);
  return res.json();
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function extractText(obj: any): string {
  if (!obj) return "";
  if (typeof obj.simpleText === "string") return obj.simpleText;
  if (Array.isArray(obj.runs)) return obj.runs.map((r: { text?: string }) => r.text ?? "").join("");
  return "";
}

// Convert "3.51" or "3:51" to proper "3:51" format
function normalizeDuration(raw: string | undefined): string | null {
  if (!raw) return null;
  // YouTube internal API uses "." instead of ":" for minutes.seconds
  return raw.replace(".", ":");
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapVideoRenderer(v: any) {
  if (!v?.videoId) return null;

  const thumbs: { url: string; width?: number }[] =
    v.thumbnail?.thumbnails ?? [];
  // Prefer hqdefault from ytimg which is always available
  const thumb =
    `https://i.ytimg.com/vi/${v.videoId}/hqdefault.jpg`;

  // Try to find a better thumbnail from the array
  const bestThumb = thumbs.find((t) => t.url?.includes("hqdefault"))?.url
    ?? thumbs.find((t) => (t.width ?? 0) >= 320)?.url
    ?? thumb;

  const title = extractText(v.title) || extractText(v.headline);
  const channelName =
    extractText(v.ownerText) ||
    extractText(v.shortBylineText) ||
    extractText(v.longBylineText) ||
    "Unknown";

  const rawDuration =
    extractText(v.lengthText) ||
    v.thumbnailOverlays
      ?.find((o: { thumbnailOverlayTimeStatusRenderer?: { text: unknown } }) =>
        o.thumbnailOverlayTimeStatusRenderer
      )
      ?.thumbnailOverlayTimeStatusRenderer?.text?.simpleText;

  const viewCountRaw = extractText(v.viewCountText) || extractText(v.shortViewCountText);

  return {
    videoId: v.videoId as string,
    title,
    channelName,
    thumbnail: bestThumb.startsWith("//") ? `https:${bestThumb}` : bestThumb,
    duration: normalizeDuration(rawDuration),
    viewCount: viewCountRaw || null,
    publishedAt: extractText(v.publishedTimeText) || null,
  };
}

// Walk the nested YouTube search response and collect videoRenderers
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function extractVideos(data: any, limit: number) {
  const results: ReturnType<typeof mapVideoRenderer>[] = [];

  try {
    const contents =
      data?.contents?.twoColumnSearchResultsRenderer?.primaryContents
        ?.sectionListRenderer?.contents ?? [];

    for (const section of contents) {
      const items = section?.itemSectionRenderer?.contents ?? [];
      for (const item of items) {
        if (item?.videoRenderer) {
          const mapped = mapVideoRenderer(item.videoRenderer);
          if (mapped?.videoId) results.push(mapped);
        }
        if (results.length >= limit) break;
      }
      if (results.length >= limit) break;
    }
  } catch {
    // ignore parse errors, return what we have
  }

  return results;
}

// Walk YouTube browse trending response
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function extractTrendingVideos(data: any, limit: number) {
  const results: ReturnType<typeof mapVideoRenderer>[] = [];

  try {
    // Trending browse response structure
    const tabs =
      data?.contents?.twoColumnBrowseResultsRenderer?.tabs ?? [];

    for (const tab of tabs) {
      const sections =
        tab?.tabRenderer?.content?.sectionListRenderer?.contents ?? [];
      for (const section of sections) {
        const items =
          section?.itemSectionRenderer?.contents?.[0]
            ?.shelfRenderer?.content?.expandedShelfContentsRenderer?.items ??
          section?.itemSectionRenderer?.contents ?? [];
        for (const item of items) {
          const vr = item?.videoRenderer ?? item?.richItemRenderer?.content?.videoRenderer;
          if (vr) {
            const mapped = mapVideoRenderer(vr);
            if (mapped?.videoId) results.push(mapped);
          }
          if (results.length >= limit) break;
        }
        if (results.length >= limit) break;
      }
      if (results.length >= limit) break;
    }
  } catch {
    // ignore
  }

  return results;
}

// ─── Routes ──────────────────────────────────────────────────────────────────

router.get("/music/search", async (req, res): Promise<void> => {
  const parsed = SearchMusicQueryParams.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { q, limit = 20 } = parsed.data;

  try {
    const data = await ytFetch("search", {
      query: q,
      params: "EgIQAQ%3D%3D", // filter: type=video
    });

    const videos = extractVideos(data, limit as number);
    if (videos.length === 0) throw new Error("No results parsed");

    res.json(videos);
  } catch (err) {
    req.log.error({ err }, "YouTube search failed");
    res.status(502).json({ error: "Pencarian gagal. Coba lagi beberapa saat." });
  }
});

router.get("/music/trending", async (req, res): Promise<void> => {
  const parsed = GetTrendingQueryParams.safeParse(req.query);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  try {
    // Use YouTube trending browse with music category (params = music tab)
    // params encoded: browseId=FEtrending, params=4gINGgt5dG1hX2NoYXJ0cw%3D%3D = Music tab
    const data = await ytFetch("browse", {
      browseId: "FEtrending",
      params: "4gINGgt5dG1hX2NoYXJ0cw%3D%3D",
    });

    const videos = extractTrendingVideos(data, 20);

    if (videos.length > 0) {
      res.json(videos);
      return;
    }

    // Fallback: search for trending music if browse doesn't return videos
    req.log.warn("Trending browse empty, falling back to search");
    const searchData = await ytFetch("search", {
      query: "lagu viral populer indonesia 2025 official music video",
      params: "EgIQAQ%3D%3D",
    });
    const searchVideos = extractVideos(searchData, 20);
    if (searchVideos.length > 0) {
      res.json(searchVideos);
      return;
    }
  } catch (err) {
    req.log.warn({ err }, "YouTube trending failed, using static fallback");
  }

  res.json(STATIC_FALLBACK);
});

router.get("/music/track/:videoId", async (req, res): Promise<void> => {
  const params = GetTrackParams.safeParse(req.params);
  if (!params.success) {
    res.status(400).json({ error: params.error.message });
    return;
  }

  const { videoId } = params.data;
  res.json({
    videoId,
    title: "Unknown Track",
    channelName: "Unknown",
    thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
    duration: null,
    viewCount: null,
    publishedAt: null,
  });
});

// ─── Static Fallback ─────────────────────────────────────────────────────────

const STATIC_FALLBACK = [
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

export default router;
