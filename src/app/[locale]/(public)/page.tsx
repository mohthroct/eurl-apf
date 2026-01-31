import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Award, Shield, Users, Phone } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import type { Product } from '@/types/database';
import Image from 'next/image';

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('hero');
  const tAbout = await getTranslations('about');
  const tProducts = await getTranslations('products');
  const tContact = await getTranslations('contact');

  // Fetch featured products
  const supabase = await createClient();
  const { data: featuredProducts } = await supabase
    .from('products')
    .select('*')
    .eq('is_featured', true)
    .eq('is_active', true)
    .limit(4);

  const getProductName = (product: Product) => {
    switch (locale) {
      case 'en':
        return product.name_en || product.name_ar;
      case 'fr':
        return product.name_fr || product.name_ar;
      default:
        return product.name_ar;
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1B3A5F] to-[#0f2744] py-20 text-white md:py-32">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
        <div className="container relative mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="mb-6 text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
              {t('title')}
            </h1>
            <p className="mb-8 text-lg text-gray-300 md:text-xl">
              {t('subtitle')}
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="bg-[#E86A2C] hover:bg-[#d55a1f]"
              >
                <Link href="/products">
                  {t('cta')}
                  <ArrowRight className="ms-2 h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-[#1B3A5F]"
              >
                <Link href="/contact">{t('contactUs')}</Link>
              </Button>
            </div>
          </div>
        </div>
        {/* Decorative shapes */}
        <div className="absolute -bottom-10 start-0 h-40 w-40 rounded-full bg-[#E86A2C]/20 blur-3xl" />
        <div className="absolute -top-10 end-0 h-60 w-60 rounded-full bg-[#E86A2C]/10 blur-3xl" />
      </section>

      {/* About Section */}
      <section className="bg-gray-50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="mb-6 text-3xl font-bold text-[#1B3A5F] md:text-4xl">
              {tAbout('title')}
            </h2>
            <p className="mb-12 text-gray-600">{tAbout('description')}</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            <Card className="border-none bg-white shadow-lg">
              <CardContent className="flex flex-col items-center p-8 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#E86A2C]/10">
                  <Award className="h-8 w-8 text-[#E86A2C]" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-[#1B3A5F]">
                  {tAbout('experience')}
                </h3>
              </CardContent>
            </Card>
            <Card className="border-none bg-white shadow-lg">
              <CardContent className="flex flex-col items-center p-8 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#E86A2C]/10">
                  <Shield className="h-8 w-8 text-[#E86A2C]" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-[#1B3A5F]">
                  {tAbout('quality')}
                </h3>
              </CardContent>
            </Card>
            <Card className="border-none bg-white shadow-lg">
              <CardContent className="flex flex-col items-center p-8 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#E86A2C]/10">
                  <Users className="h-8 w-8 text-[#E86A2C]" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-[#1B3A5F]">
                  {tAbout('service')}
                </h3>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 flex items-center justify-between">
            <h2 className="text-3xl font-bold text-[#1B3A5F] md:text-4xl">
              {tProducts('featured')}
            </h2>
            <Button asChild variant="outline">
              <Link href="/products">
                {tProducts('allProducts')}
                <ArrowRight className="ms-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          {featuredProducts && featuredProducts.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredProducts.map((product: Product) => (
                <Link key={product.id} href={`/products/${product.id}`}>
                  <Card className="group overflow-hidden border-none shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl">
                    <div className="aspect-square overflow-hidden bg-gray-100">
                      {product.image_url ? (
                        <Image
                          src={product.image_url}
                          alt={getProductName(product)}
                          width={400}
                          height={400}
                          className="h-full w-full object-cover transition-transform group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-gray-200">
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            className="h-16 w-16 text-gray-400"
                            stroke="currentColor"
                            strokeWidth="1"
                          >
                            <rect x="3" y="3" width="18" height="18" rx="2" />
                            <line x1="12" y1="3" x2="12" y2="21" />
                            <line x1="3" y1="12" x2="21" y2="12" />
                          </svg>
                        </div>
                      )}
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-semibold text-[#1B3A5F] transition-colors group-hover:text-[#E86A2C]">
                        {getProductName(product)}
                      </h3>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500">{tProducts('noProducts')}</p>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#E86A2C] py-16 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-6 text-3xl font-bold md:text-4xl">
            {tContact('title')}
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-white/90">
            {tContact('subtitle')}
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="bg-white text-[#E86A2C] hover:bg-gray-100"
            >
              <Link href="/contact">{tContact('send')}</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-[#E86A2C]"
            >
              <a href="tel:+213560017637">
                <Phone className="me-2 h-4 w-4" />
                0560 01 76 37
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
