import React from 'react'
import type { Settings } from '@/payload-types'

interface FooterProps {
  settings: Settings
}

export function Footer({ settings }: FooterProps) {
  return (
    <footer className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="mb-4 md:mb-0 opacity-90">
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
                  className="hover:underline transition-all"
                >
                  {link.platform}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </footer>
  )
}

