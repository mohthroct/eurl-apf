import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import type { Product } from '@/types/database';
import Image from 'next/image';
import { ProductActions } from '@/components/admin/ProductActions';
import { ProductDialog } from '@/components/admin/ProductDialog';

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function ProductsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('admin');

  const supabase = await createClient();
  const { data: products } = await supabase
    .from('products')
    .select('*')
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

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[#1B3A5F] md:text-3xl">
          {t('products')}
        </h1>
        <ProductDialog>
          <Button className="bg-[#E86A2C] hover:bg-[#d55a1f]">
            <Plus className="me-2 h-4 w-4" />
            {t('addProduct')}
          </Button>
        </ProductDialog>
      </div>

      <Card className="border-none shadow-lg">
        <CardContent className="p-0">
          {products && products.length > 0 ? (
            <div className="divide-y">
              {products.map((product: Product) => (
                <div
                  key={product.id}
                  className="flex items-center gap-4 p-4 transition-colors hover:bg-gray-50"
                >
                  <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg bg-gray-100">
                    {product.image_url ? (
                      <Image
                        src={product.image_url}
                        alt={getProductName(product)}
                        width={64}
                        height={64}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          className="h-8 w-8 text-gray-400"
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
                  <div className="flex-1">
                    <h3 className="font-medium text-[#1B3A5F]">
                      {getProductName(product)}
                    </h3>
                    <div className="mt-1 flex items-center gap-2">
                      {product.category && (
                        <Badge variant="secondary">{product.category}</Badge>
                      )}
                      {product.is_featured && (
                        <Badge className="bg-[#E86A2C]/10 text-[#E86A2C]">
                          {t('isFeatured')}
                        </Badge>
                      )}
                      {!product.is_active && (
                        <Badge variant="destructive">Inactive</Badge>
                      )}
                    </div>
                  </div>
                  <ProductActions product={product} />
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center">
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
              <p className="text-gray-500">No products yet</p>
              <ProductDialog>
                <Button className="mt-4 bg-[#E86A2C] hover:bg-[#d55a1f]">
                  <Plus className="me-2 h-4 w-4" />
                  {t('addProduct')}
                </Button>
              </ProductDialog>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
