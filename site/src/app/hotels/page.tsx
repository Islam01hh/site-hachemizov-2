import { PageHeader } from '@/components/shared/PageHeader';
import { HotelCard } from '@/components/hotels/HotelCard';
import { hotels } from '@/lib/data';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Отели',
  description: 'Найдите лучшее место для проживания в Адыгее. Подборка проверенных отелей, гостевых домов и баз отдыха.',
};

export default function HotelsPage() {
  return (
    <div>
      <PageHeader
        title="Где остановиться"
        subtitle="Лучшие отели, гостевые дома и базы отдыха в сердце Адыгеи"
        imageId="hotels-page-header"
      />
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {hotels.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>
      </div>
    </div>
  );
}
