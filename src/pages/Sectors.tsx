import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Building2, Factory, Landmark, Briefcase, ShoppingBag, HeartPulse } from 'lucide-react';
import { useScrollReveal } from '@/lib/animations';
import { usePageTitle } from '@/lib/navigation';
import { SECTORS } from '@/data/content';

const SECTOR_ICONS = [Landmark, Building2, Briefcase, Factory, ShoppingBag, HeartPulse];

export default function Sectors() {
  usePageTitle('قطاعات الأعمال');
  const rootRef = useRef<HTMLDivElement>(null);
  useScrollReveal(rootRef);

  return (
    <div ref={rootRef}>
      <section className="relative flex min-h-[55vh] items-end overflow-hidden bg-coal pb-20 pt-40">
        <div data-parallax="0.3" className="absolute inset-0 scale-125">
          <img
            src="https://images.pexels.com/photos/30811967/pexels-photo-30811967.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt=""
            className="h-full w-full object-cover opacity-35"
            loading="lazy"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-coal via-coal/60 to-coal/30" />
        <div className="container-lux relative z-10">
          <p data-reveal className="eyebrow">
            <span className="gold-line" />
            قطاعات الأعمال
          </p>
          <h1 data-reveal className="heading-font mt-6 max-w-3xl text-5xl leading-[1.4] text-ivory md:text-6xl">
            نعرف قطاعك بقدر ما نعرف القانون
          </h1>
          <p data-reveal className="mt-6 max-w-2xl text-lg leading-[2] text-ivory/70">
            الخبرة القانونية وحدها لا تكفي؛ لذلك خصصنا فرقاً تفهم طبيعة كل قطاع ونظامه وتحدياته.
          </p>
        </div>
      </section>

      <section className="bg-ivory py-24 lg:py-32">
        <div className="container-lux grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {SECTORS.map((sector, i) => {
            const Icon = SECTOR_ICONS[i % SECTOR_ICONS.length];
            return (
              <div key={sector.title} data-reveal className="card-frame group p-10">
                <span className="flex h-14 w-14 items-center justify-center border border-champagne/40 text-champagne-dark transition-all duration-500 group-hover:bg-champagne group-hover:text-coal">
                  <Icon className="h-6 w-6" strokeWidth={1.5} />
                </span>
                <h2 className="heading-font mt-8 text-2xl text-coal">{sector.title}</h2>
                <p className="mt-4 text-sm leading-[2] text-coal-muted">{sector.description}</p>
              </div>
            );
          })}
        </div>

        <div className="container-lux mt-20">
          <div data-reveal className="grid items-center gap-10 bg-coal p-12 lg:grid-cols-2 lg:p-16">
            <h2 className="heading-font text-3xl leading-[1.7] text-ivory md:text-4xl">
              قطاعك غير مذكور؟
              <br />
              <span className="text-champagne">قانونه يظل واحداً — وعنايتنا له تفاصيل.</span>
            </h2>
            <p className="text-base leading-[2] text-ivory/70">
              سواء كنتم في التعليم، اللوجستيات، الإعلام، أو أي قطاع ناشئ، فمنظومتكم القانونية تستحق فريقاً يدرسها
              بعين الخبير. احجزوا جلسة تعارف بلا التزام، ولنخبركم كيف نرى ملفكم.
            </p>
          </div>
        </div>

        <div className="container-lux mt-16 text-center">
          <Link to="/contact" className="btn-solid group">
            تحدث إلى مستشار قطاعك
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
          </Link>
        </div>
      </section>
    </div>
  );
}
