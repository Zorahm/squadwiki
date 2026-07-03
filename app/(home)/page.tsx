import Link from 'next/link';
import { Logo } from '@/components/logo';

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center text-center flex-1 gap-6 py-20">
      <Logo size={72} />
      <h1 className="text-4xl font-bold tracking-tight">SquadWorld</h1>
      <p className="text-fd-muted-foreground max-w-md text-lg">
        Ванильный Minecraft-сервер для уютного выживания и созидания.
        Правила, подключение, моды — всё в одном месте.
      </p>
      <Link
        href="/docs"
        className="fd-button bg-fd-primary text-fd-primary-foreground px-6 py-3 rounded-lg font-medium text-base hover:opacity-90 transition-opacity"
      >
        Читать документацию
      </Link>
      <p className="text-fd-muted-foreground text-sm mt-4">
        На платформе <a href="https://github.com/fuma-nama/fumadocs" target="_blank" rel="noopener noreferrer" className="underline hover:text-fd-foreground">Fumadocs</a>
      </p>
    </div>
  );
}
