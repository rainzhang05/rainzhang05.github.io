import { notFound } from 'next/navigation';
import { PortfolioPage } from '@/components/site/PortfolioPage';
import { content } from '@/lib/content';
import { isLocale } from '@/lib/site';

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return <PortfolioPage copy={content[locale]} locale={locale} />;
}
