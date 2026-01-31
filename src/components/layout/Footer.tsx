'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Phone, Mail, MapPin, Facebook, Instagram } from 'lucide-react';

export function Footer() {
  const t = useTranslations('footer');
  const tNav = useTranslations('nav');
  const tContact = useTranslations('contact');

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1B3A5F] text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-6 w-6 text-[#1B3A5F]"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <line x1="12" y1="3" x2="12" y2="21" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold">
                  EURL <span className="text-[#E86A2C]">APF</span>
                </span>
                <span className="text-[10px] uppercase tracking-wider text-gray-300">
                  Ayadi Porte et Fenêtre
                </span>
              </div>
            </div>
            <p className="text-sm text-gray-300">{t('description')}</p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">{t('quickLinks')}</h3>
            <nav className="flex flex-col gap-2">
              <Link
                href="/"
                className="text-sm text-gray-300 transition-colors hover:text-[#E86A2C]"
              >
                {tNav('home')}
              </Link>
              <Link
                href="/products"
                className="text-sm text-gray-300 transition-colors hover:text-[#E86A2C]"
              >
                {tNav('products')}
              </Link>
              <Link
                href="/contact"
                className="text-sm text-gray-300 transition-colors hover:text-[#E86A2C]"
              >
                {tNav('contact')}
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">{t('contactInfo')}</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#E86A2C]" />
                <span className="text-sm text-gray-300">
                  {tContact('addressValue')}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 flex-shrink-0 text-[#E86A2C]" />
                <div className="flex flex-col text-sm text-gray-300">
                  <a href="tel:+213560017637" className="hover:text-white">
                    0560 01 76 37
                  </a>
                  <a href="tel:+213560017634" className="hover:text-white">
                    0560 01 76 34
                  </a>
                  <a href="tel:+213560017632" className="hover:text-white">
                    0560 01 76 32
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 flex-shrink-0 text-[#E86A2C]" />
                <a
                  href="mailto:ayadiportefenetre@gmail.com"
                  className="text-sm text-gray-300 hover:text-white"
                >
                  ayadiportefenetre@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">{t('followUs')}</h3>
            <div className="flex gap-3">
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-[#E86A2C]"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-[#E86A2C]"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 border-t border-white/10 pt-8 text-center">
          <p className="text-sm text-gray-300">
            © {currentYear} EURL APF - Ayadi Porte et Fenêtre. {t('rights')}.
          </p>
        </div>
      </div>
    </footer>
  );
}
