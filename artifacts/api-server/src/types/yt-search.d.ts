declare module 'yt-search' {
  interface VideoSearchResult {
    videoId: string;
    url: string;
    title: string;
    thumbnail: string;
    image: string;
    description: string;
    views: number;
    ago: string;
    duration: { seconds: number; timestamp: string; toString(): string };
    author: { name: string; url: string };
  }
  interface SearchResult {
    videos: VideoSearchResult[];
  }
  function yts(query: string): Promise<SearchResult>;
  export = yts;
}
