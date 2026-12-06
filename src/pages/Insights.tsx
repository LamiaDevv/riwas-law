import { useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react';
import { useScrollReveal } from '@/lib/animations';
import { usePageTitle } from '@/lib/navigation';
import { ARTICLES } from '@/data/content';

export default function Insights() {
  usePageTitle('المقالات والرؤى القانونية');
  const rootRef = useRef<HTMLDivElement>(null);
  useScrollReveal(rootRef);
  const [featured, ...rest] = ARTICLES;

  return (
    <div ref={rootRef}>
      <section className="relative flex min-h-[55vh] items-end overflow-hidden bg-coal pb-20 pt-40">
        <div data-parallax="0.3" className="absolute inset-0 scale-125">
          <img
            src="https://images.pexels.com/photos/6077797/pexels-photo-6077797.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt=""
            className="h-full w-full object-cover opacity-35"
            loading="lazy"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-coal via-coal/60 to-coal/30" />
        <div className="container-lux relative z-10">
          <p data-reveal className="eyebrow">
            <span className="gold-line" />
            المقالات والرؤى القانونية
          </p>
          <h1 data-reveal className="heading-font mt-6 max-w-3xl text-5xl leading-[1.4] text-ivory md:text-6xl">
            قراءة قانونية لأخبار المملكة الكبرى
          </h1>
        </div>
      </section>

      <section className="bg-ivory py-24 lg:py-32">
        <div className="container-lux">
          {/* Featured */}
          <Link to={`/insights/${featured.slug}`} data-reveal className="group grid items-center gap-10 lg:grid-cols-2">
            <div className="slow-zoom overflow-hidden">
              <img src={featured.image} alt={featured.title} className="aspect-[16/10] w-full object-cover" loading="lazy" />
            </div>
            <div>
              <p className="text-xs tracking-widest2 text-champagne-dark">
                {featured.category} — {featured.date} — {featured.readTime}
              </p>
              <h2 className="heading-font mt-5 text-3xl leading-[1.7] text-coal transition-colors duration-300 group-hover:text-champagne-dark md:text-4xl">
                {featured.title}
              </h2>
              <p className="mt-6 text-base leading-[2] text-coal-muted">{featured.excerpt}</p>
              <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-champagne-dark">
                اقرأ المقال
                <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1.5" />
              </span>
            </div>
          </Link>

          <div data-reveal className="my-16 h-px bg-coal/10" />

          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((article) => (
              <Link key={article.slug} to={`/insights/${article.slug}`} data-reveal className="group">
                <div className="slow-zoom overflow-hidden">
                  <img src={article.image} alt={article.title} className="aspect-[4/3] w-full object-cover" loading="lazy" />
                </div>
                <p className="mt-6 text-xs tracking-widest2 text-champagne-dark">
                  {article.category} — {article.date}
                </p>
                <h3 className="heading-font mt-3 text-xl leading-[1.8] text-coal transition-colors duration-300 group-hover:text-champagne-dark">
                  {article.title}
                </h3>
                <p className="mt-3 line-clamp-2 text-sm leading-[1.9] text-coal-muted">{article.excerpt}</p>
                <p className="mt-4 flex items-center gap-2 text-xs text-coal-muted/70">
                  <Clock className="h-3.5 w-3.5" />
                  {article.readTime}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function ArticleDetail() {
  const { slug } = useParams<{ slug: string }>();
  const article = ARTICLES.find((a) => a.slug === slug);
  const rootRef = useRef<HTMLDivElement>(null);
  useScrollReveal(rootRef);
  usePageTitle(article ? article.title : 'مقال غير موجود');

  if (!article) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ivory">
        <div className="text-center">
          <h1 className="heading-font text-4xl text-coal">لم نجد هذا المقال</h1>
          <Link to="/insights" className="btn-gold mt-8 inline-flex">
            <ArrowRight className="h-4 w-4" />
            العودة إلى المقالات
          </Link>
        </div>
      </div>
    );
  }

  const others = ARTICLES.filter((a) => a.slug !== slug).slice(0, 3);

  return (
    <div ref={rootRef}>
      <section className="relative flex min-h-[60vh] items-end overflow-hidden bg-coal pb-20 pt-40">
        <div data-parallax="0.3" className="absolute inset-0 scale-125">
          <img src={article.image} alt="" className="h-full w-full object-cover opacity-35" loading="lazy" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-coal via-coal/60 to-coal/30" />
        <div className="container-lux relative z-10">
          <p data-reveal className="text-xs tracking-widest2 text-champagne">
            {article.category} — {article.date} — {article.readTime}
          </p>
          <h1 data-reveal className="heading-font mt-6 max-w-4xl text-4xl leading-[1.6] text-ivory md:text-5xl">
            {article.title}
          </h1>
        </div>
      </section>

      <article className="bg-ivory py-24">
        <div className="container-lux max-w-3xl">
          <div data-reveal className="space-y-8">
            {article.body.map((paragraph, i) => (
              <p key={i} className={`leading-[2.2] ${i === 0 ? 'text-xl text-coal md:text-2xl' : 'text-lg text-coal-muted'}`}>
                {paragraph}
              </p>
            ))}
          </div>

          <div data-reveal className="mt-16 border-r-2 border-champagne bg-ivory-dark/50 p-10">
            <p className="heading-font text-xl leading-[1.9] text-coal">
              هذه المادة للإرشاد العام ولا تُغني عن استشارة نظامية بموضوعكم المحدد. تواصلوا معنا لمناقشة تفاصيل
              قضيتكم بسرية تامة.
            </p>
            <Link to="/contact" className="btn-solid mt-8 inline-flex group">
              احجز استشارتك
              <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
            </Link>
          </div>
        </div>
      </article>

      <section className="bg-ivory-dark/50 py-20">
        <div className="container-lux">
          <h2 data-reveal className="heading-font text-3xl text-coal">مقالات ذات صلة</h2>
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {others.map((other) => (
              <Link key={other.slug} to={`/insights/${other.slug}`} data-reveal className="group">
                <div className="slow-zoom overflow-hidden">
                  <img src={other.image} alt={other.title} className="aspect-[4/3] w-full object-cover" loading="lazy" />
                </div>
                <h3 className="heading-font mt-5 text-lg leading-[1.8] text-coal transition-colors duration-300 group-hover:text-champagne-dark">
                  {other.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
