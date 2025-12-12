import React from 'react'
import { Header } from './Header'
import { Hero } from './Hero'
import { Projects } from './Projects'
import { Footer } from './Footer'
import type { Settings, Project } from '@/payload-types'

interface CreativeTemplateProps {
  settings: Settings
  projects: Project[]
}

export function CreativeTemplate({ settings, projects }: CreativeTemplateProps) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header settings={settings} />
      <main className="flex-grow">
        <Hero settings={settings} />
        <Projects projects={projects} />
      </main>
      <Footer settings={settings} />
    </div>
  )
}

