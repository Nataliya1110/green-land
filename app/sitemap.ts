import type { MetadataRoute } from 'next'
import { locales } from '@/lib/i18n'
import { siteUrl } from '@/lib/site'

const languagePaths = {
  uk: '/',
  en: '/en',
  ro: '/ro',
  'ro-MD': '/md',
  pl: '/pl',
  'x-default': '/',
}

const routeLanguagePaths = {
  uk: '/routes',
  en: '/en/routes',
  ro: '/ro/routes',
  'ro-MD': '/md/routes',
  pl: '/pl/routes',
  'x-default': '/routes',
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const homeEntries = locales.map(({ code }) => {
    const path = languagePaths[code === 'md' ? 'ro-MD' : code as keyof typeof languagePaths]
    return {
      url: `${siteUrl}${path === '/' ? '' : path}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: code === 'uk' ? 1 : 0.8,
      alternates: {
        languages: Object.fromEntries(Object.entries(languagePaths).map(([language, localizedPath]) => [language, `${siteUrl}${localizedPath === '/' ? '' : localizedPath}`])),
      },
    }
  })
  const routeEntries = locales.map(({ code }) => {
    const path = routeLanguagePaths[code === 'md' ? 'ro-MD' : code as keyof typeof routeLanguagePaths]
    return {
      url: `${siteUrl}${path}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: code === 'uk' ? 0.7 : 0.6,
      alternates: {
        languages: Object.fromEntries(Object.entries(routeLanguagePaths).map(([language, localizedPath]) => [language, `${siteUrl}${localizedPath}`])),
      },
    }
  })
  return [...homeEntries, ...routeEntries]
}
