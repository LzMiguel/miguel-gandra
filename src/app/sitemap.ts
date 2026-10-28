import type { MetadataRoute } from 'next'
import { siteUrl } from '@/lib/metadata'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/about', '/projects', '/snippets', '/contact'].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
  }))
}
