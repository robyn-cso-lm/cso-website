import { MetadataRoute } from 'next';
import { getAllKnowledgeEntries } from '@/lib/knowledge';
import { getAllPosts } from '@/lib/mdx';

const BASE_URL = 'https://canadiansurrogacyoptions.com';
const GUIDE_LAST_MODIFIED = new Date('2026-06-01');
const DEFAULT_CONTENT_DATE = new Date('2026-07-09');

function validDate(value: string | undefined, fallback = DEFAULT_CONTENT_DATE) {
  const date = value ? new Date(value) : fallback;
  return Number.isNaN(date.getTime()) ? fallback : date;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const knowledgeEntries = getAllKnowledgeEntries();

  // Use the most recent blog post date for the blog index; stable dates for static pages
  const latestPostDate = posts.length > 0 ? validDate(posts[0].date) : new Date('2026-05-01');

  const latestKnowledgeDate = knowledgeEntries.reduce((latest, entry) => {
    const d = validDate(entry.lastReviewed || entry.date);
    return d > latest ? d : latest;
  }, DEFAULT_CONTENT_DATE);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: latestPostDate, changeFrequency: 'weekly', priority: 1 },
    { url: `${BASE_URL}/intended-parents`, lastModified: new Date('2026-05-01'), changeFrequency: 'monthly', priority: 0.95 },
    { url: `${BASE_URL}/programs`, lastModified: new Date('2026-05-01'), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/surrogates`, lastModified: new Date('2026-05-01'), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/qualify`, lastModified: new Date('2026-06-14'), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/guides`, lastModified: GUIDE_LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.88 },
    { url: `${BASE_URL}/guides/is-surrogacy-right`, lastModified: GUIDE_LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${BASE_URL}/guides/canadian-surrogacy-roadmap`, lastModified: GUIDE_LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${BASE_URL}/guides/ip-profile-template`, lastModified: GUIDE_LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${BASE_URL}/guides/surrogate-readiness`, lastModified: GUIDE_LAST_MODIFIED, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${BASE_URL}/surrogacy-costs`, lastModified: new Date('2026-10-06'), changeFrequency: 'monthly', priority: 0.92 },
    { url: `${BASE_URL}/cost-calculator`, lastModified: new Date('2026-06-14'), changeFrequency: 'monthly', priority: 0.85 },
    { url: `${BASE_URL}/resources`, lastModified: new Date('2026-05-01'), changeFrequency: 'monthly', priority: 0.85 },
    { url: `${BASE_URL}/knowledge-centre`, lastModified: latestKnowledgeDate, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/knowledge-centre/downloads`, lastModified: latestKnowledgeDate, changeFrequency: 'monthly', priority: 0.82 },
    { url: `${BASE_URL}/knowledge-centre/faqs`, lastModified: latestKnowledgeDate, changeFrequency: 'monthly', priority: 0.82 },
    { url: `${BASE_URL}/knowledge-centre/news`, lastModified: latestKnowledgeDate, changeFrequency: 'monthly', priority: 0.78 },
    { url: `${BASE_URL}/knowledge-centre/authors/robyn-price`, lastModified: new Date('2026-07-09'), changeFrequency: 'monthly', priority: 0.78 },
    { url: `${BASE_URL}/knowledge-centre/authors/joanne-wright`, lastModified: new Date('2026-07-15'), changeFrequency: 'monthly', priority: 0.78 },
    { url: `${BASE_URL}/faq`, lastModified: new Date('2026-05-01'), changeFrequency: 'monthly', priority: 0.85 },
    { url: `${BASE_URL}/families`, lastModified: new Date('2026-05-01'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/lgbtq-surrogacy`, lastModified: new Date('2026-05-01'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/international`, lastModified: new Date('2026-05-01'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/trust`, lastModified: new Date('2026-06-14'), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/blog`, lastModified: latestPostDate, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE_URL}/about`, lastModified: new Date('2026-05-01'), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/contact`, lastModified: new Date('2026-05-01'), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/privacy`, lastModified: new Date('2026-12-02'), changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE_URL}/terms`, lastModified: new Date('2026-08-19'), changeFrequency: 'yearly', priority: 0.3 },
  ];

  const blogRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: validDate(post.date),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const knowledgeRoutes: MetadataRoute.Sitemap = knowledgeEntries
    .filter((entry) => entry.type === 'article' || entry.type === 'faq')
    .map((entry) => ({
      url: `${BASE_URL}${entry.type === 'faq' ? '/knowledge-centre/faqs' : '/knowledge-centre'}/${entry.slug}`,
      lastModified: validDate(entry.lastReviewed || entry.date),
      changeFrequency: 'monthly' as const,
      priority: 0.68,
    }));

  return [...staticRoutes, ...blogRoutes, ...knowledgeRoutes];
}
