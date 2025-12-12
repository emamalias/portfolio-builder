import React from 'react'
import Link from 'next/link'
import type { Settings } from '@/payload-types'

interface HeaderProps {
  settings: Settings
}

export function Header({ settings }: HeaderProps) {
  return (
    <header className="bg-gray-900 border-b border-gray-800 text-white">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-xl font-bold">
            {settings.name || 'Portfolio'}
          </Link>
          <div className="flex gap-6">
            <Link href="/" className="text-gray-300 hover:text-white transition-colors">
              Home
            </Link>
            <Link href="/projects" className="text-gray-300 hover:text-white transition-colors">
              Projects
            </Link>
            <Link href="/resume" className="text-gray-300 hover:text-white transition-colors">
              Resume
            </Link>
            <Link href="/contact" className="text-gray-300 hover:text-white transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </nav>
    </header>
  )
}

