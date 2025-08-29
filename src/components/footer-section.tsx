"use client";

import SectionWrapper from './section-wrapper';
import { Button } from '@/components/ui/button';
import { Share2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useEffect, useState } from 'react';

const FooterSection = () => {
  const { toast } = useToast();
  const [shareUrl, setShareUrl] = useState('');

  useEffect(() => {
    // Ensure window is defined (runs on client)
    if (typeof window !== 'undefined') {
      setShareUrl(window.location.href);
    }
  }, []);

  const shareText = `Saya mengundang Anda ke pernikahan Solihin & Salsabila. Lihat undangannya di sini: ${shareUrl}`;

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      toast({
        title: "Link Disalin!",
        description: "Link undangan telah disalin ke clipboard.",
      });
    } catch (err) {
      console.error('Failed to copy: ', err);
      toast({
        title: "Gagal Menyalin",
        description: "Gagal menyalin link undangan.",
        variant: "destructive",
      });
    }
  };
  
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Undangan Pernikahan Solihin & Salsabila',
          text: shareText,
          url: shareUrl,
        });
      } catch (error) {
        // Fallback to clipboard if share is cancelled or fails
        if ((error as DOMException)?.name === 'AbortError') {
          // User cancelled the share sheet
          console.log('Share cancelled');
        } else {
          // Other errors, including NotAllowedError
          console.error('Error sharing:', error);
          await copyToClipboard();
        }
      }
    } else {
      // Fallback for desktop or browsers that don't support Web Share API
      await copyToClipboard();
    }
  };

  return (
    <SectionWrapper id="thank-you" className="bg-secondary/50 text-center">
      <p className="text-lg text-muted-foreground mb-4 max-w-3xl mx-auto">Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu kepada kami.</p>
      <h3 className="font-headline text-4xl text-primary mb-2">Terima Kasih</h3>
      <p className="font-headline text-5xl mb-8">Solihin & Salsabila</p>
      <Button onClick={handleShare} size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full shadow-lg">
        <Share2 className="mr-2 h-5 w-5" />
        Bagikan Undangan
      </Button>
    </SectionWrapper>
  );
};

export default FooterSection;
