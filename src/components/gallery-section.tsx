"use client";

import SectionWrapper from './section-wrapper';
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Image from 'next/image';
import { Camera } from 'lucide-react';

const GallerySection = () => {
  const images = Array.from({ length: 6 }).map((_, i) => ({
    src: `https://picsum.photos/600/400?random=${i + 1}`,
    alt: `Foto pre-wedding ${i + 1}`
  }));

  return (
    <SectionWrapper id="gallery" className="bg-secondary/50">
      <div className="text-center mb-12">
        <Camera className="w-16 h-16 text-primary mx-auto mb-4" />
        <h2 className="font-headline text-4xl md:text-5xl">Galeri Cinta Kami</h2>
        <p className="mt-2 text-muted-foreground">Momen-momen bahagia yang tak terlupakan.</p>
      </div>
      <Carousel className="w-full" opts={{ loop: true, align: "start" }}>
        <CarouselContent className="-ml-4">
          {images.map((image, index) => (
            <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
              <div className="p-1">
                <Card className="overflow-hidden shadow-lg border-2">
                  <CardContent className="flex aspect-[3/2] items-center justify-center p-0">
                     <Image
                        src={image.src}
                        alt={image.alt}
                        data-ai-hint="wedding couple"
                        width={600}
                        height={400}
                        className="w-full h-full object-cover transition-transform duration-500 ease-in-out hover:scale-110"
                      />
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden sm:flex ml-12" />
        <CarouselNext className="hidden sm:flex mr-12" />
      </Carousel>
    </SectionWrapper>
  );
};

export default GallerySection;
