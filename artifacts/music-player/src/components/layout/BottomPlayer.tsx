import { usePlayer } from "@/context/PlayerContext";
import { Play, Pause, SkipBack, SkipForward, Volume2 } from "lucide-react";
import { Slider } from "@/components/ui/slider";

export function BottomPlayer() {
  const { currentTrack, isPlaying, progress, duration, volume, togglePlay, playNext, playPrev, seek, setVolume } = usePlayer();

  const formatTime = (seconds: number) => {
    if (!seconds) return "0:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSeek = (value: number[]) => {
    seek(value[0]);
  };

  const handleVolume = (value: number[]) => {
    setVolume(value[0]);
  };

  return (
    <div className="h-[90px] bg-zinc-900 border-t border-zinc-800 flex items-center justify-between px-4 w-full flex-shrink-0 z-50">
      <div className="w-[30%] flex items-center gap-4">
        {currentTrack ? (
          <>
            <img src={currentTrack.thumbnail} alt={currentTrack.title} className="w-14 h-14 rounded-md object-cover" />
            <div className="overflow-hidden">
              <div className="text-sm text-white font-medium truncate hover:underline cursor-pointer">{currentTrack.title}</div>
              <div className="text-xs text-zinc-400 truncate hover:underline cursor-pointer">{currentTrack.channelName}</div>
            </div>
          </>
        ) : (
          <div className="w-14 h-14 bg-zinc-800 rounded-md" />
        )}
      </div>

      <div className="w-[40%] flex flex-col items-center justify-center max-w-[722px]">
        <div className="flex items-center gap-6 mb-2">
          <button onClick={playPrev} className="text-zinc-400 hover:text-white transition-colors disabled:opacity-50" disabled={!currentTrack}>
            <SkipBack className="w-5 h-5 fill-current" />
          </button>
          <button 
            onClick={togglePlay} 
            className="w-8 h-8 flex items-center justify-center bg-white text-black rounded-full hover:scale-105 transition-transform disabled:opacity-50"
            disabled={!currentTrack}
          >
            {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-1" />}
          </button>
          <button onClick={playNext} className="text-zinc-400 hover:text-white transition-colors disabled:opacity-50" disabled={!currentTrack}>
            <SkipForward className="w-5 h-5 fill-current" />
          </button>
        </div>
        <div className="flex items-center gap-2 w-full text-xs text-zinc-400">
          <div className="w-10 text-right">{formatTime(progress)}</div>
          <Slider 
            value={[(progress / (duration || 1)) * 100]} 
            onValueChange={handleSeek} 
            max={100} 
            step={1} 
            className="flex-1"
            disabled={!currentTrack || !duration}
          />
          <div className="w-10">{formatTime(duration)}</div>
        </div>
      </div>

      <div className="w-[30%] flex justify-end items-center gap-2 pr-2">
        <Volume2 className="w-5 h-5 text-zinc-400" />
        <div className="w-24">
          <Slider 
            value={[volume]} 
            onValueChange={handleVolume} 
            max={100} 
            step={1} 
          />
        </div>
      </div>
    </div>
  );
}