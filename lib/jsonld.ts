import { SITE_URL, SITE_NAME, BRAND, PUBLISHED, UPDATED, abs } from './site';
export const webSite = () => ({ '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${SITE_URL}/#website`, name: SITE_NAME, url: `${SITE_URL}/`, inLanguage: 'ko' });
export const breadcrumb = (items: { name: string; path: string }[]) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.path) })) });
export const faqPage = (faq: { q: string; a: string }[]) => ({ '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });
export const itemList = (items: { name: string; path: string; og?: string }[]) => ({ '@context': 'https://schema.org', '@type': 'ItemList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(it.path), name: it.name, ...(it.og ? { image: `${SITE_URL}/og/${encodeURIComponent(it.og)}.jpg` } : {}) })) });
export const article = (o: { title: string; description: string; path: string; og: string }) => ({ '@context': 'https://schema.org', '@type': 'Article',
  headline: o.title, description: o.description, mainEntityOfPage: abs(o.path), image: `${SITE_URL}/og/${encodeURIComponent(o.og)}.jpg`,
  datePublished: `${PUBLISHED}T09:00:00+09:00`, dateModified: `${UPDATED}T09:00:00+09:00`, inLanguage: 'ko',
  author: { '@type': 'Organization', name: BRAND, url: `${SITE_URL}/` }, publisher: { '@type': 'Organization', name: BRAND, url: `${SITE_URL}/` } });
export const webPage = (o: { title: string; description: string; path: string }) => ({ '@context': 'https://schema.org', '@type': 'CollectionPage',
  name: o.title, description: o.description, url: abs(o.path), dateModified: UPDATED, inLanguage: 'ko', isPartOf: { '@id': `${SITE_URL}/#website` } });
