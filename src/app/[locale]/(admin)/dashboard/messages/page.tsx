import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { createClient } from '@/lib/supabase/server';
import type { ContactMessage } from '@/types/database';
import { MessageActions } from '@/components/admin/MessageActions';

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function MessagesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('admin');

  const supabase = await createClient();
  const { data: messages } = await supabase
    .from('contact_messages')
    .select('*')
    .order('created_at', { ascending: false });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-[#1B3A5F] md:text-3xl">
        {t('messages')}
      </h1>

      <Card className="border-none shadow-lg">
        <CardContent className="p-0">
          {messages && messages.length > 0 ? (
            <div className="divide-y">
              {messages.map((message: ContactMessage) => (
                <div
                  key={message.id}
                  className="p-4 transition-colors hover:bg-gray-50"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-[#1B3A5F]">
                          {message.name}
                        </span>
                        {!message.is_read && (
                          <Badge className="bg-[#E86A2C]">New</Badge>
                        )}
                      </div>
                      <div className="text-sm text-gray-600">
                        <a
                          href={`mailto:${message.email}`}
                          className="hover:text-[#E86A2C]"
                        >
                          {message.email}
                        </a>
                        {' • '}
                        <a
                          href={`tel:${message.phone}`}
                          className="hover:text-[#E86A2C]"
                        >
                          {message.phone}
                        </a>
                      </div>
                      <p className="text-gray-700">{message.message}</p>
                      <p className="text-xs text-gray-400">
                        {t('receivedAt')}:{' '}
                        {new Date(message.created_at).toLocaleString(locale)}
                      </p>
                    </div>
                    <MessageActions message={message} />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center">
              <p className="text-gray-500">{t('noMessages')}</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
