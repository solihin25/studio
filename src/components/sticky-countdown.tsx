"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarClock } from 'lucide-react';

interface StickyCountdownProps {
  weddingDate: Date;
}

const StickyCountdown = ({ weddingDate }: StickyCountdownProps) => {
  const calculateTimeLeft = () => {
    const difference = +weddingDate - +new Date();
    let timeLeft: { [key: string]: number } = {};

    if (difference > 0) {
      timeLeft = {
        Hari: Math.floor(difference / (1000 * 60 * 60 * 24)),
        Jam: Math.floor((difference / (1000 * 60 * 60)) % 24),
        Menit: Math.floor((difference / 1000 / 60) % 60),
        Detik: Math.floor((difference / 1000) % 60),
      };
    }
    return timeLeft;
  };
  
  const [timeLeft, setTimeLeft] = useState<{ [key: string]: number }>({});
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    // Set initial time on client mount to avoid hydration mismatch
    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const timerComponents = Object.entries(timeLeft);

  if (!isClient || timerComponents.length === 0) {
    return null; // Don't render on server or when time is up
  }

  return (
    <motion.div
      className="fixed bottom-0 left-0 right-0 z-40 p-2"
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 30, delay: 1 }}
    >
      <div className="container mx-auto max-w-lg">
        <div className="bg-card/90 backdrop-blur-sm border-2 border-primary/50 rounded-full shadow-2xl p-3 flex items-center justify-around text-center">
            <CalendarClock className="w-8 h-8 text-primary/80 hidden sm:block" />
            {timerComponents.map(([interval, value]) => (
                <div key={interval} className="flex flex-col items-center justify-center w-16">
                    <AnimatePresence mode="wait">
                        <motion.span
                            key={value}
                            initial={{ y: -10, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: 10, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="font-headline text-2xl md:text-3xl text-primary"
                        >
                            {String(value).padStart(2, '0')}
                        </motion.span>
                    </AnimatePresence>
                    <span className="text-xs text-muted-foreground">{interval}</span>
                </div>
            ))}
        </div>
      </div>
    </motion.div>
  );
};

export default StickyCountdown;
