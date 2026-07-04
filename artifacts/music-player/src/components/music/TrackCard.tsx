import type { Track } from '@workspace/api-client-react';
import { usePlayer } from '@/context/PlayerContext';
import { Play, Pause } from 'lucide-react';

interface TrackCardProps {
  track: Track;
  queue: Track[];
}

export function TrackCard({ track, queue }: TrackCardProps) {
  const { playTrack, currentTrack, isPlaying, togglePlay } = usePlayer();
  const isCurrentTrack = currentTrack?.videoId === track.videoId;

  const handlePlayClick = () => {
    if (isCurrentTrack) {
      togglePlay();
    } else {
      playTrack(track, queue);
    }
  };

  return (
    <div
      className="group relative bg-[#181818] hover:bg-[#282828] active:bg-[#282828] transition-colors rounded-md p-3 md:p-4 cursor-pointer"
      onClick={handlePlayClick}
      data-testid={`card-track-${track.videoId}`}
    >
      <div className="relative mb-3 md:mb-4">
        <div className="aspect-square w-full rounded-md overflow-hidden shadow-lg">
          <img
            src={track.thumbnail}
            alt={track.title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
        {/* Play button — always visible on mobile (touch), hover on desktop */}
        <button
          onClick={(e) => { e.stopPropagation(); handlePlayClick(); }}
          className={`absolute bottom-2 right-2 w-10 h-10 md:w-12 md:h-12 bg-primary rounded-full flex items-center justify-center text-black shadow-xl transition-all
            md:opacity-0 md:translate-y-2 md:group-hover:opacity-100 md:group-hover:translate-y-0
            ${isCurrentTrack ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}
          `}
          data-testid={`btn-play-${track.videoId}`}
        >
          {isCurrentTrack && isPlaying
            ? <Pause className="w-4 h-4 md:w-6 md:h-6 fill-current" />
            : <Play className="w-4 h-4 md:w-6 md:h-6 fill-current ml-0.5" />
          }
        </button>
      </div>
      <div className="text-white font-bold text-sm md:text-base truncate mb-1">
        {track.title}
      </div>
      <div className="text-[#a7a7a7] text-xs md:text-sm truncate">
        {track.channelName}
      </div>
    </div>
  );
}
