// Client-side YouTube data via Invidious public API
// Invidious allows CORS requests from browsers — no API key needed

const INSTANCES = [
  "https://inv.nadeko.net",
  "https://invidious.privacydev.net",
  "https://iv.melmac.space",
  "https://invidious.nerdvpn.de",
  "https://yt.artemislena.eu",
];

// Track which instance worked last for fast retry
let preferredInstance = INSTANCES[0];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function fetchInvidious(path: string): Promise<any> {
  // Try preferred instance first
  const ordered = [
    preferredInstance,
    ...INSTANCES.filter((i) => i !== preferredInstance),
  ];

  for (const base of ordered) {
    try {
      const res = await fetch(`${base}${path}`, {
        signal: AbortSignal.timeout(7000),
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        preferredInstance = base; // Remember what worked
        return res.json();
      }
    } catch {
      // Try next instance
    }
  }
  throw new Error("All Invidious instances unavailable");
}

export interface YTTrack {
  videoId: string;
  title: string;
  channelName: string;
  thumbnail: string;
  duration: string | null;
  viewCount: string | null;
  publishedAt: string | null;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapVideo(v: any): YTTrack {
  const thumbs: { quality: string; url: string }[] =
    Array.isArray(v.videoThumbnails) ? v.videoThumbnails : [];

  const thumb =
    thumbs.find((t) => t.quality === "medium")?.url ??
    thumbs.find((t) => t.quality === "default")?.url ??
    thumbs[0]?.url ??
    `https://i.ytimg.com/vi/${v.videoId}/hqdefault.jpg`;

  const thumbUrl = thumb.startsWith("//") ? `https:${thumb}` : thumb;

  const duration =
    typeof v.lengthSeconds === "number" && v.lengthSeconds > 0
      ? `${Math.floor(v.lengthSeconds / 60)}:${String(v.lengthSeconds % 60).padStart(2, "0")}`
      : null;

  return {
    videoId: v.videoId ?? "",
    title: v.title ?? "",
    channelName: v.author ?? "Unknown",
    thumbnail: thumbUrl,
    duration,
    viewCount:
      v.viewCount != null
        ? `${Number(v.viewCount).toLocaleString()} views`
        : null,
    publishedAt: v.publishedText ?? null,
  };
}

export async function searchYouTube(
  query: string,
  limit = 20
): Promise<YTTrack[]> {
  const params = new URLSearchParams({
    q: query,
    type: "video",
    sort_by: "relevance",
  });
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const data: any[] = await fetchInvidious(`/api/v1/search?${params}`);
  return data
    .filter((v) => v.type === "video" && v.videoId)
    .slice(0, limit)
    .map(mapVideo);
}

export async function getTrendingMusic(region = "ID"): Promise<YTTrack[]> {
  const params = new URLSearchParams({ type: "music", region });
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const data: any[] = await fetchInvidious(`/api/v1/trending?${params}`);
  return data
    .filter((v) => v.videoId)
    .slice(0, 20)
    .map(mapVideo);
}
