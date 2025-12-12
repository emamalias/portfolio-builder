import React from 'react'
import { Header } from './Header'
import { Hero } from './Hero'
import { Projects } from './Projects'
import { Footer } from './Footer'
import type { Settings, Project } from '@/payload-types'

interface DarkTemplateProps {
  settings: Settings
  projects: Project[]
}

export function DarkTemplate({ settings, projects }: DarkTemplateProps) {
  return (
    <div className="min-h-screen flex flex-col bg-gray-900">
      <Header settings={settings} />
      <main className="flex-grow">
        <Hero settings={settings} />
        <Projects projects={projects} />
      </main>
      <Footer settings={settings} />
    </div>
  )
}

