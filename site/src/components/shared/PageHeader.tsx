import Image from 'next/image';
import placeholderData from '@/lib/placeholder-images.json';

interface PageHeaderProps {
  title: string;
  subtitle: string;
  imageId: string;
}

export function PageHeader({ title, subtitle, imageId }: PageHeaderProps) {
  const { placeholderImages } = placeholderData;
  const image = placeholderImages.find(p => p.id === imageId);
  const imageUrl = image?.imageUrl ?? 'https://picsum.photos/seed/default/1920/400';
  const imageHint = image?.imageHint ?? 'landscape';

  return (
    <div className="relative h-64 md:h-80 w-full">
      <Image
        src={imageUrl}
        alt={title}
        fill
        priority
        className="object-cover"
        data-ai-hint={imageHint}
      />
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative h-full flex flex-col items-center justify-center text-center text-white p-4">
        <h1 className="text-4xl md:text-6xl font-extrabold font-headline tracking-tight">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-lg md:text-xl text-primary-foreground/80">
          {subtitle}
        </p>
      </div>
    </div>
  );
}
