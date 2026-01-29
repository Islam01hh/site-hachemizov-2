import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Info, Mail, Phone, MapPin } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="container py-16 md:py-24">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold font-headline">О программе "Сердце Адыгеи"</h1>
          <p className="text-xl text-muted-foreground">Ваш надежный путеводитель по самому живописному региону Кавказа.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Info className="h-5 w-5 text-primary" />
                Миссия проекта
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p>Наша цель — сделать путешествие по Адыгее доступным, интересным и безопасным для каждого. Мы собираем лучшие маршруты, делимся секретными локациями и рассказываем о богатой культуре республики.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-primary" />
                Контакты
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4" />
                info@heart-of-adygea.ru
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4" />
                +7 (900) 123-45-67
              </div>
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4" />
                Республика Адыгея, г. Майкоп
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="bg-primary/5 p-8 rounded-2xl text-center space-y-6">
          <h2 className="text-2xl font-bold">Готовы к приключению?</h2>
          <div className="flex justify-center gap-4">
            <Button asChild>
              <Link href="/destinations">Начать поиск</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/">На главную</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
