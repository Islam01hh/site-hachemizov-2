import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { topDestinations, reviews } from '@/lib/data';
import { DestinationCard } from '@/components/shared/DestinationCard';
import placeholderData from '@/lib/placeholder-images.json';
import { Heart, Compass, Zap, MountainSnow } from 'lucide-react';

const benefits = [
  { icon: MountainSnow, title: 'Нетронутая природа', description: 'Величественные горы, альпийские луга и кристально чистые реки.', image: 'pristine-nature' },
  { icon: Zap, title: 'Термальные источники', description: 'Расслабьтесь и оздоровитесь в целебных горячих источниках.', image: 'thermal-springs' },
  { icon: Compass, title: 'Каньоны и ущелья', description: 'Захватывающие дух пейзажи и маршруты для активного отдыха.', image: 'canyons' },
  { icon: Heart, title: 'Треккинг и походы', description: 'Маршруты любой сложности, от легких прогулок до серьезных восхождений.', image: 'trekking' },
];

export default function Home() {
  const { placeholderImages } = placeholderData;
  const heroImage = placeholderImages.find(p => p.id === 'hero-background');

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center text-white text-center">
        <Image
          src={heroImage?.imageUrl ?? 'https://picsum.photos/seed/101/1920/1080'}
          alt="Кавказские горы Лаго-Наки"
          fill
          priority
          className="object-cover z-0"
          data-ai-hint={heroImage?.imageHint}
        />
        <div className="absolute inset-0 bg-black/50 z-10" />
        <div className="relative z-20 p-4 animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold font-headline tracking-tight">
            Сердце Адыгеи
          </h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg md:text-2xl text-white/90">
            Маршруты, природа и секретные места для души
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" asChild className="bg-primary hover:bg-primary/90">
              <Link href="/destinations">Все места</Link>
            </Button>
            <Button size="lg" asChild className="bg-orange-600 hover:bg-orange-700 text-white border-none">
              <Link href="/routes">Маршруты</Link>
            </Button>
            <Button size="lg" asChild className="bg-emerald-600 hover:bg-emerald-700 text-white border-none">
              <Link href="/culture">Культура</Link>
            </Button>
            <Button size="lg" variant="secondary" asChild className="bg-slate-200 hover:bg-slate-300 text-slate-900">
              <Link href="/admin">Админ-панель</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Top Destinations Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-center mb-12">
            ТОП мест Адыгеи
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {topDestinations.map((destination) => (
              <DestinationCard key={destination.id} destination={destination} />
            ))}
          </div>
           <div className="text-center mt-12">
            <Button size="lg" asChild>
              <Link href="/destinations">Смотреть все места</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Adygea Section */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-center mb-12">
            Почему стоит поехать в Адыгею
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit) => {
              const benefitImage = placeholderImages.find(p => p.id === benefit.image);
              return (
                <Card key={benefit.title} className="text-center p-6 bg-background border-none shadow-lg">
                  <div className="flex justify-center mb-4">
                    <div className="p-4 bg-primary/10 rounded-full">
                       <benefit.icon className="h-8 w-8 text-primary" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold font-headline mb-2">{benefit.title}</h3>
                  <p className="text-muted-foreground text-sm">{benefit.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
      
      {/* Reviews Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-center mb-12">
            Отзывы путешественников
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((review) => {
              const avatarImage = placeholderImages.find(p => p.id === review.avatar);
              return (
                <Card key={review.id} className="bg-card">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      <Avatar className="h-12 w-12 mr-4">
                        <AvatarImage src={avatarImage?.imageUrl} alt={review.name} data-ai-hint={avatarImage?.imageHint} />
                        <AvatarFallback>{review.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <p className="font-bold font-headline">{review.name}</p>
                    </div>
                    <p className="text-muted-foreground">"{review.text}"</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
