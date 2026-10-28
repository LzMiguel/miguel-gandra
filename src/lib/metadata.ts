import type { Metadata } from 'next'
import { personalInfo } from './data'

export const siteUrl = 'https://miguel-gandra.vercel.app'

export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${personalInfo.name} - ${personalInfo.title}`,
    template: `%s | ${personalInfo.name}`,
  },
  description: personalInfo.bio,
  keywords: [
    'desenvolvedor',
    'cientista de dados',
    'VBA',
    'Excel',
    'Python',
    'automação',
    'análise de dados',
    'portfolio',
    'Power BI',
    'data science',
    'business intelligence',
  ],
  authors: [{ name: personalInfo.name, url: personalInfo.socialLinks.github }],
  creator: personalInfo.name,
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: siteUrl,
    title: `${personalInfo.name} - ${personalInfo.title}`,
    description: personalInfo.bio,
    siteName: `Portfolio - ${personalInfo.name}`,
  },
  twitter: {
    card: 'summary',
    title: `${personalInfo.name} - ${personalInfo.title}`,
    description: personalInfo.bio,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export function generatePageMetadata(
  title: string,
  description?: string,
  path?: string
): Metadata {
  return {
    title,
    description: description || personalInfo.bio,
    openGraph: {
      title: `${title} | ${personalInfo.name}`,
      description: description || personalInfo.bio,
      url: `${siteUrl}${path || ''}`,
    },
  }
}
