"use client";

import { useState, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import HeroSection from '@/components/hero-section';
import EventDetailsSection from '@/components/event-details-section';
import GallerySection from '@/components/gallery-section';
import RsvpSection from '@/components/rsvp-section';
import GiftSection from '@/components/gift-section';
import FooterSection from '@/components/footer-section';
import MusicPlayer from '@/components/music-player';
import Image from 'next/image';
import StickyCountdown from '@/components/sticky-countdown';

export default function Home() {
  const [isInvitationOpened, setIsInvitationOpened] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const handleOpenInvitation = () => {
    setIsInvitationOpened(true);
    // Attempt to play music, will be handled by user gesture
    audioRef.current?.play().catch(error => console.error("Audio play failed until user interaction:", error));
  };
  
  // A placeholder for a romantic music track.
  // In a real project, you would place a music file in the `public` directory.
  const musicSrc = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3";

  return (
    <>
      <AnimatePresence>
        {!isInvitationOpened && (
          <HeroSection onOpen={handleOpenInvitation} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isInvitationOpened && (
          <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.5 }}
            className="flex min-h-screen flex-col items-center bg-background text-foreground pb-24" // Added padding-bottom
          >
            <div className="fixed inset-0 z-0 opacity-10">
                <Image src="https://picsum.photos/1000/1500?random=99" data-ai-hint="rose pattern" alt="background pattern" fill className="object-cover" />
            </div>

            <div className="relative z-10 w-full">
              <div className="text-center p-8 sm:p-16 space-y-4">
                  <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="text-lg"
                  >
                    THE WEDDING OF
                  </motion.p>
                  <motion.h1 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1.0 }}
                    className="font-headline text-5xl md:text-7xl text-primary"
                  >
                    Solihin & Salsabila
                  </motion.h1>
              </div>
              <EventDetailsSection />
              <GallerySection />
              <RsvpSection />
              <GiftSection />
              <FooterSection />
            </div>
            
            <MusicPlayer audioRef={audioRef} />
            <audio ref={audioRef} src={musicSrc} loop preload="auto" />
            <StickyCountdown weddingDate={new Date('2024-12-28T10:00:00')} />
          </motion.main>
        )}
      </AnimatePresence>
    </>
  );
}
