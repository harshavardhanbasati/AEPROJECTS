import { useEffect } from 'react';
import { COMPANY } from '../data/site';

/** Sets the document title, meta description and canonical URL for a route. */
export function usePageMeta(title: string, description: string, path: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${COMPANY.legalName}` : `${COMPANY.legalName} | ${COMPANY.tagline}`;
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', document.title);
    setMeta('property', 'og:description', description);
    const url = `${COMPANY.siteUrl}${path === '/' ? '/' : path}`;
    setMeta('property', 'og:url', url);
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;
  }, [title, description, path]);
}

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.content = content;
}
