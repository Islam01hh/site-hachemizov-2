import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import type { Destination } from '@/lib/types';
import placeholderData from '@/lib/placeholder-images.json';

interface DestinationCardProps {
  destination: Destination;
}

export function DestinationCard({ destination }: DestinationCardProps) {
  const { placeholderImages } = placeholderData;
  const image = placeholderImages.find(p => p.id === destination.image);
  const imageUrl = image?.imageUrl ?? 'https://picsum.photos/seed/default/600/800';
  const imageHint = image?.imageHint ?? 'landscape';

  return (
    <Card className="overflow-hidden group transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col">
      <div className="relative h-80 w-full">
        <Image
          src={imageUrl}
          alt={destination.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          data-ai-hint={imageHint}
        />
      </div>
      <CardContent className="p-6 flex-grow">
        <h3 className="text-xl font-bold font-headline mb-2">{destination.name}</h3>
        <p className="text-muted-foreground text-sm">{destination.description}</p>
      </CardContent>
      <CardFooter className="p-6 pt-0">
        <Button asChild variant="secondary" className="w-full">
          <Link href={`/destinations/${destination.slug}`}>
            Узнать больше <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
