import { MetadataRoute } from 'next'
import { ALL_COMPONENT_IDS } from '@/lib/components-data'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://lighten.vercel.app' // Replace with your actual domain

  const componentUrls = ALL_COMPONENT_IDS.map((id) => ({
    url: `\${baseUrl}/components?id=\${id}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }))

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `\${baseUrl}/components`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    ...componentUrls,
  ]
}
