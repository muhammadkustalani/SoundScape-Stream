declare namespace YT {
  class Player {
    constructor(id: string, options: any);
    playVideo(): void;
    pauseVideo(): void;
    seekTo(seconds: number, allowSeekAhead: boolean): void;
    setVolume(volume: number): void;
    getCurrentTime(): number;
    getDuration(): number;
    loadVideoById(videoId: string): void;
    destroy(): void;
  }
  enum PlayerState {
    UNSTARTED = -1,
    ENDED = 0,
    PLAYING = 1,
    PAUSED = 2,
    BUFFERING = 3,
    CUED = 5,
  }
}

declare interface Window {
  onYouTubeIframeAPIReady: () => void;
  YT: typeof YT;
}
