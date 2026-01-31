import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { Card, CardContent } from '@/components/ui/card';
import { createClient } from '@/lib/supabase/server';
import type { Product } from '@/types/database';
import Image from 'next/image';

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function ProductsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('products');

  // Fetch all active products
  const supabase = await createClient();
  const { data: products } = await supabase
    .from('products')
    .select('*')
    .eq('is_active', true)
    .order('created_at', { ascending: false });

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

  const getProductDescription = (product: Product) => {
    switch (locale) {
      case 'en':
        return product.description_en || product.description_ar;
      case 'fr':
        return product.description_fr || product.description_ar;
      default:
        return product.description_ar;
    }
  };

  return (
    <div className="py-12 md:py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-3xl font-bold text-[#1B3A5F] md:text-4xl">
            {t('title')}
          </h1>
          <p className="text-gray-600">{t('subtitle')}</p>
        </div>

        {/* Products Grid */}
        {products && products.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product: Product) => (
              <Link key={product.id} href={`/products/${product.id}`}>
                <Card className="group h-full overflow-hidden border-none shadow-lg transition-all hover:-translate-y-1 hover:shadow-xl">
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
                    <h3 className="mb-2 font-semibold text-[#1B3A5F] transition-colors group-hover:text-[#E86A2C]">
                      {getProductName(product)}
                    </h3>
                    {getProductDescription(product) && (
                      <p className="line-clamp-2 text-sm text-gray-600">
                        {getProductDescription(product)}
                      </p>
                    )}
                    {product.category && (
                      <span className="mt-2 inline-block rounded-full bg-[#E86A2C]/10 px-3 py-1 text-xs font-medium text-[#E86A2C]">
                        {product.category}
                      </span>
                    )}
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="mx-auto mb-4 h-16 w-16 text-gray-300"
              stroke="currentColor"
              strokeWidth="1"
            >
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <line x1="12" y1="3" x2="12" y2="21" />
              <line x1="3" y1="12" x2="21" y2="12" />
            </svg>
            <p className="text-gray-500">{t('noProducts')}</p>
          </div>
        )}
      </div>
    </div>
  );
}
