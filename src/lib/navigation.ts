import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ScrollTrigger } from './gsap';

export function ScrollManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    ScrollTrigger.refresh();
  }, [pathname]);

  return null;
}

export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = `${title} | رِوَاس للمحاماة والاستشارات القانونية`;
    return () => {
      document.title = 'رِوَاس للمحاماة والاستشارات القانونية | نصنع للحق طريقاً';
    };
  }, [title]);
}
