import { RootProvider } from 'fumadocs-ui/provider/next';
import { i18nProvider } from 'fumadocs-ui/i18n';
import '../global.css';
import { Inter } from 'next/font/google';
import type { Metadata } from 'next';
import { i18n } from '@/lib/i18n';
import { translations } from '@/lib/layout.shared';

const inter = Inter({
  subsets: ['latin'],
});

const metadataByLocale: Record<string, Metadata> = {
  ru: {
    title: 'SquadWorld',
    description: 'Документация Minecraft-сервера SquadWorld',
  },
  en: {
    title: 'SquadWorld',
    description: 'Documentation for the SquadWorld Minecraft server',
  },
};

export function generateStaticParams() {
  return i18n.languages.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;

  return {
    ...(metadataByLocale[lang] ?? metadataByLocale[i18n.defaultLanguage]),
    icons: {
      icon: '/icon.svg',
    },
  };
}

export default async function Layout({
  params,
  children,
}: LayoutProps<'/[lang]'>) {
  const { lang } = await params;

  return (
    <html lang={lang} className={inter.className} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <RootProvider i18n={i18nProvider(translations, lang)}>
          {children}
        </RootProvider>
      </body>
    </html>
  );
}
