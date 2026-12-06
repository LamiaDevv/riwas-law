import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ChevronDown, Phone } from 'lucide-react';
import { gsap, useGsapReady } from '@/lib/gsap';
import { useScrollReveal } from '@/lib/animations';
import { usePageTitle } from '@/lib/navigation';
import { isIntroPending } from '@/lib/intro';
import { SERVICES, ARTICLES, CONTACT } from '@/data/content';

const BASE = import.meta.env.BASE_URL;
const HERO_VIDEO = `${BASE}videos/hero-building.mp4`;
const HERO_POSTER = `${BASE}videos/hero-poster.jpg`;
const CITY_VIDEO = `${BASE}videos/city-skyscrapers.mp4`;

const STATS = [
  { value: '+٢٥', label: 'عاماً من الريادة القانونية' },
  { value: '+١٢٠٠', label: 'قضية وموافقة ناجحة' },
  { value: '٩٨٪', label: 'نسبة رضا العملاء' },
  { value: '+٤٠', label: 'محامياً ومستشاراً' },
];

export default function Home() {
  usePageTitle('الرئيسية');
  const rootRef = useRef<HTMLElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const [videoReady, setVideoReady] = useState(false);

  useScrollReveal(rootRef);

  useGsapReady(() => {
    const intro = isIntroPending();
    const words = heroTitleRef.current?.querySelectorAll('[data-word]');
    if (words && words.length) {
      gsap.fromTo(
        words,
        { opacity: 0, y: '110%' },
        { opacity: 1, y: 0, duration: 1.2, stagger: 0.1, ease: 'power4.out', delay: intro ? 2.6 : 0.3 }
      );
    }
    gsap.fromTo(
      '[data-hero-fade]',
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 1, stagger: 0.15, ease: 'power3.out', delay: intro ? 3.3 : 0.9 }
    );
    gsap.to('[data-hero-scale]', {
      scale: 1.12,
      ease: 'none',
      scrollTrigger: { trigger: heroRef.current, start: 'top top', end: 'bottom top', scrub: true },
    });
  });

  return (
    <div ref={rootRef as React.RefObject<HTMLDivElement>}>
      {/* ============ CINEMATIC FULL-SCREEN VIDEO HERO ============ */}
      <section ref={heroRef} className="relative h-screen min-h-[640px] overflow-hidden bg-coal" aria-label="مقدمة الموقع">
        <div data-hero-scale className="absolute inset-0 will-change-transform">
          <video
            className={`h-full w-full object-cover transition-opacity duration-1000 ${videoReady ? 'opacity-100' : 'opacity-0'}`}
            src={HERO_VIDEO}
            poster={HERO_POSTER}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            onCanPlay={() => setVideoReady(true)}
            aria-hidden="true"
          />
        </div>
        <div className="hero-vignette absolute inset-0" aria-hidden="true" />

        <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
          <p data-hero-fade className="eyebrow justify-center text-champagne">
            <span className="gold-line" />
            مكتب محاماة سعودي بمعايير عالمية
            <span className="gold-line" />
          </p>

          <h1
            ref={heroTitleRef}
            className="heading-font mt-8 max-w-4xl text-5xl leading-[1.35] text-ivory sm:text-6xl md:text-7xl md:leading-[1.3]"
          >
            <span className="inline-block overflow-hidden pb-2">
              <span data-word className="inline-block">نصنع</span>
            </span>{' '}
            <span className="inline-block overflow-hidden pb-2">
              <span data-word className="inline-block">للحق</span>
            </span>{' '}
            <span className="inline-block overflow-hidden pb-2">
              <span data-word className="inline-block text-champagne">طريقاً</span>
            </span>
            <br />
            <span className="inline-block overflow-hidden pb-2">
              <span data-word className="inline-block">ونمنح</span>
            </span>{' '}
            <span className="inline-block overflow-hidden pb-2">
              <span data-word className="inline-block">الثقة</span>
            </span>{' '}
            <span className="inline-block overflow-hidden pb-2">
              <span data-word className="inline-block text-champagne">أساساً</span>
            </span>
          </h1>

          <div data-hero-fade className="mt-12 flex flex-col items-center gap-4 sm:flex-row">
            <Link to="/services" className="btn-solid group">
              اكتشف خدماتنا
              <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
            </Link>
            <a href={CONTACT.phoneHref} className="btn-gold">
              <Phone className="h-4 w-4" />
              اتصل بنا الآن
            </a>
          </div>
        </div>

        <div data-hero-fade className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-ivory/60">
          <ChevronDown className="h-6 w-6 animate-bounce" aria-hidden="true" />
        </div>
      </section>

      {/* ============ INTRO / MANIFESTO ============ */}
      <section className="bg-ivory py-24 lg:py-36" aria-label="عن المكتب">
        <div className="container-lux grid items-center gap-16 lg:grid-cols-2">
          <div>
            <p data-reveal className="eyebrow">
              <span className="gold-line" />
              رِوَاس — اسمٌ يعني الجبال الراسخة
            </p>
            <h2 data-reveal className="heading-font mt-6 text-4xl leading-[1.5] text-coal md:text-5xl md:leading-[1.5]">
              حين يكون الحق حاضراً،<br />
              <span className="text-champagne-dark">نصنع له الطريق</span> الذي يوصله.
            </h2>
            <p data-reveal className="mt-8 max-w-xl text-lg leading-[2] text-coal-muted">
              وُلد رِوَاس من قناعة راسخة: أن المحاماة ليست معارك كلامية، بل صنعة رصينة تجمع فقه النظام إلى عمق
              الخبرة، وتقدّم لعملائنا راحة البال في أصعب مواطن القرار. من قلب الرياض، نرافق شركات وأفراداً في
              أهم ملفاتهم القانونية بمعايير تضاهي كبرى المكاتب العالمية.
            </p>
            <div data-reveal className="mt-10">
              <Link to="/about" className="btn-gold group">
                تعرّف على قصتنا
                <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
              </Link>
            </div>
          </div>

          <div data-reveal className="slow-zoom relative overflow-hidden">
            <img
              src="https://images.pexels.com/photos/7876144/pexels-photo-7876144.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="محامون في اجتماع عمل داخل مكتب رِوَاس"
              className="aspect-[4/3] w-full object-cover"
              loading="lazy"
            />
            <div className="absolute -bottom-6 -left-6 hidden bg-coal px-10 py-8 md:block">
              <p className="heading-font text-5xl text-champagne">٢٥+</p>
              <p className="mt-2 text-xs tracking-widest2 text-ivory/70">عاماً من العطاء القانوني</p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="container-lux mt-24 lg:mt-32">
          <div className="grid grid-cols-2 gap-px overflow-hidden bg-coal/10 lg:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} data-reveal className="bg-ivory px-6 py-12 text-center transition-colors duration-500 hover:bg-ivory-dark/60">
                <p className="heading-font text-5xl text-coal">{s.value}</p>
                <p className="mt-4 text-sm text-coal-muted">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CINEMATIC CITY INTERLUDE ============ */}
      <section className="relative flex h-[70vh] min-h-[480px] items-center overflow-hidden bg-coal" aria-hidden="true">
        <div data-parallax="0.35" className="absolute inset-0 scale-125 will-change-transform">
          <video className="h-full w-full object-cover opacity-50" src={CITY_VIDEO} autoPlay muted loop playsInline preload="metadata" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-coal/80 via-coal/40 to-coal/80" />
        <div className="container-lux relative z-10 text-center">
          <p data-reveal className="eyebrow justify-center">
            <span className="gold-line" />
            حضورٌ يمتد عبر القطاعات كلها
            <span className="gold-line" />
          </p>
          <h2 data-reveal className="heading-font mx-auto mt-8 max-w-3xl text-4xl leading-[1.6] text-ivory md:text-5xl">
            الخبرة التي تثق بها كبرى الشركات،<br />
            والعناية التي يستحقها كل فرد.
          </h2>
        </div>
      </section>

      {/* ============ SERVICES ============ */}
      <section className="bg-ivory py-24 lg:py-36" aria-label="خدماتنا القانونية">
        <div className="container-lux">
          <div className="mx-auto max-w-2xl text-center">
            <p data-reveal className="eyebrow justify-center">
              <span className="gold-line" />
              خدماتنا القانونية
              <span className="gold-line" />
            </p>
            <h2 data-reveal className="heading-font mt-6 text-4xl leading-[1.5] text-coal md:text-5xl">
              سبعة ميادين من الإتقان
            </h2>
            <p data-reveal className="mt-6 text-lg leading-[2] text-coal-muted">
              تغطي ممارساتنا دورة حياة منشأتك القانونية كاملة — من التأسيس إلى التقاضي.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, i) => (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                data-reveal
                className={`card-frame group flex flex-col p-10 ${i === 0 ? 'md:col-span-2 lg:col-span-1' : ''}`}
              >
                <span className="heading-font text-4xl text-champagne/60 transition-colors duration-500 group-hover:text-champagne">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="heading-font mt-6 text-2xl text-coal">{service.title}</h3>
                <p className="mt-4 flex-1 text-sm leading-[1.9] text-coal-muted">{service.short}</p>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-champagne-dark">
                  اقرأ التفاصيل
                  <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1.5" />
                </span>
              </Link>
            ))}

            <div data-reveal className="flex flex-col items-start justify-center bg-coal p-10">
              <h3 className="heading-font text-2xl leading-[1.7] text-ivory">
                لم تجد ما يطابق قضيتك؟
              </h3>
              <p className="mt-4 text-sm leading-[1.9] text-ivory/70">
                اتصل بنا لتمنحك رأياً أولياً في موضوعك خلال جلسة استشارية واحدة.
              </p>
              <Link to="/contact" className="btn-gold mt-8">
                احجز استشارة
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============ INSIGHTS PREVIEW ============ */}
      <section className="bg-ivory-dark/50 py-24 lg:py-32" aria-label="أحدث المقالات">
        <div className="container-lux">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p data-reveal className="eyebrow">
                <span className="gold-line" />
                الرؤى القانونية
              </p>
              <h2 data-reveal className="heading-font mt-6 text-4xl text-coal md:text-5xl">آخر ما كتبنا</h2>
            </div>
            <Link data-reveal to="/insights" className="btn-gold group">
              جميع المقالات
              <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
            </Link>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {ARTICLES.slice(0, 3).map((article) => (
              <Link key={article.slug} to={`/insights/${article.slug}`} data-reveal className="group">
                <div className="slow-zoom overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="aspect-[4/3] w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <p className="mt-6 text-xs tracking-widest2 text-champagne-dark">
                  {article.category} — {article.readTime}
                </p>
                <h3 className="heading-font mt-3 text-xl leading-[1.8] text-coal transition-colors duration-300 group-hover:text-champagne-dark">
                  {article.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="bg-coal py-24 lg:py-32" aria-label="دعوة للتواصل">
        <div className="container-lux text-center">
          <p data-reveal className="eyebrow justify-center">
            <span className="gold-line" />
            الخطوة القادمة
            <span className="gold-line" />
          </p>
          <h2 data-reveal className="heading-font mx-auto mt-8 max-w-3xl text-4xl leading-[1.6] text-ivory md:text-5xl">
            قضيتك تستحق أن تُروى لأذنٍ تفهمها
          </h2>
          <p data-reveal className="mx-auto mt-8 max-w-xl text-lg leading-[2] text-ivory/70">
            احجز جلسة استشارية سرية مع أحد مستشارينا، وسنخرج فيها بخارطة طريق واضحة — قبل أي التزام.
          </p>
          <div data-reveal className="mt-12">
            <Link to="/contact" className="btn-solid group">
              احجز استشارتك الآن
              <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
