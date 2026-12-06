import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import IntroCurtain from '@/components/IntroCurtain';
import { ScrollManager } from '@/lib/navigation';
import Home from '@/pages/Home';

const About = lazy(() => import('@/pages/About'));
const Services = lazy(() => import('@/pages/Services'));
const ServiceDetail = lazy(() => import('@/pages/Services').then((m) => ({ default: m.ServiceDetail })));
const Team = lazy(() => import('@/pages/Team'));
const Sectors = lazy(() => import('@/pages/Sectors'));
const Insights = lazy(() => import('@/pages/Insights'));
const ArticleDetail = lazy(() => import('@/pages/Insights').then((m) => ({ default: m.ArticleDetail })));
const Contact = lazy(() => import('@/pages/Contact'));

function PageLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-ivory">
      <p className="heading-font animate-pulse text-3xl tracking-[0.3em] text-champagne">رِوَاس</p>
    </div>
  );
}

function NotFound() {
  useEffect(() => {
    document.title = 'الصفحة غير موجودة | رِوَاس للمحاماة';
  }, []);
  return (
    <div className="flex min-h-screen items-center justify-center bg-coal">
      <div className="text-center">
        <p className="heading-font text-7xl text-champagne">٤٠٤</p>
        <h1 className="heading-font mt-6 text-3xl text-ivory">لم نجد الصفحة التي تبحث عنها</h1>
        <p className="mt-4 text-sm text-ivory/60">ربما تغيّر الرابط، أو أن الصفحة انتقلت.</p>
        <Link to="/" className="btn-gold mt-10 inline-flex">
          العودة إلى الرئيسية
        </Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <ScrollManager />
      <IntroCurtain />
      <Header />
      <main id="main">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:slug" element={<ServiceDetail />} />
            <Route path="/team" element={<Team />} />
            <Route path="/sectors" element={<Sectors />} />
            <Route path="/insights" element={<Insights />} />
            <Route path="/insights/:slug" element={<ArticleDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
