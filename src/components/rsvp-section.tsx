"use client";

import { useState } from 'react';
import SectionWrapper from './section-wrapper';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useToast } from '@/hooks/use-toast';
import { BookHeart, MessageSquare } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { id } from 'date-fns/locale';
import { AnimatePresence, motion } from 'framer-motion';

// Mock data and type definition
type Comment = {
  id: number;
  name: string;
  message: string;
  attendance: 'Hadir' | 'Tidak Hadir';
  timestamp: Date;
};

const mockComments: Comment[] = [
  { id: 1, name: 'Budi Santoso', message: 'Selamat ya Solihin & Salsabila! Semoga menjadi keluarga yang sakinah, mawadah, warahmah. Aamiin.', attendance: 'Hadir', timestamp: new Date(Date.now() - 1000 * 60 * 5) },
  { id: 2, name: 'Citra Lestari', message: 'Happy wedding! Semoga langgeng sampai kakek nenek.', attendance: 'Hadir', timestamp: new Date(Date.now() - 1000 * 60 * 30) },
];

const formSchema = z.object({
  name: z.string().min(2, { message: 'Nama harus diisi, minimal 2 karakter.' }),
  attendance: z.enum(['Hadir', 'Tidak Hadir'], { required_error: 'Mohon pilih konfirmasi kehadiran.' }),
  message: z.string().min(5, { message: 'Pesan harus diisi, minimal 5 karakter.' }).max(500),
});

const RsvpSection = () => {
  const [comments, setComments] = useState<Comment[]>(mockComments);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      message: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    // TODO: Implement Firebase submission here.
    // For now, we simulate by adding to local state.
    const newComment: Comment = {
      id: Date.now(),
      name: values.name,
      message: values.message,
      attendance: values.attendance,
      timestamp: new Date(),
    };
    setComments([newComment, ...comments]);
    toast({
      title: 'Terima Kasih!',
      description: 'Konfirmasi dan ucapan Anda telah kami terima.',
    });
    form.reset();
  }

  return (
    <SectionWrapper id="rsvp">
       <div className="text-center mb-12">
        <BookHeart className="w-16 h-16 text-primary mx-auto mb-4" />
        <h2 className="font-headline text-4xl md:text-5xl">RSVP & Ucapan</h2>
        <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">Mohon konfirmasi kehadiran Anda dan berikan doa restu untuk kami.</p>
      </div>
      <div className="grid lg:grid-cols-2 gap-12">
        <Card className="shadow-lg border-2">
          <CardHeader>
            <CardTitle>Konfirmasi Kehadiran</CardTitle>
            <CardDescription>Isi form di bawah ini untuk mengkonfirmasi kehadiran Anda.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nama Lengkap</FormLabel>
                      <FormControl>
                        <Input placeholder="Nama Anda" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="attendance"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel>Konfirmasi</FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          className="flex space-x-4"
                        >
                          <FormItem className="flex items-center space-x-2 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="Hadir" />
                            </FormControl>
                            <FormLabel className="font-normal">Hadir</FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-2 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="Tidak Hadir" />
                            </FormControl>
                            <FormLabel className="font-normal">Tidak Hadir</FormLabel>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Ucapan & Doa</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Tulis ucapan dan doa Anda untuk kami..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">Kirim Ucapan</Button>
              </form>
            </Form>
          </CardContent>
        </Card>
        <div className="space-y-4">
            <h3 className="font-headline text-2xl text-center lg:text-left">Buku Tamu ({comments.length})</h3>
            <div className="max-h-[500px] overflow-y-auto space-y-4 pr-3">
              <AnimatePresence initial={false}>
                {comments.map((comment, index) => (
                    <motion.div
                      key={comment.id}
                      layout
                      initial={{ opacity: 0, y: 50, scale: 0.8 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
                      transition={{ type: 'spring', stiffness: 300, damping: 30, delay: index === 0 ? 0.2 : 0 }}
                      className="bg-card p-4 rounded-lg border shadow-sm"
                    >
                      <div className="flex justify-between items-start">
                        <div className="font-bold text-primary">{comment.name}</div>
                        <div className={`text-xs px-2 py-1 rounded-full ${comment.attendance === 'Hadir' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>{comment.attendance}</div>
                      </div>
                      <p className="text-muted-foreground my-2">{comment.message}</p>
                      <div className="text-xs text-muted-foreground/80 text-right">
                        {formatDistanceToNow(comment.timestamp, { addSuffix: true, locale: id })}
                      </div>
                    </motion.div>
                ))}
              </AnimatePresence>
            </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default RsvpSection;
