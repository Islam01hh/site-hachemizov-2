import { notFound } from 'next/navigation';
import Image from 'next/image';
import { destinations } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, Calendar, Compass, Lightbulb, CheckCircle } from 'lucide-react';
import placeholderData from '@/lib/placeholder-images.json';
import type { Metadata, ResolvingMetadata } from 'next';

type Props = {
  params: { slug: string }
}

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const destination = destinations.find((d) => d.slug === params.slug);

  if (!destination) {
    return {
      title: 'Место не найдено'
    }
  }
 
  return {
    title: destination.name,
    description: destination.description,
  }
}

export async function generateStaticParams() {
  return destinations.map((destination) => ({
    slug: destination.slug,
  }));
}

export default function DestinationDetailPage({ params }: { params: { slug:string } }) {
  const destination = destinations.find((d) => d.slug === params.slug);

  if (!destination) {
    notFound();
  }

  const { placeholderImages } = placeholderData;
  const image = placeholderImages.find(p => p.id === destination.image);
  const imageUrl = image?.imageUrl ?? 'https://picsum.photos/seed/default/1200/800';
  const imageHint = image?.imageHint ?? 'landscape';

  return (
    <div className="bg-background">
      <div className="container py-12 md:py-20">
        <div className="mb-8">
            <h1 className="text-4xl md:text-6xl font-extrabold font-headline tracking-tight text-center">{destination.name}</h1>
            <p className="mt-4 max-w-3xl mx-auto text-center text-lg text-muted-foreground">{destination.description}</p>
        </div>

        <div className="relative h-[300px] md:h-[500px] w-full rounded-lg overflow-hidden shadow-lg mb-12">
            <Image
                src={imageUrl}
                alt={destination.name}
                fill
                priority
                className="object-cover"
                data-ai-hint={imageHint}
            />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl">Описание</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4 text-muted-foreground">
                       {destination.longDescription.map((paragraph, index) => (
                           <p key={index}>{paragraph}</p>
                       ))}
                    </CardContent>
                </Card>

                 <Card className="mt-8">
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl flex items-center gap-2">
                            <Lightbulb className="text-primary" />
                            Советы путешественникам
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-3">
                           {destination.tips.map((tip, index) => (
                                <li key={index} className="flex items-start gap-3">
                                    <CheckCircle className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                                    <span className="text-muted-foreground">{tip}</span>
                                </li>
                           ))}
                        </ul>
                    </CardContent>
                </Card>
            </div>
            
            <div className="lg:col-span-1">
                <Card className="sticky top-24">
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl">Информация</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="flex items-start gap-4">
                            <Compass className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                            <div>
                                <h4 className="font-semibold">Как добраться</h4>
                                <p className="text-sm text-muted-foreground">{destination.howToGetThere}</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <Calendar className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                            <div>
                                <h4 className="font-semibold">Лучшее время</h4>
                                <p className="text-sm text-muted-foreground">{destination.bestTime}</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <MapPin className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                            <div>
                                <h4 className="font-semibold">GPS координаты</h4>
                                <p className="text-sm text-muted-foreground font-code">{destination.coordinates}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>

      </div>
    </div>
  );
}
