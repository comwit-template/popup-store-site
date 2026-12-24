import type { MetadataRoute } from 'next'
import { config } from '@/server/config'

export default function sitemap(): MetadataRoute.Sitemap {
  return config.SITE_URL ? [{ url: config.SITE_URL }] : []
}
