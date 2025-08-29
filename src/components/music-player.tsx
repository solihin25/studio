"use client";

import { useState, type RefObject, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Music, Pause } from 'lucide-react';
import { motion } from 'framer-motion';

interface MusicPlayerProps {
  audioRef: RefObject<HTMLAudioElement>;
}

const MusicPlayer = ({ audioRef }: MusicPlayerProps) => {
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    
    // Set initial state based on audio element's state
    setIsPlaying(!audio.paused);

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);

    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause',handlePause);
    };
  }, [audioRef]);

  const togglePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
    }
  };

  return (
    <motion.div
      className="fixed bottom-6 right-6 z-50"
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ delay: 1, type: 'spring', stiffness: 260, damping: 20 }}
    >
      <Button onClick={togglePlayPause} size="icon" className="rounded-full shadow-lg bg-primary hover:bg-primary/90 text-primary-foreground w-12 h-12">
        {isPlaying ? <Pause className="h-6 w-6" /> : <Music className="h-6 w-6" />}
        <span className="sr-only">{isPlaying ? 'Jeda Musik' : 'Putar Musik'}</span>
        {isPlaying && <div className="absolute inset-0 border-2 border-primary rounded-full animate-ping"></div>}
      </Button>
    </motion.div>
  );
};

export default MusicPlayer;
