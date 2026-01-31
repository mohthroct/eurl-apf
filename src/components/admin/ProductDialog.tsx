'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';
import { createClient } from '@/lib/supabase/client';
import type { Product } from '@/types/database';

type Props = {
  children: React.ReactNode;
  product?: Product;
};

export function ProductDialog({ children, product }: Props) {
  const t = useTranslations('admin');
  const tCommon = useTranslations('common');
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name_ar: product?.name_ar || '',
    name_en: product?.name_en || '',
    name_fr: product?.name_fr || '',
    description_ar: product?.description_ar || '',
    description_en: product?.description_en || '',
    description_fr: product?.description_fr || '',
    image_url: product?.image_url || '',
    category: product?.category || '',
    is_featured: product?.is_featured || false,
    is_active: product?.is_active ?? true,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const supabase = createClient();

      if (product) {
        const { error } = await supabase
          .from('products')
          .update(formData)
          .eq('id', product.id);
        if (error) throw error;
        toast.success(tCommon('success'));
      } else {
        const { error } = await supabase.from('products').insert([formData]);
        if (error) throw error;
        toast.success(tCommon('success'));
      }

      setIsOpen(false);
      router.refresh();
    } catch {
      toast.error(tCommon('error'));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-[#1B3A5F]">
            {product ? t('editProduct') : t('addProduct')}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Arabic Name */}
          <div className="space-y-2">
            <Label>{t('productName')} (العربية)</Label>
            <Input
              value={formData.name_ar}
              onChange={(e) =>
                setFormData({ ...formData, name_ar: e.target.value })
              }
              required
              dir="rtl"
            />
          </div>

          {/* English Name */}
          <div className="space-y-2">
            <Label>{t('productName')} (English)</Label>
            <Input
              value={formData.name_en}
              onChange={(e) =>
                setFormData({ ...formData, name_en: e.target.value })
              }
            />
          </div>

          {/* French Name */}
          <div className="space-y-2">
            <Label>{t('productName')} (Français)</Label>
            <Input
              value={formData.name_fr}
              onChange={(e) =>
                setFormData({ ...formData, name_fr: e.target.value })
              }
            />
          </div>

          {/* Arabic Description */}
          <div className="space-y-2">
            <Label>{t('productDescription')} (العربية)</Label>
            <Textarea
              value={formData.description_ar}
              onChange={(e) =>
                setFormData({ ...formData, description_ar: e.target.value })
              }
              dir="rtl"
            />
          </div>

          {/* English Description */}
          <div className="space-y-2">
            <Label>{t('productDescription')} (English)</Label>
            <Textarea
              value={formData.description_en}
              onChange={(e) =>
                setFormData({ ...formData, description_en: e.target.value })
              }
            />
          </div>

          {/* French Description */}
          <div className="space-y-2">
            <Label>{t('productDescription')} (Français)</Label>
            <Textarea
              value={formData.description_fr}
              onChange={(e) =>
                setFormData({ ...formData, description_fr: e.target.value })
              }
            />
          </div>

          {/* Image URL */}
          <div className="space-y-2">
            <Label>{t('productImage')} (URL)</Label>
            <Input
              value={formData.image_url}
              onChange={(e) =>
                setFormData({ ...formData, image_url: e.target.value })
              }
              placeholder="https://..."
            />
          </div>

          {/* Category */}
          <div className="space-y-2">
            <Label>{t('productCategory')}</Label>
            <Input
              value={formData.category}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value })
              }
            />
          </div>

          {/* Toggles */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Switch
                checked={formData.is_featured}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, is_featured: checked })
                }
              />
              <Label>{t('isFeatured')}</Label>
            </div>
            <div className="flex items-center gap-2">
              <Switch
                checked={formData.is_active}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, is_active: checked })
                }
              />
              <Label>{t('isActive')}</Label>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsOpen(false)}
            >
              {tCommon('cancel')}
            </Button>
            <Button
              type="submit"
              disabled={isLoading}
              className="bg-[#E86A2C] hover:bg-[#d55a1f]"
            >
              {isLoading ? tCommon('loading') : tCommon('save')}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
