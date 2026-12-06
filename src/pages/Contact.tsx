import { useRef, useState, type FormEvent } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { useScrollReveal } from '@/lib/animations';
import { usePageTitle } from '@/lib/navigation';
import { submitContactMessage } from '@/lib/supabase';
import { SERVICES, CONTACT } from '@/data/content';

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

const initialForm = { name: '', phone: '', email: '', service: '', message: '' };

export default function Contact() {
  usePageTitle('تواصل معنا');
  const rootRef = useRef<HTMLDivElement>(null);
  useScrollReveal(rootRef);

  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const update = (key: keyof typeof initialForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    setErrorMsg('');
    try {
      await submitContactMessage({
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim() || undefined,
        service: form.service || undefined,
        message: form.message.trim(),
      });
      setStatus('success');
      setForm(initialForm);
    } catch {
      setStatus('error');
      setErrorMsg('تعذر إرسال رسالتك الآن. جرّب مرة أخرى أو اتصل بنا مباشرة.');
    }
  }

  const inputClass =
    'w-full border border-coal/20 bg-white px-5 py-4 text-base text-coal outline-none transition-all duration-300 placeholder:text-coal-muted/50 focus:border-champagne focus:ring-2 focus:ring-champagne/25';

  return (
    <div ref={rootRef}>
      <section className="relative flex min-h-[55vh] items-end overflow-hidden bg-coal pb-20 pt-40">
        <div data-parallax="0.3" className="absolute inset-0 scale-125">
          <img
            src="https://images.pexels.com/photos/14613819/pexels-photo-14613819.jpeg?auto=compress&cs=tinysrgb&w=1600"
            alt=""
            className="h-full w-full object-cover opacity-30"
            loading="lazy"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-coal via-coal/60 to-coal/30" />
        <div className="container-lux relative z-10">
          <p data-reveal className="eyebrow">
            <span className="gold-line" />
            تواصل معنا
          </p>
          <h1 data-reveal className="heading-font mt-6 max-w-3xl text-5xl leading-[1.4] text-ivory md:text-6xl">
            لنبدأ الحوار من رسالة واحدة
          </h1>
          <p data-reveal className="mt-6 max-w-2xl text-lg leading-[2] text-ivory/70">
            أخبرنا بتفاصيل موضوعك، وسيتواصل معك أحد مستشارينا خلال يوم عمل واحد.
          </p>
        </div>
      </section>

      <section className="bg-ivory py-24 lg:py-32">
        <div className="container-lux grid gap-16 lg:grid-cols-5">
          {/* Form */}
          <div className="lg:col-span-3">
            <h2 data-reveal className="heading-font text-3xl text-coal md:text-4xl">نموذج التواصل</h2>
            <p data-reveal className="mt-4 text-sm leading-[1.9] text-coal-muted">
              جميع المعلومات التي تشاركها معنا سرية تماماً ومحمية بأمانة المهنة.
            </p>

            {status === 'success' ? (
              <div data-reveal className="mt-10 flex flex-col items-start gap-6 border border-champagne/50 bg-white p-12">
                <CheckCircle2 className="h-12 w-12 text-champagne-dark" />
                <div>
                  <h3 className="heading-font text-2xl text-coal">وصلتنا رسالتك بنجاح</h3>
                  <p className="mt-3 text-sm leading-[1.9] text-coal-muted">
                    شكراً لثقتك. سيتواصل معك أحد مستشارينا خلال يوم عمل واحد لتأكيد موعد الاستشارة.
                  </p>
                </div>
                <button onClick={() => setStatus('idle')} className="btn-gold">
                  إرسال رسالة أخرى
                </button>
              </div>
            ) : (
              <form data-reveal onSubmit={onSubmit} className="mt-10 space-y-6" noValidate={false}>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-sm font-medium text-coal">
                      الاسم الكامل <span className="text-champagne-dark">*</span>
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={update('name')}
                      placeholder="مثال: عبدالله المحمد"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="mb-2 block text-sm font-medium text-coal">
                      رقم الجوال <span className="text-champagne-dark">*</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      dir="ltr"
                      required
                      value={form.phone}
                      onChange={update('phone')}
                      placeholder="+966 5X XXX XXXX"
                      className={`${inputClass} text-right`}
                    />
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="email" className="mb-2 block text-sm font-medium text-coal">
                      البريد الإلكتروني
                    </label>
                    <input
                      id="email"
                      type="email"
                      dir="ltr"
                      value={form.email}
                      onChange={update('email')}
                      placeholder="name@company.com"
                      className={`${inputClass} text-right`}
                    />
                  </div>
                  <div>
                    <label htmlFor="service" className="mb-2 block text-sm font-medium text-coal">
                      الخدمة المطلوبة
                    </label>
                    <select id="service" value={form.service} onChange={update('service')} className={inputClass}>
                      <option value="">اختر الخدمة…</option>
                      {SERVICES.map((s) => (
                        <option key={s.slug} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      <option value="أخرى">أخرى</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-medium text-coal">
                    تفاصيل موضوعك <span className="text-champagne-dark">*</span>
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={6}
                    value={form.message}
                    onChange={update('message')}
                    placeholder="اكتب لنا موجزاً عن موضوعك ونحتاجك…"
                    className={`${inputClass} resize-y`}
                  />
                </div>

                {status === 'error' && (
                  <div className="flex items-center gap-3 border border-red-300 bg-red-50 px-5 py-4 text-sm text-red-800">
                    <AlertCircle className="h-5 w-5 shrink-0" />
                    {errorMsg}
                  </div>
                )}

                <button type="submit" disabled={status === 'sending'} className="btn-solid group w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto">
                  {status === 'sending' ? 'جارٍ الإرسال…' : 'إرسال الطلب'}
                  <Send className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>

          {/* Contact info */}
          <aside className="lg:col-span-2">
            <div data-reveal className="bg-coal p-10 text-ivory lg:sticky lg:top-32">
              <p className="text-sm font-bold tracking-widest2 text-champagne">معلومات التواصل</p>
              <ul className="mt-8 space-y-6 text-sm">
                <li className="flex items-start gap-4">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-champagne" />
                  <div>
                    <p className="font-medium">المقر الرئيسي</p>
                    <p className="mt-1 leading-[1.9] text-ivory/70">{CONTACT.address}</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-champagne" />
                  <div>
                    <p className="font-medium">الهاتف</p>
                    <a href={CONTACT.phoneHref} dir="ltr" className="mt-1 block text-ivory/70 transition-colors hover:text-champagne">
                      {CONTACT.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <Mail className="mt-1 h-5 w-5 shrink-0 text-champagne" />
                  <div>
                    <p className="font-medium">البريد الإلكتروني</p>
                    <a href={`mailto:${CONTACT.email}`} className="mt-1 block text-ivory/70 transition-colors hover:text-champagne">
                      {CONTACT.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <Clock className="mt-1 h-5 w-5 shrink-0 text-champagne" />
                  <div>
                    <p className="font-medium">ساعات العمل</p>
                    <p className="mt-1 leading-[1.9] text-ivory/70">{CONTACT.hours}</p>
                  </div>
                </li>
              </ul>

              <div className="mt-10 border-t border-ivory/10 pt-8">
                <p className="heading-font text-lg leading-[2] text-champagne/90">
                  «كل رسالة تصلنا تُقرأ وتُردّ عليها — بلا استثناء.»
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Map */}
      <section className="bg-ivory-dark/50 pb-24" aria-label="موقع المكتب على الخريطة">
        <div className="container-lux">
          <div data-reveal className="overflow-hidden border border-coal/10">
            <iframe
              title="موقع مكتب رِوَاس على الخريطة"
              src="https://www.google.com/maps?q=King%20Fahd%20Road%2C%20Olaya%2C%20Riyadh%2C%20Saudi%20Arabia&output=embed"
              className="h-[420px] w-full grayscale-[35%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </div>
  );
}
