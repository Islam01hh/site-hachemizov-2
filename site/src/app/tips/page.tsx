import { PageHeader } from '@/components/shared/PageHeader';
import { tips } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Полезное',
  description: 'Все, что нужно знать перед поездкой в Адыгею: безопасность, снаряжение, лучшие сезоны и где остановиться.',
};

export default function TipsPage() {
  return (
    <div>
      <PageHeader
        title="Полезная информация"
        subtitle="Готовьтесь к путешествию правильно, чтобы отдых был комфортным и безопасным"
        imageId="tips-page-header"
      />
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {tips.map((tip) => (
            <Card key={tip.id}>
              <CardHeader>
                <CardTitle className="flex items-center gap-3 font-headline text-2xl">
                  <tip.icon className="h-8 w-8 text-primary" />
                  {tip.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 list-disc list-inside text-muted-foreground">
                  {tip.content.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
