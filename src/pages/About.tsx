import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Scale, Gem, Handshake, Compass } from 'lucide-react';
import { useScrollReveal } from '@/lib/animations';
import { usePageTitle } from '@/lib/navigation';

const VALUES = [
  {
    icon: Scale,
    title: 'الرسالة',
    text: 'أن نكون المرجع القانوني الذي يُقاس به الإتقان في المملكة؛ نصنع للحق طريقاً منهجياً ويحفظ لعملائنا وقتهم ومصالحهم.',
  },
  {
    icon: Gem,
    title: 'القيم',
    text: 'الأمانة قبل المصلحة، والعمق قبل السرعة، والخصوصية التامة في كل ما يُوكل إلينا — بلا مساومة.',
  },
  {
    icon: Handshake,
    title: 'الوعد',
    text: 'لا نعد بما لا نستطيع، ونمضي مع كل قضية وكأنها القضية الوحيدة في ملفاتنا. هذا ما يمنح الثقة أساساً.',
  },
];

export default function About() {
  usePageTitle('من نحن');
  const rootRef = useRef<HTMLDivElement>(null);
  useScrollReveal(rootRef);

  return (
    <div ref={rootRef}>
      {/* Page hero */}
      <section className="relative flex min-h-[55vh] items-end overflow-hidden bg-coal pb-20 pt-40">
        <div data-parallax="0.3" className="absolute inset-0 scale-125">
          <img
            src="https://images.pexels.com/photos/32266774/pexels-photo-32266774.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt=""
            className="h-full w-full object-cover opacity-40"
            loading="lazy"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-coal via-coal/60 to-coal/30" />
        <div className="container-lux relative z-10">
          <p data-reveal className="eyebrow">
            <span className="gold-line" />
            من نحن
          </p>
          <h1 data-reveal className="heading-font mt-6 max-w-3xl text-5xl leading-[1.4] text-ivory md:text-6xl">
            قصة مكتبٍ وُلد من قناعة
          </h1>
        </div>
      </section>

      {/* Story */}
      <section className="bg-ivory py-24 lg:py-32">
        <div className="container-lux grid gap-16 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <h2 data-reveal className="heading-font text-3xl leading-[1.7] text-coal md:text-4xl">
              «رِوَاس» اسمٌ أطلقنا لكناه لأنه يجسّد ما نسعى إليه: الرسوخ.
            </h2>
            <div data-reveal className="mt-10 space-y-6 text-lg leading-[2.1] text-coal-muted">
              <p>
                بدأت رحلتنا عام ٢٠٠١ بمكتب صغير في الرياض، وحملنا منذ اليوم الأول إيماناً بأن العميل لا يبحث عن
                محامٍ يترافع فحسب، بل عن شريك قانوني يفهم عمله، ويتوقّع مخاطره، ويحرس مصلحته كما تحرس مصلحته.
              </p>
              <p>
                اليوم، يضم رِوَاس نخبةً من المحامين والمستشارين القانونيين الذين قادوا بعضاً من أكبر القضايا
                التجارية والتحكيمية في المملكة، وواكبوا تشريعات رؤية ٢٠٣٠ في أبرز قطاعاتها: الاستثمار، العقار،
                الطاقة، والتقنية.
              </p>
              <p>
                نحن لن نعدكم بنتائج قبل أن نقرأ ملفاتكم، لكننا نعدكم بشيءٍ أثبتّه لنا الزمن: منهجية عمل صارمة،
                وصراحة في الرأي، وعناية استثنائية بكل تفصيلة في قضيتكم.
              </p>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div data-reveal className="slow-zoom overflow-hidden">
              <img
                src="https://images.pexels.com/photos/8112107/pexels-photo-8112107.jpeg?auto=compress&cs=tinysrgb&w=900"
                alt="محامٍ يعمل على مستندات قانونية"
                className="aspect-[3/4] w-full object-cover"
                loading="lazy"
              />
            </div>
            <div data-reveal className="mt-8 border-r-2 border-champagne pr-6">
              <p className="heading-font text-2xl leading-[1.9] text-coal">
                «العناية بالتفاصيل ليست أسلوب عمل عندنا، بل هي العمل ذاته.»
              </p>
              <p className="mt-4 text-sm text-coal-muted">— الأستاذ عبدالله الراشد، المؤسس</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-coal py-24 lg:py-32">
        <div className="container-lux">
          <div className="mx-auto max-w-2xl text-center">
            <p data-reveal className="eyebrow justify-center">
              <span className="gold-line" />
              ما الذي يحركنا
            </p>
            <h2 data-reveal className="heading-font mt-6 text-4xl leading-[1.5] text-ivory md:text-5xl">
              ثلاثة مبادئ لا نحيد عنها
            </h2>
          </div>

          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {VALUES.map((v) => (
              <div
                key={v.title}
                data-reveal
                className="border border-ivory/10 p-10 transition-all duration-500 hover:border-champagne/50 hover:bg-ivory/5"
              >
                <v.icon className="h-8 w-8 text-champagne" strokeWidth={1.25} />
                <h3 className="heading-font mt-6 text-2xl text-ivory">{v.title}</h3>
                <p className="mt-4 text-sm leading-[2] text-ivory/70">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey */}
      <section className="bg-ivory py-24 lg:py-32">
        <div className="container-lux">
          <p data-reveal className="eyebrow">
            <span className="gold-line" />
            محطات الرحلة
          </p>
          <h2 data-reveal className="heading-font mt-6 text-4xl text-coal md:text-5xl">خمسة وعشرون عاماً في خمس محطات</h2>

          <div className="mt-16 space-y-0 border-r border-coal/15">
            {[
              { year: '٢٠٠١', title: 'البداية', text: 'تأسيس المكتب في الرياض بفريق من ثلاثة محامين وإيمان واحد.' },
              { year: '٢٠٠٩', title: 'التوسع التجاري', text: 'افتتاح قسم التقاضي التجاري وتمثيل أول قضايا مليارية.' },
              { year: '٢٠١٥', title: 'التحكيم الدولي', text: 'انضمام مستشارين دوليين وإدارة أول ملف تحكيم عبر حدود.' },
              { year: '٢٠٢٠', title: 'العقار والاستثمار', text: 'مواكبة الطفرة العقارية وإطلاق قسم الشركات والاستثمار.' },
              { year: '٢٠٢٥', title: 'رِوَاس اليوم', text: 'أربعون محامياً ومستشاراً، وثقة تتجدد من عميلٍ لآخر.' },
            ].map((m, i) => (
              <div key={m.year} data-reveal className="relative flex gap-8 pb-12 pr-10 last:pb-0">
                <span className="absolute -right-[7px] top-2 h-3.5 w-3.5 rounded-full border-2 border-champagne bg-ivory" />
                <div>
                  <p className="heading-font text-3xl text-champagne-dark">{m.year}</p>
                  <h3 className="heading-font mt-2 text-xl text-coal">{m.title}</h3>
                  <p className="mt-2 max-w-xl text-sm leading-[1.9] text-coal-muted">{m.text}</p>
                  {i === 4 && <span className="sr-only">نهاية الجدول الزمني</span>}
                </div>
              </div>
            ))}
          </div>

          <div data-reveal className="mt-16 flex flex-col items-start gap-6 sm:flex-row">
            <Link to="/team" className="btn-solid group">
              تعرّف على فريقنا
              <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
            </Link>
            <Link to="/contact" className="btn-gold group">
              <Compass className="h-4 w-4" />
             ابدأ حواراً معنا
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
