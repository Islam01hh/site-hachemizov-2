import { PageHeader } from '@/components/shared/PageHeader';
import { routes } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Clock, Route as RouteIcon, TrendingUp, Mountain, MapPin } from 'lucide-react';
import type { Metadata } from 'next';
import Image from 'next/image';
import placeholderData from '@/lib/placeholder-images.json';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Маршруты',
  description: 'Готовые маршруты для путешествий по Адыгее на 1, 2 или 3 дня. Планируйте свое приключение с нами.',
};


export default function RoutesPage() {
  const { placeholderImages } = placeholderData;

  return (
    <div>
      <PageHeader
        title="Готовые маршруты"
        subtitle="Вдохновляющие идеи для вашего идеального путешествия по Адыгее"
        imageId="routes-page-header"
      />
      <div className="container py-16">
        <div className="max-w-4xl mx-auto space-y-12">
          {routes.map((route, routeIndex) => {
            const routeImage = placeholderImages.find(p => p.id === route.image);
            const imageUrl = routeImage?.imageUrl ?? 'https://picsum.photos/seed/default-route/1200/400';
            const imageHint = routeImage?.imageHint ?? 'landscape';

            return (
            <Card key={route.id} className="overflow-hidden shadow-lg group transition-all duration-300">
              <CardHeader className="p-0 relative h-48">
                  <Image 
                    src={imageUrl}
                    alt={route.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    data-ai-hint={imageHint}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
                  <div className="relative p-6 flex flex-col justify-end h-full">
                    <CardTitle className="font-headline text-3xl text-white">{route.name}</CardTitle>
                    <div className="flex items-center gap-4 text-white/90 pt-2">
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        <span>{route.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Mountain className="h-4 w-4" />
                        <span>{route.type}</span>
                      </div>
                    </div>
                  </div>
              </CardHeader>
              <CardContent className="p-0">
                <Accordion type="single" collapsible defaultValue={routeIndex === 0 ? "item-0" : undefined}>
                  {route.days.map((day, index) => (
                    <AccordionItem key={day.day} value={`item-${index}`} className="border-t">
                      <AccordionTrigger className="px-6 py-4 text-lg font-semibold hover:no-underline data-[state=open]:bg-primary/5">
                        День {day.day}: {day.title}
                      </AccordionTrigger>
                      <AccordionContent className="px-6 pb-6">
                        <p className="text-muted-foreground mb-6">{day.description}</p>
                        <div className="space-y-4">
                            <div className="flex flex-col sm:flex-row sm:items-center sm:gap-6 text-sm">
                               <div className="flex items-center gap-2 text-muted-foreground mb-2 sm:mb-0">
                                    <RouteIcon className="h-4 w-4 text-primary" />
                                    <strong>Расстояние:</strong> {day.distance}
                                </div>
                               <div className={cn(
                                   "flex items-center gap-2 text-muted-foreground",
                                   day.difficulty === 'Сложно' && 'text-destructive',
                                   day.difficulty === 'Средне' && 'text-amber-600'
                                   )}>
                                    <TrendingUp className="h-4 w-4 text-primary" />
                                    <strong>Сложность:</strong> {day.difficulty}
                                </div>
                            </div>
                            <div>
                                <h4 className="font-semibold mb-2 flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" />Основные точки:</h4>
                                <ul className="list-disc list-inside text-muted-foreground space-y-1">
                                    {day.locations.map(loc => <li key={loc}>{loc}</li>)}
                                </ul>
                            </div>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          )})}
        </div>
      </div>
    </div>
  );
}
