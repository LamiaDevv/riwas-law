import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Linkedin } from 'lucide-react';
import { useScrollReveal } from '@/lib/animations';
import { usePageTitle } from '@/lib/navigation';
import { LAWYERS } from '@/data/content';

export default function Team() {
  usePageTitle('فريق المحامين');
  const rootRef = useRef<HTMLDivElement>(null);
  useScrollReveal(rootRef);

  return (
    <div ref={rootRef}>
      <section className="relative flex min-h-[55vh] items-end overflow-hidden bg-coal pb-20 pt-40">
        <div data-parallax="0.3" className="absolute inset-0 scale-125">
          <img
            src="https://images.pexels.com/photos/8112153/pexels-photo-8112153.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt=""
            className="h-full w-full object-cover opacity-35"
            loading="lazy"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-coal via-coal/60 to-coal/30" />
        <div className="container-lux relative z-10">
          <p data-reveal className="eyebrow">
            <span className="gold-line" />
            فريق المحامين
          </p>
          <h1 data-reveal className="heading-font mt-6 max-w-3xl text-5xl leading-[1.4] text-ivory md:text-6xl">
            عقولٌ تُدار بها أثقل القضايا
          </h1>
          <p data-reveal className="mt-6 max-w-2xl text-lg leading-[2] text-ivory/70">
            نخبة من المحامين والمستشارين تجمع بين عمق الخبرة السعودية وحداثة الممارسة العالمية.
          </p>
        </div>
      </section>

      <section className="bg-ivory py-24 lg:py-32">
        <div className="container-lux grid gap-10 md:grid-cols-2">
          {LAWYERS.map((lawyer) => (
            <article key={lawyer.name} data-reveal className="card-frame group overflow-hidden">
              <div className="slow-zoom overflow-hidden">
                <img
                  src={lawyer.photo}
                  alt={`صورة ${lawyer.name}`}
                  className="aspect-[4/5] w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="p-10">
                <h2 className="heading-font text-2xl leading-[1.7] text-coal">{lawyer.name}</h2>
                <p className="mt-2 text-sm tracking-widest2 text-champagne-dark">{lawyer.title}</p>
                <p className="mt-5 text-sm leading-[2] text-coal-muted">{lawyer.bio}</p>
                <div className="mt-8 flex items-center justify-between">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 text-sm font-medium text-champagne-dark transition-colors duration-300 hover:text-coal"
                  >
                    احجز موعداً
                    <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
                  </Link>
                  <a
                    href="#"
                    aria-label={`صفحة ${lawyer.name} المهنية`}
                    className="flex h-10 w-10 items-center justify-center border border-coal/15 text-coal-muted transition-colors duration-300 hover:border-champagne hover:text-champagne-dark"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-coal py-20 text-center">
        <div className="container-lux">
          <h2 data-reveal className="heading-font text-3xl leading-[1.7] text-ivory md:text-4xl">
            الفريق كامل في خدمة قضيتك الواحدة
          </h2>
          <div data-reveal className="mt-10">
            <Link to="/contact" className="btn-solid group">
              تواصل معنا
              <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
