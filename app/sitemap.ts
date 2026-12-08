import type { MetadataRoute } from 'next';
import { site } from '@/content/smc/site';
import { casePath, caseStudies } from '@/content/smc/work';

/** The Softmax Co pages. Product, legal and invite routes are left as they were. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', '/expertise', '/work', ...caseStudies.map(({ slug }) => casePath(slug)), '/about', '/contact'];
  return paths.map((path) => ({
    url: `${site.url}${path === '/' ? '' : path}`,
    changeFrequency: 'monthly',
    priority: path === '/' ? 1 : 0.7,
  }));
}
