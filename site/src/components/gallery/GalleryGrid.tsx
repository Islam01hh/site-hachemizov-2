'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

type ImageInfo = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

interface GalleryGridProps {
  images: ImageInfo[];
}

export function GalleryGrid({ images }: GalleryGridProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handleNext = useCallback(() => {
    if (selectedIndex === null) return;
    setSelectedIndex((prev) => (prev! + 1) % images.length);
  }, [selectedIndex, images.length]);

  const handlePrev = useCallback(() => {
    if (selectedIndex === null) return;
    setSelectedIndex((prev) => (prev! - 1 + images.length) % images.length);
  }, [selectedIndex, images.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      }
      if (e.key === 'Escape') {
        e.preventDefault();
        setSelectedIndex(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, handleNext, handlePrev]);

  const currentImage = selectedIndex !== null ? images[selectedIndex] : null;

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {images.map((image, index) => (
          <div
            key={image.id}
            className="relative aspect-square overflow-hidden rounded-lg cursor-pointer group transition-transform duration-300 ease-in-out hover:scale-105"
            onClick={() => setSelectedIndex(index)}
          >
            <Image
              src={image.imageUrl}
              alt={image.description}
              fill
              sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
              className="object-cover transition-transform duration-300 group-hover:scale-110"
              data-ai-hint={image.imageHint}
            />
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
          </div>
        ))}
      </div>

      <Dialog open={selectedIndex !== null} onOpenChange={(isOpen) => !isOpen && setSelectedIndex(null)}>
        <DialogContent className="max-w-screen-xl w-full h-[90vh] p-0 bg-transparent border-0 shadow-none flex items-center justify-center focus:outline-none">
            {currentImage && (
              <div
                className="relative w-full h-full flex flex-col items-center justify-center transition-opacity duration-300"
              >
                <div className="relative w-full h-full">
                    <Image
                      src={currentImage.imageUrl}
                      alt={currentImage.description}
                      fill
                      className="object-contain"
                      data-ai-hint={currentImage.imageHint}
                      key={currentImage.id}
                    />
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-center">
                    <p className="text-white text-base">{currentImage.description}</p>
                </div>
              </div>
            )}

          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 z-50 text-white bg-black/30 hover:bg-black/50 hover:text-white rounded-full"
            onClick={() => setSelectedIndex(null)}
            aria-label="Close lightbox"
          >
            <X className="h-6 w-6" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 z-50 text-white bg-black/30 hover:bg-black/50 hover:text-white rounded-full h-12 w-12"
            onClick={handlePrev}
            aria-label="Previous image"
          >
            <ChevronLeft className="h-8 w-8" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2 z-50 text-white bg-black/30 hover:bg-black/50 hover:text-white rounded-full h-12 w-12"
            onClick={handleNext}
            aria-label="Next image"
          >
            <ChevronRight className="h-8 w-8" />
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
}
