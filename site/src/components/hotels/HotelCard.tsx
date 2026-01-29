'use client';

import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Star, ArrowRight, MessageSquare } from 'lucide-react';
import type { Hotel } from '@/lib/types';
import placeholderData from '@/lib/placeholder-images.json';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { BookingForm } from './BookingForm';
import { useState } from 'react';

interface HotelCardProps {
  hotel: Hotel;
}

function renderStars(rating: number) {
  const stars = [];
  for (let i = 0; i < 5; i++) {
    stars.push(
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < rating ? 'text-amber-400 fill-amber-400' : 'text-gray-300'
        }`}
      />
    );
  }
  return stars;
}

export function HotelCard({ hotel }: HotelCardProps) {
  const [isDialogOpen, setDialogOpen] = useState(false);
  const { placeholderImages } = placeholderData;
  const image = placeholderImages.find((p) => p.id === hotel.image);
  const imageUrl = image?.imageUrl ?? 'https://picsum.photos/seed/default-hotel/600/400';
  const imageHint = image?.imageHint ?? 'hotel exterior';

  return (
    <Dialog open={isDialogOpen} onOpenChange={setDialogOpen}>
    <Card className="overflow-hidden group transition-all duration-300 hover:shadow-xl flex flex-col">
      <CardHeader className="p-0">
        <div className="relative h-60 w-full">
            <Image
            src={imageUrl}
            alt={hotel.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            data-ai-hint={imageHint}
            />
        </div>
      </CardHeader>
      <CardContent className="p-6 flex-grow flex flex-col">
        <CardTitle className="text-xl font-bold font-headline mb-2">{hotel.name}</CardTitle>
        <div className="flex justify-between items-center mb-3 text-sm">
            <div className="flex items-center gap-1" title={`Рейтинг: ${hotel.rating} из 5`}>
                {renderStars(hotel.rating)}
            </div>
            <div className="font-semibold text-base">
                от {new Intl.NumberFormat('ru-RU').format(hotel.priceFrom)} ₽ / ночь
            </div>
        </div>
        <p className="text-muted-foreground text-sm mb-4 flex-grow">{hotel.description}</p>
        
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="item-1">
            <AccordionTrigger className="text-sm font-semibold p-0 hover:no-underline">
                <div className="flex items-center gap-2">
                    <MessageSquare className="h-4 w-4" />
                    <span>Отзывы ({hotel.reviews.length})</span>
                </div>
            </AccordionTrigger>
            <AccordionContent className="pt-4 px-1 pb-0">
              <div className="space-y-4">
                {hotel.reviews.map((review, index) => (
                  <div key={index} className="text-sm border-l-2 border-primary pl-3">
                    <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold">{review.author}</span>
                        <div className="flex">{renderStars(review.rating)}</div>
                    </div>
                    <p className="text-muted-foreground italic">"{review.text}"</p>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
      <CardFooter className="p-6 pt-4 mt-auto">
        <DialogTrigger asChild>
          <Button variant="default" className="w-full">
            Забронировать <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </DialogTrigger>
      </CardFooter>
    </Card>

    <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl">Бронирование: {hotel.name}</DialogTitle>
          <DialogDescription>
            Заполните форму, чтобы отправить заявку. Мы свяжемся с вами для подтверждения.
          </DialogDescription>
        </DialogHeader>
        <BookingForm hotelName={hotel.name} hotelId={hotel.id} onBookingSuccess={() => setDialogOpen(false)} />
      </DialogContent>

    </Dialog>
  );
}
