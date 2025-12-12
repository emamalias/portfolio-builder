import React from 'react'
import type { Metadata } from 'next'
import { getPayloadClient } from '@/lib/payload'
import '../globals.css'

export async function generateMetadata(): Promise<Metadata> {
  try {
    const payload = await getPayloadClient()
    const settings = await payload.findGlobal({ slug: 'settings' })

    return {
      title: settings.seo?.metaTitle || settings.name || 'Portfolio',
      description: settings.seo?.metaDescription || settings.shortBio || 'Portfolio website',
      openGraph: {
        title: settings.seo?.metaTitle || settings.name || 'Portfolio',
        description: settings.seo?.metaDescription || settings.shortBio || 'Portfolio website',
        images: settings.seo?.ogImage && typeof settings.seo.ogImage === 'object' && settings.seo.ogImage.url
          ? [settings.seo.ogImage.url]
          : [],
      },
    }
  } catch {
    return {
      title: 'Portfolio',
      description: 'Portfolio website',
    }
  }
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="en">
      <body>
        <main>{children}</main>
      </body>
    </html>
  )
}
