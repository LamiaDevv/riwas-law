import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { NAV_LINKS, CONTACT } from '@/data/content';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.classList.toggle('nav-open', open);
    return () => document.body.classList.remove('nav-open');
  }, [open]);

  const dark = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        dark ? 'bg-coal/95 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.7)] backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="container-lux flex h-20 items-center justify-between md:h-24">
        <Link to="/" className="group flex items-center gap-3" aria-label="رِوَاس — الرئيسية">
          <svg viewBox="0 0 64 64" className="h-10 w-10 transition-transform duration-500 group-hover:rotate-6" aria-hidden="true">
            <rect width="64" height="64" rx="10" className="fill-champagne" />
            <path
              d="M20 46V18h13c5 0 9 3 9 8 0 4-3 7-7 8l9 12h-7l-8-11h-3v11h-6zm6-16h6.5c2.5 0 4.5-1.5 4.5-4s-2-4-4.5-4H26v8z"
              className="fill-coal"
            />
          </svg>
          <span className="leading-tight">
            <span className={`heading-font block text-2xl tracking-wide transition-colors duration-500 ${dark ? 'text-champagne' : 'text-ivory'}`}>
              رِوَاس
            </span>
            <span className={`block text-[10px] tracking-widest2 transition-colors duration-500 ${dark ? 'text-ivory/60' : 'text-ivory/70'}`}>
              للمحاماة والاستشارات القانونية
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="التنقل الرئيسي">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `relative text-sm transition-colors duration-300 hover:text-champagne ${
                  dark ? 'text-ivory/85' : 'text-ivory'
                } ${isActive ? 'text-champagne' : ''}`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  <span
                    className={`absolute -bottom-2 right-0 h-px bg-champagne transition-all duration-500 ${
                      isActive ? 'w-full' : 'w-0'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href={CONTACT.phoneHref}
            dir="ltr"
            className={`hidden items-center gap-2 text-sm transition-colors duration-300 hover:text-champagne md:flex ${
              dark ? 'text-ivory/85' : 'text-ivory'
            }`}
          >
            <Phone className="h-4 w-4" />
            <span>{CONTACT.phone}</span>
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            className={`inline-flex h-11 w-11 items-center justify-center border transition-colors duration-300 lg:hidden ${
              dark ? 'border-ivory/20 text-ivory' : 'border-ivory/30 text-ivory'
            }`}
            aria-label={open ? 'إغلاق القائمة' : 'فتح القائمة'}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        className={`fixed inset-0 top-20 z-40 bg-coal transition-all duration-500 lg:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <nav className="container-lux flex flex-col gap-2 py-10" aria-label="قائمة الجوال">
          {NAV_LINKS.map((link, i) => (
            <NavLink
              key={link.to}
              to={link.to}
              style={{ transitionDelay: open ? `${i * 40}ms` : '0ms' }}
              className={({ isActive }) =>
                `heading-font border-b border-ivory/10 py-4 text-2xl transition-all duration-500 ${
                  open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                } ${isActive ? 'text-champagne' : 'text-ivory'}`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <a href={CONTACT.phoneHref} dir="ltr" className="mt-6 flex items-center gap-3 text-champagne">
            <Phone className="h-4 w-4" />
            <span className="text-sm tracking-widest">{CONTACT.phone}</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
