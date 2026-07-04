import type { Track } from '@workspace/api-client-react/src/generated/api.schemas';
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
    <div className="group relative bg-[#181818] hover:bg-[#282828] transition-colors rounded-md p-4 cursor-pointer">
      <div className="relative mb-4">
        <div className="aspect-square w-full rounded-md overflow-hidden shadow-lg">
          <img src={track.thumbnail} alt={track.title} className="w-full h-full object-cover" />
        </div>
        <button 
          onClick={handlePlayClick}
          className={`absolute bottom-2 right-2 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-black shadow-xl hover:scale-105 transition-all
            ${isCurrentTrack ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0'}
          `}
        >
          {isCurrentTrack && isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-1" />}
        </button>
      </div>
      <div className="text-white font-bold text-base truncate mb-1">{track.title}</div>
      <div className="text-[#a7a7a7] text-sm truncate line-clamp-2">{track.channelName}</div>
    </div>
  );
}