import React from 'react'
import { getPayloadClient } from '@/lib/payload'
import { MinimalTemplate } from '@/templates/minimal'
import { CreativeTemplate } from '@/templates/creative'
import { DarkTemplate } from '@/templates/dark'

export default async function HomePage() {
  const payload = await getPayloadClient()

  // Fetch all data
  const [settings, projects] = await Promise.all([
    payload.findGlobal({ slug: 'settings' }),
    payload.find({
      collection: 'projects',
      limit: 100,
      sort: '-createdAt',
    }),
  ])

  const template = settings.selectedTemplate || 'minimal'

  // Render appropriate template
  const templateProps = {
    settings,
    projects: projects.docs || [],
  }

  switch (template) {
    case 'creative':
      return <CreativeTemplate {...templateProps} />
    case 'dark':
      return <DarkTemplate {...templateProps} />
    case 'minimal':
    default:
      return <MinimalTemplate {...templateProps} />
  }
}
