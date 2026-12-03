import { useEffect } from 'react';
import { Button } from '../components/ui/Button';
import { usePageMeta } from '../hooks/usePageMeta';

export function NotFoundPage() {
  usePageMeta('Page not found', 'The page you are looking for could not be found.', '/404');

  useEffect(() => {
    const robots = document.createElement('meta');
    robots.name = 'robots';
    robots.content = 'noindex';
    document.head.appendChild(robots);
    return () => robots.remove();
  }, []);

  return (
    <section className="section not-found">
      <div className="container not-found__inner">
        <img src="/brand/abhyshiv-mark.svg" alt="" width={120} height={132} />
        <h1 className="h2">Page not found</h1>
        <p>The page you are looking for does not exist or has moved.</p>
        <Button to="/">Back to home</Button>
      </div>
    </section>
  );
}
