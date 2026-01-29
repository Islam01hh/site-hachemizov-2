import Link from 'next/link';
import { MountainSnow } from 'lucide-react';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="Сердце Адыгеи Home">
      <MountainSnow className="h-7 w-7 text-primary" />
      <span className="text-xl font-bold font-headline text-foreground">
        Сердце Адыгеи
      </span>
    </Link>
  );
}
