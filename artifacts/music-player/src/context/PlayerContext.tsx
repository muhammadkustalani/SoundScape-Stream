import React, { createContext, useContext, useEffect, useState, useRef, useCallback } from 'react';
import type { Track } from '@workspace/api-client-react';

export type RepeatMode = 'none' | 'all' | 'one';

interface PlayerContextType {
  currentTrack: Track | null;
  isPlaying: boolean;
  progress: number;
  duration: number;
  volume: number;
  repeatMode: RepeatMode;
  queue: Track[];
  playTrack: (track: Track, queue?: Track[]) => void;
  togglePlay: () => void;
  seek: (pct: number) => void;
  setVolume: (vol: number) => void;
  playNext: () => void;
  playPrev: () => void;
  cycleRepeat: () => void;
}

const PlayerContext = createContext<PlayerContextType | null>(null);

export const usePlayer = () => {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error('usePlayer must be used within PlayerProvider');
  return ctx;
};

export const PlayerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(70);
  const [queue, setQueue] = useState<Track[]>([]);
  const [repeatMode, setRepeatModeState] = useState<RepeatMode>('none');

  const playerRef = useRef<YT.Player | null>(null);
  const intervalRef = useRef<number | null>(null);
  const repeatModeRef = useRef<RepeatMode>('none');

  // Keep ref in sync
  useEffect(() => {
    repeatModeRef.current = repeatMode;
  }, [repeatMode]);

  const cycleRepeat = useCallback(() => {
    setRepeatModeState(prev => {
      const next: RepeatMode = prev === 'none' ? 'all' : prev === 'all' ? 'one' : 'none';
      repeatModeRef.current = next;
      return next;
    });
  }, []);

  // playTrack is defined before being used in playNext
  const playTrack = useCallback((track: Track, newQueue?: Track[]) => {
    setCurrentTrack(track);
    if (newQueue) setQueue(newQueue);
    if (playerRef.current && typeof playerRef.current.playVideo === 'function') {
      playerRef.current.loadVideoById(track.videoId);
      playerRef.current.playVideo();
      setIsPlaying(true);
      setProgress(0);
    }
  }, []);

  const playNext = useCallback(() => {
    if (!currentTrack || queue.length === 0) return;
    const idx = queue.findIndex(t => t.videoId === currentTrack.videoId);
    if (idx >= 0 && idx < queue.length - 1) {
      playTrack(queue[idx + 1]);
    } else if (repeatModeRef.current === 'all' && queue.length > 0) {
      playTrack(queue[0]);
    }
  }, [currentTrack, queue, playTrack]);

  const playNextRef = useRef(playNext);
  playNextRef.current = playNext;

  const playPrev = useCallback(() => {
    if (!currentTrack || queue.length === 0) return;
    const idx = queue.findIndex(t => t.videoId === currentTrack.videoId);
    if (idx > 0) {
      playTrack(queue[idx - 1]);
    } else if (playerRef.current) {
      playerRef.current.seekTo(0, true);
    }
  }, [currentTrack, queue, playTrack]);

  useEffect(() => {
    const initPlayer = () => {
      playerRef.current = new window.YT.Player('yt-player', {
        height: '1',
        width: '1',
        videoId: '',
        playerVars: { autoplay: 0, controls: 0, disablekb: 1, fs: 0, playsinline: 1 },
        events: {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          onReady: (e: any) => { e.target.setVolume(volume); },
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          onStateChange: (e: any) => {
            if (e.data === window.YT.PlayerState.PLAYING) {
              setIsPlaying(true);
              setDuration(e.target.getDuration());
            } else if (e.data === window.YT.PlayerState.PAUSED) {
              setIsPlaying(false);
            } else if (e.data === window.YT.PlayerState.ENDED) {
              const mode = repeatModeRef.current;
              if (mode === 'one') {
                e.target.seekTo(0, true);
                e.target.playVideo();
              } else {
                playNextRef.current();
              }
            }
          },
        },
      });
    };

    if (window.YT && window.YT.Player) {
      initPlayer();
    } else {
      window.onYouTubeIframeAPIReady = initPlayer;
    }

    return () => { playerRef.current?.destroy(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = window.setInterval(() => {
        if (playerRef.current && typeof playerRef.current.getCurrentTime === 'function') {
          setProgress(playerRef.current.getCurrentTime());
        }
      }, 1000);
    } else if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
    }
    return () => { if (intervalRef.current !== null) clearInterval(intervalRef.current); };
  }, [isPlaying]);

  const togglePlay = useCallback(() => {
    if (!playerRef.current || !currentTrack) return;
    if (isPlaying) {
      playerRef.current.pauseVideo();
    } else {
      playerRef.current.playVideo();
    }
  }, [isPlaying, currentTrack]);

  const seek = useCallback((pct: number) => {
    if (!playerRef.current || !duration) return;
    const seekTime = (pct / 100) * duration;
    playerRef.current.seekTo(seekTime, true);
    setProgress(seekTime);
  }, [duration]);

  const setVolume = useCallback((vol: number) => {
    setVolumeState(vol);
    if (playerRef.current && typeof playerRef.current.setVolume === 'function') {
      playerRef.current.setVolume(vol);
    }
  }, []);

  return (
    <PlayerContext.Provider value={{
      currentTrack, isPlaying, progress, duration, volume, repeatMode, queue,
      playTrack, togglePlay, seek, setVolume, playNext, playPrev, cycleRepeat,
    }}>
      {children}
      <div id="yt-player" style={{ position: 'fixed', bottom: '-9999px', opacity: 0, pointerEvents: 'none', width: '1px', height: '1px' }} />
    </PlayerContext.Provider>
  );
};
