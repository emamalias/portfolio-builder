import React from 'react'
import Link from 'next/link'
import type { Settings } from '@/payload-types'

interface HeaderProps {
  settings: Settings
}

export function Header({ settings }: HeaderProps) {
  return (
    <header className="border-b bg-white">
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
            <Link href="/resume" className="text-gray-700 hover:text-gray-900">
              Resume
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-gray-900">
              Contact
            </Link>
          </div>
        </div>
      </nav>
    </header>
  )
}

