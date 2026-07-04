import type { Track } from '@workspace/api-client-react/src/generated/api.schemas';
import { usePlayer } from '@/context/PlayerContext';
import { Play, Pause } from 'lucide-react';

interface TrackRowProps {
  track: Track;
  queue: Track[];
  index: number;
}

export function TrackRow({ track, queue, index }: TrackRowProps) {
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
      className="group flex items-center px-4 py-2 hover:bg-white/10 rounded-md transition-colors cursor-pointer"
      onClick={handlePlayClick}
    >
      <div className="w-8 text-center text-[#a7a7a7] text-base mr-4 group-hover:hidden">
        {isCurrentTrack && isPlaying ? (
          <img src="https://open.spotifycdn.com/cdn/images/equaliser-animated-green.f93a2ef4.gif" alt="playing" className="w-3.5 h-4 mx-auto" />
        ) : (
          <span className={isCurrentTrack ? 'text-primary' : ''}>{index + 1}</span>
        )}
      </div>
      <div className="w-8 text-center mr-4 hidden group-hover:block">
        {isCurrentTrack && isPlaying ? <Pause className="w-4 h-4 text-white mx-auto fill-current" /> : <Play className="w-4 h-4 text-white mx-auto fill-current" />}
      </div>
      
      <img src={track.thumbnail} alt={track.title} className="w-10 h-10 object-cover rounded mr-4" />
      
      <div className="flex-1 overflow-hidden pr-4">
        <div className={`text-base truncate ${isCurrentTrack ? 'text-primary' : 'text-white'}`}>
          {track.title}
        </div>
        <div className="text-sm text-[#a7a7a7] truncate group-hover:text-white transition-colors">
          {track.channelName}
        </div>
      </div>
      
      {track.duration && (
        <div className="text-sm text-[#a7a7a7] w-12 text-right">
          {track.duration}
        </div>
      )}
    </div>
  );
}