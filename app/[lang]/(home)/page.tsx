import Link from 'next/link';
import { Logo } from '@/components/logo';
import { localizeHref } from '@/lib/i18n';
import { docsRoute } from '@/lib/shared';

const content = {
  ru: {
    title: 'SquadWorld',
    description:
      'Ванильный Minecraft-сервер для уютного выживания и созидания. Правила, подключение, моды — всё в одном месте.',
    cta: 'Читать документацию',
    poweredBy: 'На платформе',
  },
  en: {
    title: 'SquadWorld',
    description:
      'A vanilla Minecraft server built for cozy survival and creativity. Rules, connection info, mods — all in one place.',
    cta: 'Read the documentation',
    poweredBy: 'Powered by',
  },
} as const;

export default async function HomePage({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params;
  const t = content[lang as keyof typeof content] ?? content.ru;

  return (
    <div className="flex flex-col items-center justify-center text-center flex-1 gap-6 py-20">
      <Logo size={72} />
      <h1 className="text-4xl font-bold tracking-tight">{t.title}</h1>
      <p className="text-fd-muted-foreground max-w-md text-lg">{t.description}</p>
      <Link
        href={localizeHref(docsRoute, lang)}
        className="fd-button bg-fd-primary text-fd-primary-foreground px-6 py-3 rounded-lg font-medium text-base hover:opacity-90 transition-opacity"
      >
        {t.cta}
      </Link>
      <p className="text-fd-muted-foreground text-sm mt-4">
        {t.poweredBy}{' '}
        <a
          href="https://github.com/fuma-nama/fumadocs"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-fd-foreground"
        >
          Fumadocs
        </a>
      </p>
    </div>
  );
}
