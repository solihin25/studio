"use client";

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Mail } from 'lucide-react';
import Image from 'next/image';

interface HeroSectionProps {
  onOpen: () => void;
}

const HeroSection = ({ onOpen }: HeroSectionProps) => {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background"
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 1.2, ease: "easeInOut" }}
    >
      <Image
        src="https://picsum.photos/1920/1080?random=10"
        alt="Solihin & Salsabila"
        data-ai-hint="wedding floral"
        fill
        className="object-cover"
        quality={80}
        priority
      />
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative z-10 flex flex-col items-center justify-center text-center text-white p-4">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="font-headline text-lg md:text-xl tracking-widest"
        >
          THE WEDDING OF
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="font-headline text-5xl md:text-8xl my-4 text-primary"
        >
          Solihin & Salsabila
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="text-lg md:text-xl mb-8"
        >
          Sabtu, 28 Desember 2024
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
        >
          <Button
            onClick={onOpen}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-full shadow-lg transition-transform hover:scale-105"
          >
            <Mail className="mr-2 h-5 w-5" />
            Buka Undangan
          </Button>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default HeroSection;
