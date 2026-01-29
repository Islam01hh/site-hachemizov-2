import Link from 'next/link';
import { navLinks } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Logo } from '@/components/shared/Logo';
import { Github, Twitter, Instagram } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex flex-col gap-4 md:col-span-1">
            <Logo />
            <p className="text-sm text-muted-foreground">
              Ваш гид по маршрутам, природе и секретным местам Адыгеи.
            </p>
            <div className="flex gap-2 mt-2">
              <Button variant="ghost" size="icon" asChild>
                <Link href="#" aria-label="Twitter"><Twitter className="h-5 w-5" /></Link>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <Link href="#" aria-label="Instagram"><Instagram className="h-5 w-5" /></Link>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <Link href="#" aria-label="GitHub"><Github className="h-5 w-5" /></Link>
              </Button>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-2 gap-8 md:col-span-2">
            <div>
              <h3 className="font-semibold font-headline mb-4">Навигация</h3>
              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold font-headline mb-4">Правовая информация</h3>
              <ul className="space-y-2">
                <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Политика конфиденциальности</Link></li>
                <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">Условия использования</Link></li>
              </ul>
            </div>
          </div>
          <div className="md:col-span-1">
            <h3 className="font-semibold font-headline mb-4">Подпишитесь на новости</h3>
            <p className="text-sm text-muted-foreground mb-4">Получайте свежие идеи для путешествий по Адыгее.</p>
            <form className="flex gap-2">
              <Input type="email" placeholder="Ваш email" className="bg-background" />
              <Button type="submit" variant="secondary">Подписаться</Button>
            </form>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t">
          <p className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} Сердце Адыгеи. Все права защищены.
          </p>
        </div>
      </div>
    </footer>
  );
}
