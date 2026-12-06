import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, ArrowUp } from 'lucide-react';
import { NAV_LINKS, SERVICES, CONTACT } from '@/data/content';

export default function Footer() {
  return (
    <footer className="bg-coal text-ivory">
      <div className="container-lux grid gap-14 py-20 md:grid-cols-2 lg:grid-cols-4 lg:py-24">
        <div>
          <p className="heading-font text-3xl text-champagne">رِوَاس</p>
          <p className="mt-1 text-xs tracking-widest2 text-ivory/50">للمحاماة والاستشارات القانونية</p>
          <p className="mt-6 max-w-xs text-sm leading-[1.9] text-ivory/70">
            مكتب سعودي رائد يمارس المحاماة بمعايير عالمية، ويمنح قضيتك العناية التي تستحقها من اللحظة الأولى.
          </p>
          <p className="heading-font mt-8 text-lg leading-[2] text-champagne/90">
            «نصنع للحق طريقاً<br />ونمنح الثقة أساساً»
          </p>
        </div>

        <nav aria-label="روابط الموقع">
          <p className="text-sm font-bold tracking-widest2 text-champagne">روابط الموقع</p>
          <ul className="mt-6 space-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-sm text-ivory/70 transition-colors duration-300 hover:text-champagne">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="الخدمات">
          <p className="text-sm font-bold tracking-widest2 text-champagne">خدماتنا</p>
          <ul className="mt-6 space-y-3">
            {SERVICES.slice(0, 6).map((s) => (
              <li key={s.slug}>
                <Link
                  to={`/services/${s.slug}`}
                  className="text-sm text-ivory/70 transition-colors duration-300 hover:text-champagne"
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-sm font-bold tracking-widest2 text-champagne">تواصل معنا</p>
          <ul className="mt-6 space-y-4 text-sm text-ivory/70">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-champagne" />
              <span>{CONTACT.address}</span>
            </li>
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-champagne" />
              <a href={CONTACT.phoneHref} dir="ltr" className="transition-colors hover:text-champagne">
                {CONTACT.phone}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-champagne" />
              <a href={`mailto:${CONTACT.email}`} className="transition-colors hover:text-champagne">
                {CONTACT.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-champagne" />
              <span>{CONTACT.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="container-lux flex flex-col items-center justify-between gap-4 py-6 text-xs text-ivory/40 md:flex-row">
          <p>© {new Date().getFullYear()} رِوَاس للمحاماة والاستشارات القانونية — جميع الحقوق محفوظة</p>
          <p className="mt-2 text-[11px] text-ivory/35">موقع تجريبي لمشروع تصميم — الأسماء والأرقام والمحتوى افتراضية.</p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 transition-colors duration-300 hover:text-champagne"
            aria-label="العودة إلى الأعلى"
          >
            العودة إلى الأعلى
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
