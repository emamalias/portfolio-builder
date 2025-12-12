import React from 'react'
import Link from 'next/link'
import type { Settings } from '@/payload-types'

interface HeaderProps {
  settings: Settings
}

export function Header({ settings }: HeaderProps) {
  return (
    <header className="bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold">
            {settings.name || 'Portfolio'}
          </Link>
          <div className="flex gap-6">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <Link href="/projects" className="hover:underline">
              Projects
            </Link>
            <Link href="/resume" className="hover:underline">
              Resume
            </Link>
            <Link href="/contact" className="hover:underline">
              Contact
            </Link>
          </div>
        </div>
      </nav>
    </header>
  )
}

