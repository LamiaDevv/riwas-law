import { useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { useScrollReveal } from '@/lib/animations';
import { usePageTitle } from '@/lib/navigation';
import { SERVICES } from '@/data/content';

export default function Services() {
  usePageTitle('خدماتنا القانونية');
  const rootRef = useRef<HTMLDivElement>(null);
  useScrollReveal(rootRef);

  return (
    <div ref={rootRef}>
      <section className="relative flex min-h-[55vh] items-end overflow-hidden bg-coal pb-20 pt-40">
        <div data-parallax="0.3" className="absolute inset-0 scale-125">
          <img
            src="https://images.pexels.com/photos/7534216/pexels-photo-7534216.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt=""
            className="h-full w-full object-cover opacity-35"
            loading="lazy"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-coal via-coal/60 to-coal/30" />
        <div className="container-lux relative z-10">
          <p data-reveal className="eyebrow">
            <span className="gold-line" />
            خدماتنا القانونية
          </p>
          <h1 data-reveal className="heading-font mt-6 max-w-3xl text-5xl leading-[1.4] text-ivory md:text-6xl">
            سبعة ميادين من الإتقان القانوني
          </h1>
          <p data-reveal className="mt-6 max-w-2xl text-lg leading-[2] text-ivory/70">
            من قاعة المحكمة إلى غرفة التفاوض، تغطي ممارساتنا كل ما تحتاجه منشأتك وأعمالك من منظومة قانونية متكاملة.
          </p>
        </div>
      </section>

      <section className="bg-ivory py-24 lg:py-32">
        <div className="container-lux space-y-0">
          {SERVICES.map((service, i) => (
            <Link
              key={service.slug}
              to={`/services/${service.slug}`}
              data-reveal
              className="group grid items-center gap-8 border-b border-coal/10 py-12 transition-all duration-500 first:border-t hover:bg-ivory-dark/40 md:grid-cols-12 md:px-6"
            >
              <span className="heading-font text-5xl text-champagne/50 transition-colors duration-500 group-hover:text-champagne md:col-span-1">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h2 className="heading-font text-3xl text-coal md:col-span-4 md:text-4xl">{service.title}</h2>
              <p className="text-sm leading-[1.9] text-coal-muted md:col-span-6">{service.short}</p>
              <span className="hidden h-12 w-12 items-center justify-center rounded-full border border-champagne/50 text-champagne-dark transition-all duration-500 group-hover:bg-champagne group-hover:text-coal md:col-span-1 md:flex">
                <ArrowLeft className="h-5 w-5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-coal py-20 text-center">
        <div className="container-lux">
          <h2 data-reveal className="heading-font text-3xl leading-[1.7] text-ivory md:text-4xl">
            كل خدمة تستحق ملفاً يُقرأ بعناية — ابدأ القصة بملفّك.
          </h2>
          <div data-reveal className="mt-10">
            <Link to="/contact" className="btn-solid group">
              احجز استشارتك
              <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const service = SERVICES.find((s) => s.slug === slug);
  const rootRef = useRef<HTMLDivElement>(null);
  useScrollReveal(rootRef);
  usePageTitle(service ? service.title : 'خدمة غير موجودة');

  if (!service) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ivory">
        <div className="text-center">
          <h1 className="heading-font text-4xl text-coal">لم نجد هذه الخدمة</h1>
          <Link to="/services" className="btn-gold mt-8 inline-flex">
            <ArrowRight className="h-4 w-4" />
            العودة إلى الخدمات
          </Link>
        </div>
      </div>
    );
  }

  const others = SERVICES.filter((s) => s.slug !== slug).slice(0, 3);
  const index = SERVICES.findIndex((s) => s.slug === slug);

  return (
    <div ref={rootRef}>
      <section className="relative flex min-h-[55vh] items-end overflow-hidden bg-coal pb-20 pt-40">
        <div data-parallax="0.3" className="absolute inset-0 scale-125">
          <img
            src={`https://images.pexels.com/photos/${
              ['7876144', '8112134', '880671', '30811967', '7876093', '6077861', '8112153'][index % 7]
            }/pexels-photo-${
              ['7876144', '8112134', '880671', '30811967', '7876093', '6077861', '8112153'][index % 7]
            }.jpeg?auto=compress&cs=tinysrgb&w=1600`}
            alt=""
            className="h-full w-full object-cover opacity-35"
            loading="lazy"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-coal via-coal/60 to-coal/30" />
        <div className="container-lux relative z-10">
          <p data-reveal className="eyebrow">
            <span className="gold-line" />
            خدماتنا — {String(index + 1).padStart(2, '0')}
          </p>
          <h1 data-reveal className="heading-font mt-6 text-5xl leading-[1.4] text-ivory md:text-6xl">
            {service.title}
          </h1>
        </div>
      </section>

      <section className="bg-ivory py-24 lg:py-32">
        <div className="container-lux grid gap-16 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <h2 data-reveal className="heading-font text-3xl leading-[1.7] text-coal md:text-4xl">
              {service.short}
            </h2>
            <p data-reveal className="mt-8 text-lg leading-[2.1] text-coal-muted">
              {service.description}
            </p>

            <h3 data-reveal className="heading-font mt-14 text-2xl text-coal">نطاق الخدمة يشمل</h3>
            <ul className="mt-8 space-y-4">
              {service.points.map((point) => (
                <li key={point} data-reveal className="flex items-start gap-4 border-b border-coal/10 pb-4">
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-champagne/15">
                    <Check className="h-3.5 w-3.5 text-champagne-dark" />
                  </span>
                  <span className="text-base leading-[1.9] text-coal">{point}</span>
                </li>
              ))}
            </ul>

            <div data-reveal className="mt-14 flex flex-col gap-4 sm:flex-row">
              <Link to="/contact" className="btn-solid group">
                ناقش قضيتك معنا
                <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
              </Link>
              <Link to="/services" className="btn-gold">
                <ArrowRight className="h-4 w-4" />
                جميع الخدمات
              </Link>
            </div>
          </div>

          <aside className="lg:col-span-2">
            <div data-reveal className="bg-coal p-10">
              <p className="text-sm font-bold tracking-widest2 text-champagne">خدمات ذات صلة</p>
              <ul className="mt-8 space-y-6">
                {others.map((other) => (
                  <li key={other.slug}>
                    <Link to={`/services/${other.slug}`} className="group block">
                      <span className="heading-font text-xl text-ivory transition-colors duration-300 group-hover:text-champagne">
                        {other.title}
                      </span>
                      <p className="mt-2 text-xs leading-[1.8] text-ivory/60">{other.short}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
