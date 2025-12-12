import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { getPayloadClient } from '@/lib/payload'
import { MinimalTemplate } from '@/templates/minimal'
import { CreativeTemplate } from '@/templates/creative'
import { DarkTemplate } from '@/templates/dark'

export const metadata: Metadata = {
  title: 'Resume',
  description: 'Professional resume and experience',
}

export default async function ResumePage() {
  const payload = await getPayloadClient()

  const [settings, experience, education, skills] = await Promise.all([
    payload.findGlobal({ slug: 'settings' }),
    payload.find({
      collection: 'experience',
      limit: 100,
      sort: '-startDate',
    }),
    payload.find({
      collection: 'education',
      limit: 100,
      sort: '-startDate',
    }),
    payload.find({
      collection: 'skills',
      limit: 100,
      sort: 'category',
    }),
  ])

  const template = settings.selectedTemplate || 'minimal'

  // Import Resume component from appropriate template
  let ResumeComponent: React.ComponentType<any>

  switch (template) {
    case 'creative':
      ResumeComponent = (await import('@/templates/creative/Resume')).Resume
      break
    case 'dark':
      ResumeComponent = (await import('@/templates/dark/Resume')).Resume
      break
    case 'minimal':
    default:
      ResumeComponent = (await import('@/templates/minimal/Resume')).Resume
      break
  }

  return (
    <div className="min-h-screen">
      <header className="bg-white border-b">
        <nav className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-xl font-bold text-gray-900">
              {settings.name || 'Portfolio'}
            </Link>
            <div className="flex gap-6">
              <Link href="/" className="text-gray-700 hover:text-gray-900">
                Home
              </Link>
              <Link href="/projects" className="text-gray-700 hover:text-gray-900">
                Projects
              </Link>
              <Link href="/resume" className="text-gray-900 font-semibold">
                Resume
              </Link>
              <Link href="/contact" className="text-gray-700 hover:text-gray-900">
                Contact
              </Link>
            </div>
          </div>
        </nav>
      </header>

      <ResumeComponent
        experience={experience.docs || []}
        education={education.docs || []}
        skills={skills.docs || []}
        settings={settings}
      />

      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 mb-4 md:mb-0">
              © {new Date().getFullYear()} {settings.name || 'Portfolio'}. All rights reserved.
            </p>
            {settings.socialLinks && settings.socialLinks.length > 0 && (
              <div className="flex gap-4">
                {settings.socialLinks.map((link, idx) => (
                  <a
                    key={idx}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {link.platform}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      </footer>
    </div>
  )
}
