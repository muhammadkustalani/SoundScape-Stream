import { useState, useCallback } from "react";
import { usePlayer, type RepeatMode } from "@/context/PlayerContext";
import {
  Play, Pause, SkipBack, SkipForward,
  Volume2, ChevronDown, Repeat, Repeat1,
} from "lucide-react";
import { Slider } from "@/components/ui/slider";

function formatTime(seconds: number) {
  if (!seconds || isNaN(seconds)) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function RepeatIcon({ mode }: { mode: RepeatMode }) {
  if (mode === "one") return <Repeat1 className="w-5 h-5" />;
  return <Repeat className="w-5 h-5" />;
}

export function BottomPlayer() {
  const [isExpanded, setIsExpanded] = useState(false);
  const {
    currentTrack, isPlaying, progress, duration, volume, repeatMode,
    togglePlay, playNext, playPrev, seek, setVolume, cycleRepeat,
  } = usePlayer();

  const pct = duration ? (progress / duration) * 100 : 0;

  const handleSeek = useCallback((v: number[]) => seek(v[0]), [seek]);
  const handleVol = useCallback((v: number[]) => setVolume(v[0]), [setVolume]);

  const openExpanded = useCallback(() => {
    if (currentTrack) setIsExpanded(true);
  }, [currentTrack]);

  const repeatColor =
    repeatMode === "none" ? "text-zinc-500 hover:text-zinc-300" : "text-primary";

  return (
    <>
      {/* ─── Mini Player Bar ───────────────────────────────────────────────── */}
      <div className="fixed bottom-[56px] md:bottom-0 left-0 right-0 z-40 bg-zinc-950/95 backdrop-blur-md border-t border-zinc-800/60 select-none">

        {/* Thin progress stripe — always on top */}
        <div className="h-0.5 bg-zinc-800">
          <div
            className="h-full bg-primary transition-all duration-1000 ease-linear"
            style={{ width: `${pct}%` }}
          />
        </div>

        {/* ── Mobile mini bar (clickable to expand) ── */}
        <div
          className="md:hidden flex items-center gap-3 px-3 py-2.5 cursor-pointer"
          onClick={openExpanded}
        >
          {/* Artwork */}
          <div className="w-10 h-10 flex-shrink-0 rounded-lg overflow-hidden bg-zinc-800">
            {currentTrack && (
              <img src={currentTrack.thumbnail} alt={currentTrack.title} className="w-full h-full object-cover" />
            )}
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            {currentTrack ? (
              <>
                <p className="text-white text-sm font-semibold truncate leading-tight">{currentTrack.title}</p>
                <p className="text-zinc-400 text-xs truncate">{currentTrack.channelName}</p>
              </>
            ) : (
              <p className="text-zinc-500 text-sm">Belum ada lagu diputar</p>
            )}
          </div>

          {/* Controls (stop-propagation so they don't open modal) */}
          <div className="flex items-center gap-1 flex-shrink-0" onClick={e => e.stopPropagation()}>
            <button
              onClick={playPrev}
              disabled={!currentTrack}
              className="w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-white disabled:opacity-40 transition-colors"
            >
              <SkipBack className="w-4 h-4 fill-current" />
            </button>
            <button
              onClick={togglePlay}
              disabled={!currentTrack}
              className="w-9 h-9 flex items-center justify-center bg-white text-black rounded-full hover:scale-105 active:scale-95 disabled:opacity-40 transition-transform"
            >
              {isPlaying
                ? <Pause className="w-4 h-4 fill-current" />
                : <Play className="w-4 h-4 fill-current ml-0.5" />}
            </button>
            <button
              onClick={playNext}
              disabled={!currentTrack}
              className="w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-white disabled:opacity-40 transition-colors"
            >
              <SkipForward className="w-4 h-4 fill-current" />
            </button>
          </div>
        </div>

        {/* ── Desktop full bar ── */}
        <div className="hidden md:flex h-[82px] items-center justify-between px-5 w-full">
          {/* Left: track info */}
          <div
            className="flex items-center gap-3 min-w-0 w-[30%] cursor-pointer"
            onClick={openExpanded}
          >
            <div className="w-12 h-12 flex-shrink-0 rounded-lg overflow-hidden bg-zinc-800 shadow-lg">
              {currentTrack && (
                <img src={currentTrack.thumbnail} alt={currentTrack.title} className="w-full h-full object-cover" />
              )}
            </div>
            {currentTrack ? (
              <div className="overflow-hidden">
                <p className="text-white text-sm font-semibold truncate hover:underline">{currentTrack.title}</p>
                <p className="text-zinc-400 text-xs truncate">{currentTrack.channelName}</p>
              </div>
            ) : (
              <p className="text-zinc-500 text-sm">Belum ada lagu diputar</p>
            )}
          </div>

          {/* Center: controls + progress */}
          <div className="flex flex-col items-center justify-center gap-2 flex-1 max-w-[520px]">
            <div className="flex items-center gap-5">
              <button onClick={cycleRepeat} className={`transition-colors ${repeatColor}`} title="Ulangi">
                <RepeatIcon mode={repeatMode} />
              </button>
              <button onClick={playPrev} disabled={!currentTrack} className="text-zinc-400 hover:text-white disabled:opacity-40 transition-colors">
                <SkipBack className="w-5 h-5 fill-current" />
              </button>
              <button
                onClick={togglePlay}
                disabled={!currentTrack}
                className="w-9 h-9 flex items-center justify-center bg-white text-black rounded-full hover:scale-110 active:scale-95 disabled:opacity-40 transition-transform"
              >
                {isPlaying
                  ? <Pause className="w-4 h-4 fill-current" />
                  : <Play className="w-4 h-4 fill-current ml-0.5" />}
              </button>
              <button onClick={playNext} disabled={!currentTrack} className="text-zinc-400 hover:text-white disabled:opacity-40 transition-colors">
                <SkipForward className="w-5 h-5 fill-current" />
              </button>
            </div>
            <div className="flex items-center gap-2 w-full text-xs text-zinc-500">
              <span className="w-10 text-right tabular-nums">{formatTime(progress)}</span>
              <Slider
                value={[pct]}
                onValueChange={handleSeek}
                max={100}
                step={0.1}
                disabled={!currentTrack || !duration}
                className="flex-1"
              />
              <span className="w-10 tabular-nums">{formatTime(duration)}</span>
            </div>
          </div>

          {/* Right: volume */}
          <div className="w-[30%] flex justify-end items-center gap-2 pr-2">
            <Volume2 className="w-4 h-4 text-zinc-500 flex-shrink-0" />
            <div className="w-24">
              <Slider value={[volume]} onValueChange={handleVol} max={100} step={1} />
            </div>
          </div>
        </div>
      </div>

      {/* ─── Full-Screen Modal Player ──────────────────────────────────────── */}
      <div
        className={`fixed inset-0 z-50 flex flex-col transition-transform duration-350 ease-in-out will-change-transform ${
          isExpanded ? "translate-y-0" : "translate-y-full"
        }`}
        style={{
          background: "linear-gradient(180deg, #1c1c2e 0%, #0f0f18 40%, #000 100%)",
        }}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between px-5 pt-safe pt-4 pb-2 flex-shrink-0">
          <button
            onClick={() => setIsExpanded(false)}
            className="w-10 h-10 flex items-center justify-center text-zinc-400 hover:text-white transition-colors rounded-full hover:bg-white/10 active:bg-white/20"
          >
            <ChevronDown className="w-6 h-6" />
          </button>
          <div className="text-center">
            <p className="text-zinc-400 text-xs font-semibold uppercase tracking-widest">Sedang Diputar</p>
            {currentTrack && (
              <p className="text-white text-sm font-bold truncate max-w-[200px]">{currentTrack.channelName}</p>
            )}
          </div>
          <div className="w-10" />
        </div>

        {/* Artwork */}
        <div className="flex-1 flex items-center justify-center px-8 py-4">
          <div
            className={`w-full max-w-[340px] aspect-square rounded-2xl overflow-hidden shadow-2xl transition-transform duration-500 ${
              isPlaying ? "scale-100" : "scale-95"
            }`}
            style={{ boxShadow: "0 30px 80px rgba(0,0,0,0.8)" }}
          >
            {currentTrack ? (
              <img
                src={currentTrack.thumbnail}
                alt={currentTrack.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-zinc-800 flex items-center justify-center">
                <span className="text-zinc-600 text-6xl">♪</span>
              </div>
            )}
          </div>
        </div>

        {/* Info + Controls */}
        <div className="flex-shrink-0 px-6 pb-safe pb-8 space-y-6">
          {/* Track info */}
          <div>
            <h2 className="text-white text-xl font-bold truncate leading-tight">
              {currentTrack?.title ?? "Pilih lagu untuk diputar"}
            </h2>
            <p className="text-zinc-400 text-base truncate mt-0.5">
              {currentTrack?.channelName ?? ""}
            </p>
          </div>

          {/* Progress bar */}
          <div className="space-y-1">
            <Slider
              value={[pct]}
              onValueChange={handleSeek}
              max={100}
              step={0.1}
              disabled={!currentTrack || !duration}
              className="w-full"
            />
            <div className="flex justify-between text-zinc-500 text-xs tabular-nums">
              <span>{formatTime(progress)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Main controls */}
          <div className="flex items-center justify-between">
            {/* Repeat */}
            <button
              onClick={cycleRepeat}
              className={`w-11 h-11 flex items-center justify-center rounded-full transition-all duration-200 active:scale-90 ${repeatColor}`}
              title="Ulangi"
            >
              <RepeatIcon mode={repeatMode} />
            </button>

            {/* Prev */}
            <button
              onClick={playPrev}
              disabled={!currentTrack}
              className="w-12 h-12 flex items-center justify-center text-white disabled:opacity-40 hover:scale-110 active:scale-90 transition-transform"
            >
              <SkipBack className="w-7 h-7 fill-current" />
            </button>

            {/* Play/Pause */}
            <button
              onClick={togglePlay}
              disabled={!currentTrack}
              className="w-16 h-16 flex items-center justify-center bg-white text-black rounded-full hover:scale-110 active:scale-95 disabled:opacity-40 transition-transform shadow-xl"
            >
              {isPlaying
                ? <Pause className="w-7 h-7 fill-current" />
                : <Play className="w-7 h-7 fill-current ml-1" />}
            </button>

            {/* Next */}
            <button
              onClick={playNext}
              disabled={!currentTrack}
              className="w-12 h-12 flex items-center justify-center text-white disabled:opacity-40 hover:scale-110 active:scale-90 transition-transform"
            >
              <SkipForward className="w-7 h-7 fill-current" />
            </button>

            {/* Volume (desktop) / placeholder (mobile) */}
            <div className="hidden md:flex items-center gap-2 w-28">
              <Volume2 className="w-4 h-4 text-zinc-500" />
              <Slider value={[volume]} onValueChange={handleVol} max={100} step={1} className="flex-1" />
            </div>
            <div className="md:hidden w-11 h-11" />
          </div>

          {/* Repeat label */}
          <div className="flex justify-center">
            {repeatMode !== "none" && (
              <span className="text-primary text-xs font-semibold">
                {repeatMode === "all" ? "Ulangi Semua" : "Ulangi Sekali"}
              </span>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
