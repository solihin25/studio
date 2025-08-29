"use client";

import SectionWrapper from './section-wrapper';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Calendar, Clock, PartyPopper } from 'lucide-react';
import { motion } from 'framer-motion';

const EventDetailsSection = () => {
  const events = [
    {
      title: "Akad Nikah",
      date: "Sabtu, 28 Desember 2024",
      time: "10:00 - 11:00 WIB",
      venue: "Masjid Istiqlal",
      address: "Jl. Taman Wijaya Kusuma, Ps. Baru, Sawah Besar, Jakarta Pusat",
      mapLink: "https://maps.app.goo.gl/uK5v3d7YjZqXwE9f8" 
    },
    {
      title: "Resepsi",
      date: "Sabtu, 28 Desember 2024",
      time: "19:00 - 21:00 WIB",
      venue: "Grand Ballroom Hotel Indonesia Kempinski",
      address: "Jl. M.H. Thamrin No.1, Menteng, Jakarta Pusat",
      mapLink: "https://maps.app.goo.gl/g25kG8pCVoFscgBe6"
    }
  ];

  return (
    <SectionWrapper id="event-details">
      <div className="text-center mb-12">
        <PartyPopper className="w-16 h-16 text-primary mx-auto mb-4" />
        <h2 className="font-headline text-4xl md:text-5xl">Detail Acara</h2>
        <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">Dengan hormat kami mengundang Bapak/Ibu/Saudara/i untuk hadir di acara pernikahan kami.</p>
      </div>
      <div className="grid md:grid-cols-2 gap-8">
        {events.map((event, index) => (
          <motion.div
            key={event.title}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
          >
            <Card className="text-center shadow-lg overflow-hidden border-2 h-full flex flex-col">
              <CardHeader>
                <CardTitle className="font-headline text-3xl text-primary">{event.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 flex-grow flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-center space-x-2">
                    <Calendar className="w-5 h-5 text-primary" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center justify-center space-x-2 mt-2">
                    <Clock className="w-5 h-5 text-primary" />
                    <span>{event.time}</span>
                  </div>
                  <div className="font-bold mt-6 text-lg">{event.venue}</div>
                  <p className="text-muted-foreground px-4">{event.address}</p>
                </div>
                <Button asChild variant="outline" className="mt-6 w-fit mx-auto bg-transparent">
                  <a href={event.mapLink} target="_blank" rel="noopener noreferrer">
                    <MapPin className="mr-2 h-4 w-4" />
                    Lihat Peta
                  </a>
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
};
export default EventDetailsSection;
