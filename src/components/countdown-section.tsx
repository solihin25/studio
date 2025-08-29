"use client";

import { useState, useEffect } from 'react';
import SectionWrapper from './section-wrapper';
import { motion } from 'framer-motion';

const CountdownSection = () => {
  const weddingDate = new Date('2024-12-28T10:00:00');

  const calculateTimeLeft = () => {
    const difference = +weddingDate - +new Date();
    let timeLeft = {};
    if (difference > 0) {
      timeLeft = {
        hari: Math.floor(difference / (1000 * 60 * 60 * 24)),
        jam: Math.floor((difference / (1000 * 60 * 60)) % 24),
        menit: Math.floor((difference / 1000 / 60) % 60),
        detik: Math.floor((difference / 1000) % 60),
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

  const timerComponents = Object.keys(timeLeft).map((interval) => {
    const value = timeLeft[interval as keyof typeof timeLeft];
    if (value === undefined) {
      return null;
    }

    return (
      <div key={interval} className="flex flex-col items-center p-2 sm:p-4 rounded-lg bg-card/50 shadow-md w-20 sm:w-28 border">
        <span className="font-headline text-4xl sm:text-6xl text-primary">{String(value).padStart(2, '0')}</span>
        <span className="text-xs sm:text-sm uppercase tracking-widest text-muted-foreground">{interval}</span>
      </div>
    );
  });

  return (
    <SectionWrapper id="countdown" className="bg-secondary/50">
      <div className="text-center">
        <h2 className="font-headline text-4xl md:text-5xl mb-8">Menuju Hari Bahagia</h2>
        <motion.div 
            className="flex justify-center space-x-2 sm:space-x-4 md:space-x-8"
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
