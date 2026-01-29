import { PageHeader } from '@/components/shared/PageHeader';
import { DestinationCard } from '@/components/shared/DestinationCard';
import { destinations } from '@/lib/data';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Достопримечательности',
  description: 'Исследуйте самые красивые и интересные места Республики Адыгея: горы, водопады, пещеры и каньоны.',
};

export default function DestinationsPage() {
  return (
    <div>
      <PageHeader
        title="Достопримечательности"
        subtitle="Откройте для себя природные и рукотворные чудеса Адыгеи"
        imageId="destinations-page-header"
      />
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((destination) => (
            <DestinationCard key={destination.id} destination={destination} />
          ))}
        </div>
      </div>
    </div>
  );
}
