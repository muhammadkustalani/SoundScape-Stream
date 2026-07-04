import { usePlayer } from "@/context/PlayerContext";
import { Play, Pause, SkipBack, SkipForward, Volume2 } from "lucide-react";
import { Slider } from "@/components/ui/slider";

export function BottomPlayer() {
  const {
    currentTrack,
    isPlaying,
    progress,
    duration,
    volume,
    togglePlay,
    playNext,
    playPrev,
    seek,
    setVolume,
  } = usePlayer();

  const formatTime = (seconds: number) => {
    if (!seconds) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleSeek = (value: number[]) => seek(value[0]);
  const handleVolume = (value: number[]) => setVolume(value[0]);

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-zinc-900 border-t border-zinc-800 flex-shrink-0">
      {/* Progress bar — full width, always visible on mobile too */}
      <div className="px-3 pt-2 md:hidden">
        <Slider
          value={[(progress / (duration || 1)) * 100]}
          onValueChange={handleSeek}
          max={100}
          step={1}
          disabled={!currentTrack || !duration}
          className="h-1"
          data-testid="progress-bar-mobile"
        />
        <div className="flex justify-between text-[10px] text-zinc-500 mt-0.5">
          <span>{formatTime(progress)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* Main player row */}
      <div className="h-[56px] md:h-[90px] flex items-center justify-between px-3 md:px-4 w-full">
        {/* Left: track info */}
        <div className="flex items-center gap-2 md:gap-4 min-w-0 w-[45%] md:w-[30%]">
          {currentTrack ? (
            <>
              <img
                src={currentTrack.thumbnail}
                alt={currentTrack.title}
                className="w-10 h-10 md:w-14 md:h-14 rounded flex-shrink-0 object-cover"
              />
              <div className="overflow-hidden hidden xs:block">
                <div className="text-xs md:text-sm text-white font-medium truncate">
                  {currentTrack.title}
                </div>
                <div className="text-[10px] md:text-xs text-zinc-400 truncate">
                  {currentTrack.channelName}
                </div>
              </div>
            </>
          ) : (
            <div className="w-10 h-10 md:w-14 md:h-14 bg-zinc-800 rounded flex-shrink-0" />
          )}
        </div>

        {/* Center: controls (desktop: full controls + progress; mobile: just prev/play/next) */}
        <div className="flex flex-col items-center justify-center flex-1 md:max-w-[722px]">
          <div className="flex items-center gap-4 md:gap-6 md:mb-2">
            <button
              onClick={playPrev}
              className="text-zinc-400 hover:text-white transition-colors disabled:opacity-40"
              disabled={!currentTrack}
              data-testid="btn-prev"
            >
              <SkipBack className="w-4 h-4 md:w-5 md:h-5 fill-current" />
            </button>
            <button
              onClick={togglePlay}
              className="w-8 h-8 md:w-9 md:h-9 flex items-center justify-center bg-white text-black rounded-full hover:scale-105 transition-transform disabled:opacity-40"
              disabled={!currentTrack}
              data-testid="btn-play-pause"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4 fill-current" />
              ) : (
                <Play className="w-4 h-4 fill-current ml-0.5" />
              )}
            </button>
            <button
              onClick={playNext}
              className="text-zinc-400 hover:text-white transition-colors disabled:opacity-40"
              disabled={!currentTrack}
              data-testid="btn-next"
            >
              <SkipForward className="w-4 h-4 md:w-5 md:h-5 fill-current" />
            </button>
          </div>

          {/* Progress bar + time — desktop only */}
          <div className="hidden md:flex items-center gap-2 w-full text-xs text-zinc-400">
            <div className="w-10 text-right">{formatTime(progress)}</div>
            <Slider
              value={[(progress / (duration || 1)) * 100]}
              onValueChange={handleSeek}
              max={100}
              step={1}
              className="flex-1"
              disabled={!currentTrack || !duration}
              data-testid="progress-bar-desktop"
            />
            <div className="w-10">{formatTime(duration)}</div>
          </div>
        </div>

        {/* Right: volume — desktop only */}
        <div className="hidden md:flex w-[30%] justify-end items-center gap-2 pr-2">
          <Volume2 className="w-5 h-5 text-zinc-400" />
          <div className="w-24">
            <Slider
              value={[volume]}
              onValueChange={handleVolume}
              max={100}
              step={1}
              data-testid="volume-slider"
            />
          </div>
        </div>

        {/* Right mobile: track title (small) */}
        <div className="md:hidden flex items-center justify-end w-[15%]">
          {currentTrack && (
            <div className="text-right">
              <div className="text-[10px] text-zinc-400 line-clamp-1 max-w-[60px]">
                {currentTrack.channelName}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
