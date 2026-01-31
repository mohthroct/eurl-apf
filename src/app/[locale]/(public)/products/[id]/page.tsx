import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Phone, Mail } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import type { Product } from '@/types/database';
import Image from 'next/image';

type Props = {
  params: Promise<{ locale: string; id: string }>;
};

export default async function ProductDetailsPage({ params }: Props) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('products');
  const tCommon = await getTranslations('common');
  const tContact = await getTranslations('contact');

  // Fetch product
  const supabase = await createClient();
  const { data: product } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .eq('is_active', true)
    .single();

  if (!product) {
    notFound();
  }

  const getProductName = (p: Product) => {
    switch (locale) {
      case 'en':
        return p.name_en || p.name_ar;
      case 'fr':
        return p.name_fr || p.name_ar;
      default:
        return p.name_ar;
    }
  };

  const getProductDescription = (p: Product) => {
    switch (locale) {
      case 'en':
        return p.description_en || p.description_ar;
      case 'fr':
        return p.description_fr || p.description_ar;
      default:
        return p.description_ar;
    }
  };

  const gallery = product.gallery || [];

  return (
    <div className="py-12 md:py-20">
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <Button asChild variant="ghost" className="mb-8">
          <Link href="/products">
            <ArrowLeft className="me-2 h-4 w-4" />
            {tCommon('backToHome')}
          </Link>
        </Button>

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Image Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="aspect-square overflow-hidden rounded-2xl bg-gray-100">
              {product.image_url ? (
                <Image
                  src={product.image_url}
                  alt={getProductName(product)}
                  width={800}
                  height={800}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gray-200">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-24 w-24 text-gray-400"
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

            {/* Gallery Thumbnails */}
            {gallery.length > 0 && (
              <div className="grid grid-cols-4 gap-2">
                {gallery.map((img: string, index: number) => (
                  <div
                    key={index}
                    className="aspect-square overflow-hidden rounded-lg bg-gray-100"
                  >
                    <Image
                      src={img}
                      alt={`${getProductName(product)} ${index + 1}`}
                      width={200}
                      height={200}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              {product.category && (
                <Badge className="mb-4 bg-[#E86A2C]/10 text-[#E86A2C] hover:bg-[#E86A2C]/20">
                  {product.category}
                </Badge>
              )}
              <h1 className="mb-4 text-3xl font-bold text-[#1B3A5F] md:text-4xl">
                {getProductName(product)}
              </h1>
              {getProductDescription(product) && (
                <p className="text-lg text-gray-600">
                  {getProductDescription(product)}
                </p>
              )}
            </div>

            {/* Contact CTA */}
            <Card className="border-2 border-[#E86A2C]/20 bg-[#E86A2C]/5">
              <CardContent className="p-6">
                <h3 className="mb-4 text-xl font-semibold text-[#1B3A5F]">
                  {t('requestQuote')}
                </h3>
                <p className="mb-6 text-gray-600">{tContact('subtitle')}</p>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Button
                    asChild
                    className="bg-[#E86A2C] hover:bg-[#d55a1f]"
                  >
                    <a href="tel:+213560017637">
                      <Phone className="me-2 h-4 w-4" />
                      0560 01 76 37
                    </a>
                  </Button>
                  <Button asChild variant="outline">
                    <a href="mailto:ayadiportefenetre@gmail.com">
                      <Mail className="me-2 h-4 w-4" />
                      {tContact('emailLabel')}
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Contact Link */}
            <Button asChild size="lg" className="w-full bg-[#1B3A5F] hover:bg-[#152d4a]">
              <Link href="/contact">{tContact('send')}</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
