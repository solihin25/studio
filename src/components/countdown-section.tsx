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

  const timerComponents = Object.keys(timeLeft).map((interval) => {
    const value = timeLeft[interval as keyof typeof timeLeft];
    if (value === undefined) {
      return null;
    }

    return (
        <div key={interval} className="text-center">
            <span className="font-headline text-2xl md:text-3xl text-primary">{String(value).padStart(2, '0')}</span>
            <span className="ml-2 text-sm md:text-base text-muted-foreground">{interval}</span>
        </div>
    );
  });

  return (
    <SectionWrapper id="countdown" className="bg-secondary/50">
      <div className="text-center">
        <h2 className="font-headline text-4xl md:text-5xl mb-8">Moment Bahagia</h2>
        <motion.div 
            className="flex justify-around items-center space-x-2 sm:space-x-4 bg-card p-4 sm:p-6 rounded-full shadow-lg border max-w-lg mx-auto"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
        >
          {timerComponents.length ? timerComponents : <span className="text-xl font-headline text-primary">Waktu telah tiba!</span>}
        </motion.div>
      </div>
    </SectionWrapper>
  );
};

export default CountdownSection;
