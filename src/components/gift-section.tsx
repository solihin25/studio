"use client";

import SectionWrapper from './section-wrapper';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Gift, Copy, QrCode } from 'lucide-react';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

const GiftSection = () => {
  const { toast } = useToast();

  const accounts = [
    { bank: 'BCA', name: 'Solihin', number: '1234567890' },
    { bank: 'Mandiri', name: 'Salsabila', number: '0987654321' },
  ];

  const handleCopy = (text: string, bank: string) => {
    navigator.clipboard.writeText(text).then(() => {
      toast({
        title: "Berhasil Disalin",
        description: `Nomor rekening ${bank} telah disalin.`,
      });
    }).catch(err => {
      console.error('Failed to copy: ', err);
      toast({
        title: "Gagal Menyalin",
        variant: "destructive"
      });
    });
  };

  return (
    <SectionWrapper id="gift">
      <div className="text-center mb-12">
        <Gift className="w-16 h-16 text-primary mx-auto mb-4" />
        <h2 className="font-headline text-4xl md:text-5xl">Kado Pernikahan</h2>
        <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">Doa restu Anda adalah hadiah terindah bagi kami. Namun, jika Anda ingin memberikan tanda kasih, kami dengan senang hati menerimanya.</p>
      </div>
      <Card className="max-w-2xl mx-auto shadow-lg border-2">
        <CardHeader>
          <CardTitle>Amplop Digital</CardTitle>
          <CardDescription>Anda dapat memberikan hadiah pernikahan melalui transfer ke rekening berikut atau menggunakan QRIS.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {accounts.map(acc => (
            <div key={acc.bank} className="p-4 border rounded-lg bg-background">
              <p className="font-bold text-lg">{acc.bank}</p>
              <p className="text-muted-foreground">{acc.name}</p>
              <div className="flex items-center justify-between mt-2">
                <p className="font-mono text-xl text-primary">{acc.number}</p>
                <Button variant="ghost" size="icon" onClick={() => handleCopy(acc.number, acc.bank)}>
                  <Copy className="h-5 w-5" />
                </Button>
              </div>
            </div>
          ))}
          <Dialog>
            <DialogTrigger asChild>
              <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground" size="lg">
                <QrCode className="mr-2 h-5 w-5" />
                Tampilkan QRIS
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle className="text-center font-headline text-2xl text-primary">Scan QRIS</DialogTitle>
              </DialogHeader>
              <div className="p-4">
                <Image
                  src="https://picsum.photos/400/400"
                  alt="QRIS Code"
                  data-ai-hint="QR code"
                  width={400}
                  height={400}
                  className="rounded-lg mx-auto"
                />
                <p className="text-center mt-4 text-muted-foreground">Mendukung semua aplikasi e-wallet dan mobile banking.</p>
              </div>
            </DialogContent>
          </Dialog>
        </CardContent>
      </Card>
    </SectionWrapper>
  );
};

export default GiftSection;
