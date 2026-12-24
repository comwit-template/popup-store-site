import type { MetadataRoute } from 'next'
import { config } from '@/server/config'

/** 행사 소식은 검색에 나온다. 관리자 주소는 여기에 적지 않는다(주소를 알리게 된다). 관리자 화면은 noindex 다. */
export default function robots(): MetadataRoute.Robots {
  const site = config.SITE_URL
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    ...(site ? { sitemap: `${site}/sitemap.xml` } : {}),
  }
}
