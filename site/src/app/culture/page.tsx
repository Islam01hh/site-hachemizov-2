import type { Metadata } from 'next';
import Image from 'next/image';
import { PageHeader } from '@/components/shared/PageHeader';
import { cultureTopics } from '@/lib/data';
import placeholderData from '@/lib/placeholder-images.json';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export const metadata: Metadata = {
  title: 'Культура Адыгов',
  description: 'Погрузитесь в богатую культуру адыгского народа: традиции, обычаи, кухня и искусство.',
};

export default function CulturePage() {
  const { placeholderImages } = placeholderData;

  return (
    <div>
      <PageHeader
        title="Культура Адыгов"
        subtitle="Традиции, быт и душа народа"
        imageId="culture-page-header"
      />
      <div className="container py-16">
        <div className="max-w-4xl mx-auto text-center mb-12">
            <p className="text-lg text-muted-foreground">
                Адыги (черкесы) — один из древнейших народов Кавказа с уникальной и богатой культурой, которая формировалась на протяжении тысячелетий. Гостеприимство, уважение к старшим, мужество и честь — вот столпы, на которых держится их мировоззрение.
            </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="w-full space-y-6">
            {cultureTopics.map((topic) => {
              const topicImage = placeholderImages.find(p => p.id === topic.image);
              const imageUrl = topicImage?.imageUrl ?? `https://picsum.photos/seed/${topic.id}/600/400`;
              const imageHint = topicImage?.imageHint ?? 'culture';
              
              return (
                <AccordionItem value={`item-${topic.id}`} key={topic.id} className="border rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
                  <AccordionTrigger className="p-0 hover:no-underline [&[data-state=open]]:border-b">
                     <div className="flex flex-col sm:flex-row items-start sm:items-center w-full text-left">
                        <div className="relative h-48 sm:h-40 w-full sm:w-1/3 flex-shrink-0">
                          <Image
                              src={imageUrl}
                              alt={topic.title}
                              fill
                              className="object-cover"
                              data-ai-hint={imageHint}
                          />
                        </div>
                        <div className="p-6">
                            <div className="flex items-center gap-3 mb-2">
                                <div className="p-2 bg-primary/10 rounded-full">
                                    <topic.icon className="h-5 w-5 text-primary" />
                                </div>
                                <CardTitle className="font-headline text-2xl">{topic.title}</CardTitle>
                            </div>
                            <p className="text-muted-foreground text-base sm:text-sm">{topic.description}</p>
                        </div>
                     </div>
                  </AccordionTrigger>
                  <AccordionContent className="p-6 pt-4 bg-background">
                    <div className="prose prose-sm max-w-none text-muted-foreground space-y-4">
                      {topic.longDescription.map((p, i) => <p key={i}>{p}</p>)}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              )
            })}
          </Accordion>
        </div>
      </div>
    </div>
  );
}
