import type { Metadata } from 'next';
import { PageHeader } from '@/components/shared/PageHeader';
import { GalleryGrid } from '@/components/gallery/GalleryGrid';
import placeholderData from '@/lib/placeholder-images.json';

export const metadata: Metadata = {
  title: 'Галерея',
  description: 'Фотогалерея самых красивых мест Адыгеи. Погрузитесь в атмосферу гор, водопадов и древних лесов.',
};

export default function GalleryPage() {
  const galleryImages = placeholderData.placeholderImages
    .filter(img => img.id.startsWith('gallery-') && img.id !== 'gallery-page-header')
    .sort((a, b) => {
        const numA = parseInt(a.id.split('-')[1], 10);
        const numB = parseInt(b.id.split('-')[1], 10);
        return numA - numB;
    });

  return (
    <div>
      <PageHeader
        title="Фотогалерея Адыгеи"
        subtitle="Погрузитесь в красоту Кавказских гор через объектив фотографов"
        imageId="gallery-page-header"
      />
      <div className="container py-16">
        <GalleryGrid images={galleryImages} />
      </div>
    </div>
  );
}
