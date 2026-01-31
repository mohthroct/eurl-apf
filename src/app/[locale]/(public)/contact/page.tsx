import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Card, CardContent } from '@/components/ui/card';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { ContactForm } from '@/components/public/ContactForm';

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('contact');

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

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Contact Form */}
          <Card className="border-none shadow-lg">
            <CardContent className="p-6 md:p-8">
              <ContactForm />
            </CardContent>
          </Card>

          {/* Contact Info */}
          <div className="space-y-6">
            <Card className="border-none shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-[#E86A2C]/10">
                    <MapPin className="h-6 w-6 text-[#E86A2C]" />
                  </div>
                  <div>
                    <h3 className="mb-2 font-semibold text-[#1B3A5F]">
                      {t('address')}
                    </h3>
                    <p className="text-gray-600">{t('addressValue')}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-[#E86A2C]/10">
                    <Phone className="h-6 w-6 text-[#E86A2C]" />
                  </div>
                  <div>
                    <h3 className="mb-2 font-semibold text-[#1B3A5F]">
                      {t('phones')}
                    </h3>
                    <div className="space-y-1 text-gray-600">
                      <a
                        href="tel:+213560017637"
                        className="block hover:text-[#E86A2C]"
                      >
                        0560 01 76 37
                      </a>
                      <a
                        href="tel:+213560017634"
                        className="block hover:text-[#E86A2C]"
                      >
                        0560 01 76 34
                      </a>
                      <a
                        href="tel:+213560017632"
                        className="block hover:text-[#E86A2C]"
                      >
                        0560 01 76 32
                      </a>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-[#E86A2C]/10">
                    <Mail className="h-6 w-6 text-[#E86A2C]" />
                  </div>
                  <div>
                    <h3 className="mb-2 font-semibold text-[#1B3A5F]">
                      {t('emailLabel')}
                    </h3>
                    <a
                      href="mailto:ayadiportefenetre@gmail.com"
                      className="text-gray-600 hover:text-[#E86A2C]"
                    >
                      ayadiportefenetre@gmail.com
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-[#E86A2C]/10">
                    <Clock className="h-6 w-6 text-[#E86A2C]" />
                  </div>
                  <div>
                    <h3 className="mb-2 font-semibold text-[#1B3A5F]">
                      {t('workingHours')}
                    </h3>
                    <p className="text-gray-600">{t('workingHoursValue')}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Map */}
        <div className="mt-12">
          <Card className="overflow-hidden border-none shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d26244.49677887887!2d-1.3646663!3d34.9530556!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd78c8a1ab8c6e8f%3A0x7f5f9f4a0b8c6e8f!2sHennaya%2C%20Algeria!5e0!3m2!1sen!2s!4v1234567890"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Location Map"
            />
          </Card>
        </div>
      </div>
    </div>
  );
}
