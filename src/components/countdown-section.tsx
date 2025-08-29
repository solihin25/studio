"use client";

import { useState, useEffect } from 'react';
import SectionWrapper from './section-wrapper';
import { AnimatePresence, motion } from 'framer-motion';

interface CountdownSectionProps {
  weddingDate: Date;
}

const CountdownSection = ({ weddingDate }: CountdownSectionProps) => {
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

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const timerComponents = Object.entries(timeLeft);

  return (
    <SectionWrapper id="countdown" className="pb-0">
      <div className="flex justify-around text-center max-w-lg mx-auto">
        {timerComponents.length ? (
          timerComponents.map(([interval, value]) => (
            <div key={interval} className="px-2">
              <AnimatePresence mode="wait">
                <motion.div
                  key={value}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.5 }}
                  className="font-headline text-5xl md:text-6xl text-primary"
                >
                  {String(value).padStart(2, '0')}
                </motion.div>
              </AnimatePresence>
              <div className="text-sm md:text-base text-muted-foreground mt-1">{interval}</div>
            </div>
          ))
        ) : (
          <div className="font-headline text-3xl text-primary">The day is here!</div>
        )}
      </div>
    </SectionWrapper>
  );
};

export default CountdownSection;
