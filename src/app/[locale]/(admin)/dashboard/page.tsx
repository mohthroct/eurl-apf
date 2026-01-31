import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Package, MessageSquare, Eye } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { Link } from '@/i18n/navigation';
import type { ContactMessage } from '@/types/database';

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function DashboardPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('admin');

  const supabase = await createClient();

  // Get stats
  const { count: productsCount } = await supabase
    .from('products')
    .select('*', { count: 'exact', head: true });

  const { count: messagesCount } = await supabase
    .from('contact_messages')
    .select('*', { count: 'exact', head: true });

  const { count: unreadCount } = await supabase
    .from('contact_messages')
    .select('*', { count: 'exact', head: true })
    .eq('is_read', false);

  // Get recent messages
  const { data: recentMessages } = await supabase
    .from('contact_messages')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(5);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-[#1B3A5F] md:text-3xl">
          {t('welcome')}
        </h1>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="border-none shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">
              {t('totalProducts')}
            </CardTitle>
            <Package className="h-5 w-5 text-[#E86A2C]" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-[#1B3A5F]">
              {productsCount || 0}
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">
              {t('totalMessages')}
            </CardTitle>
            <MessageSquare className="h-5 w-5 text-[#E86A2C]" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-[#1B3A5F]">
              {messagesCount || 0}
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">
              {t('unreadMessages')}
            </CardTitle>
            <Eye className="h-5 w-5 text-[#E86A2C]" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-[#E86A2C]">
              {unreadCount || 0}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Messages */}
      <Card className="border-none shadow-lg">
        <CardHeader>
          <CardTitle className="text-[#1B3A5F]">{t('recentMessages')}</CardTitle>
        </CardHeader>
        <CardContent>
          {recentMessages && recentMessages.length > 0 ? (
            <div className="space-y-4">
              {recentMessages.map((message: ContactMessage) => (
                <Link
                  key={message.id}
                  href={`/dashboard/messages?id=${message.id}`}
                  className="block rounded-lg border p-4 transition-colors hover:bg-gray-50"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-[#1B3A5F]">
                          {message.name}
                        </span>
                        {!message.is_read && (
                          <span className="h-2 w-2 rounded-full bg-[#E86A2C]" />
                        )}
                      </div>
                      <p className="mt-1 line-clamp-1 text-sm text-gray-600">
                        {message.message}
                      </p>
                    </div>
                    <span className="text-xs text-gray-400">
                      {new Date(message.created_at).toLocaleDateString(locale)}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500">{t('noMessages')}</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
