import Link from 'next/link';
import { Button } from '../ui/button';

export default function Header() {
  const ctaLink = "https://pay.kiwify.com.br/53lpb0Y";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-xl items-center justify-between">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <span className="font-bold font-headline text-xl text-secondary">Natal Mágico</span>
        </Link>
        <Button asChild className='hidden sm:flex'>
          <Link href={ctaLink}>Quero o E-book</Link>
        </Button>
      </div>
    </header>
  );
}
