import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music2 } from 'lucide-react';
import { TRACKS } from './constants';

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [progress, setProgress] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const track = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(e => console.log('Playback blocked', e));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleTrackEnd = () => {
    nextTrack();
  };

  const nextTrack = () => {
    setCurrentTrackIndex(prev => (prev + 1) % TRACKS.length);
  };

  const prevTrack = () => {
    setCurrentTrackIndex(prev => (prev - 1 + TRACKS.length) % TRACKS.length);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="w-full flex items-center justify-between gap-12 font-mono">
      <audio
        ref={audioRef}
        src={track.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnd}
      />

      {/* Left: Track Info */}
      <div className="flex items-center gap-4 min-w-[300px]">
        <div className="w-14 h-14 bg-neon-magenta flex-shrink-0 flex items-center justify-center font-black text-black text-xs shadow-[0_0_15px_rgba(255,0,255,0.4)]">
          <img 
            src={track.coverUrl} 
            alt={track.title} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="overflow-hidden">
          <p className="text-sm font-black text-white truncate">{track.title.toUpperCase()}</p>
          <p className="text-[10px] opacity-50 uppercase tracking-widest truncate">{track.artist} - UNIT_7</p>
        </div>
      </div>
      
      {/* Center: Controls & Progress */}
      <div className="flex-1 flex flex-col items-center gap-2 max-w-xl">
        <div className="flex items-center gap-12">
          <button 
            onClick={prevTrack}
            className="text-[10px] font-black opacity-40 hover:opacity-100 hover:text-neon-green transition-all uppercase tracking-widest"
          >
            PREV
          </button>
          
          <button 
            onClick={togglePlay}
            className="w-12 h-12 rounded-full border border-neon-green flex items-center justify-center hover:bg-neon-green hover:text-black transition-all shadow-[0_0_10px_rgba(0,255,65,0.2)]"
          >
            {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className="ml-1" />}
          </button>

          <button 
            onClick={nextTrack}
            className="text-[10px] font-black opacity-40 hover:opacity-100 hover:text-neon-green transition-all uppercase tracking-widest"
          >
            NEXT
          </button>
        </div>

        <div className="w-full flex items-center gap-4 text-[10px] font-bold">
          <span className="opacity-40">{Math.floor(audioRef.current?.currentTime || 0).toString().padStart(2, '0')}:{Math.floor((audioRef.current?.currentTime || 0) % 60).toString().padStart(2, '0')}</span>
          <div className="flex-1 h-1 bg-white/10 relative overflow-hidden">
            <motion.div 
              className="absolute left-0 top-0 h-full bg-neon-green shadow-[0_0_10px_rgba(0,255,65,0.8)]"
              animate={{ width: `${progress}%` }}
              style={{ backgroundColor: 'var(--color-neon-green)' }}
            />
          </div>
          <span className="opacity-40">04:20</span>
        </div>
      </div>

      {/* Right: Volume */}
      <div className="flex justify-end items-center gap-4 min-w-[200px]">
        <span className="text-[10px] opacity-40 font-black tracking-widest">VOLUME</span>
        <div className="w-24 h-1 bg-white/10 relative cursor-pointer group">
          <input 
            type="range" 
            min="0" 
            max="1" 
            step="0.01" 
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          />
          <div 
            className="absolute left-0 top-0 h-full bg-white transition-all"
            style={{ width: `${volume * 100}%` }}
          />
        </div>
        <span className="text-xs font-black w-8">{(volume * 100).toFixed(0)}%</span>
      </div>
    </div>
  );
};
