import { PageHeader } from '@/components/shared/PageHeader';
import { ContactForm } from '@/components/contact/ContactForm';
import type { Metadata } from 'next';
import { Card, CardContent } from '@/components/ui/card';
import { Mail, Phone, MapPin } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Контакты',
  description: 'Свяжитесь с нами для вопросов и предложений. Мы всегда рады помочь вам спланировать путешествие в Адыгею.',
};

export default function ContactPage() {
  return (
    <div>
      <PageHeader
        title="Контакты"
        subtitle="Мы всегда на связи, чтобы помочь вам спланировать ваше лучшее путешествие"
        imageId="contact-page-header"
      />
      <div className="container py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
                <h2 className="text-3xl font-bold font-headline mb-4">Наши контакты</h2>
                <p className="text-muted-foreground mb-8">
                    Вы можете связаться с нами любым удобным для вас способом. Мы отвечаем на письма и звонки с 9:00 до 18:00 по московскому времени.
                </p>
                <div className="space-y-6">
                    <div className="flex items-center gap-4">
                        <Mail className="h-6 w-6 text-primary" />
                        <div>
                            <h3 className="font-semibold">Email</h3>
                            <a href="mailto:info@adygea-explorer.com" className="text-muted-foreground hover:text-primary">info@adygea-explorer.com</a>
                        </div>
                    </div>
                     <div className="flex items-center gap-4">
                        <Phone className="h-6 w-6 text-primary" />
                        <div>
                            <h3 className="font-semibold">Телефон</h3>
                            <a href="tel:+78005553535" className="text-muted-foreground hover:text-primary">+7 (800) 555-35-35</a>
                        </div>
                    </div>
                     <div className="flex items-center gap-4">
                        <MapPin className="h-6 w-6 text-primary" />
                        <div>
                            <h3 className="font-semibold">Адрес</h3>
                            <p className="text-muted-foreground">г. Майкоп, Республика Адыгея, Россия</p>
                        </div>
                    </div>
                </div>
            </div>
            <div>
                 <ContactForm />
            </div>
        </div>
      </div>
    </div>
  );
}
