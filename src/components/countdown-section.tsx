"use client";

import { useState, useEffect } from 'react';
import SectionWrapper from './section-wrapper';
import { motion, AnimatePresence } from 'framer-motion';
import { Separator } from '@/components/ui/separator';

const CountdownSection = () => {
  const weddingDate = new Date('2024-12-28T10:00:00');

  const calculateTimeLeft = () => {
    const difference = +weddingDate - +new Date();
    let timeLeft = {};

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
    // Set initial time on client mount to avoid hydration mismatch
    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const timerComponents = Object.keys(timeLeft).map((interval, index) => {
    const value = timeLeft[interval as keyof typeof timeLeft];
    if (value === undefined) {
      return null;
    }
    const paddedValue = String(value).padStart(2, '0');

    return (
        <div key={interval} className="flex flex-col items-center">
            <div className="relative h-24 w-24 sm:h-32 sm:w-32 flex items-center justify-center overflow-hidden">
                <AnimatePresence mode="popLayout">
                    <motion.span
                        key={paddedValue}
                        initial={{ y: '100%' }}
                        animate={{ y: '0%' }}
                        exit={{ y: '-100%' }}
                        transition={{ ease: 'circOut', duration: 0.5 }}
                        className="absolute font-headline text-6xl sm:text-7xl text-primary"
                    >
                        {paddedValue}
                    </motion.span>
                </AnimatePresence>
            </div>
            <span className="text-sm sm:text-base uppercase tracking-widest text-muted-foreground">{interval}</span>
        </div>
    );
  });

  return (
    <SectionWrapper id="countdown" className="bg-secondary/50">
      <div className="text-center">
        <h2 className="font-headline text-4xl md:text-5xl mb-8">Menuju Hari Bahagia</h2>
        <motion.div 
            className="flex justify-center items-start space-x-2 sm:space-x-4 md:space-x-8 bg-card/50 p-6 sm:p-8 rounded-xl shadow-lg border"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
        >
          {timerComponents.length ? timerComponents : <span className="text-2xl font-headline text-primary">Waktu telah tiba!</span>}
        </motion.div>
      </div>
    </SectionWrapper>
  );
};

export default CountdownSection;
