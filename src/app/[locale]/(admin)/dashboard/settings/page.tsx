import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import type { SocialLink } from '@/types/database';
import { SocialLinkDialog } from '@/components/admin/SocialLinkDialog';
import { SocialLinkActions } from '@/components/admin/SocialLinkActions';
import {
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Youtube,
  Globe,
} from 'lucide-react';

type Props = {
  params: Promise<{ locale: string }>;
};

const platformIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  facebook: Facebook,
  instagram: Instagram,
  twitter: Twitter,
  linkedin: Linkedin,
  youtube: Youtube,
  website: Globe,
};

export default async function SettingsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('admin');

  const supabase = await createClient();
  const { data: socialLinks } = await supabase
    .from('social_links')
    .select('*')
    .order('created_at', { ascending: true });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-[#1B3A5F] md:text-3xl">
        {t('settings')}
      </h1>

      {/* Social Links */}
      <Card className="border-none shadow-lg">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-[#1B3A5F]">{t('socialLinks')}</CardTitle>
          <SocialLinkDialog>
            <Button size="sm" className="bg-[#E86A2C] hover:bg-[#d55a1f]">
              <Plus className="me-2 h-4 w-4" />
              {t('addSocialLink')}
            </Button>
          </SocialLinkDialog>
        </CardHeader>
        <CardContent>
          {socialLinks && socialLinks.length > 0 ? (
            <div className="space-y-3">
              {socialLinks.map((link: SocialLink) => {
                const Icon =
                  platformIcons[link.platform.toLowerCase()] || Globe;
                return (
                  <div
                    key={link.id}
                    className="flex items-center justify-between rounded-lg border p-3"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100">
                        <Icon className="h-5 w-5 text-[#1B3A5F]" />
                      </div>
                      <div>
                        <p className="font-medium capitalize text-[#1B3A5F]">
                          {link.platform}
                        </p>
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-gray-500 hover:text-[#E86A2C]"
                        >
                          {link.url}
                        </a>
                      </div>
                    </div>
                    <SocialLinkActions link={link} />
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="py-8 text-center">
              <Globe className="mx-auto mb-4 h-12 w-12 text-gray-300" />
              <p className="text-gray-500">No social links yet</p>
              <SocialLinkDialog>
                <Button className="mt-4 bg-[#E86A2C] hover:bg-[#d55a1f]">
                  <Plus className="me-2 h-4 w-4" />
                  {t('addSocialLink')}
                </Button>
              </SocialLinkDialog>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
