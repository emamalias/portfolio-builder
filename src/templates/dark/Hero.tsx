import React from 'react'
import Image from 'next/image'
import type { Settings } from '@/payload-types'

interface HeroProps {
  settings: Settings
}

export function Hero({ settings }: HeroProps) {
  const profileImageUrl =
    typeof settings.profileImage === 'object' && settings.profileImage?.url
      ? settings.profileImage.url
      : typeof settings.profileImage === 'string'
        ? settings.profileImage
        : null

  return (
    <section className="bg-gray-900 text-white py-24 border-b border-gray-800">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-8">
          {profileImageUrl && (
            <div className="relative w-48 h-48 rounded-full overflow-hidden border-4 border-gray-700 shadow-2xl ring-4 ring-gray-800">
              <Image
                src={profileImageUrl}
                alt={settings.name || 'Profile'}
                fill
                className="object-cover"
              />
            </div>
          )}
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {settings.name || 'Your Name'}
            </h1>
            <h2 className="text-2xl md:text-3xl text-gray-400 mb-4">
              {settings.title || 'Your Title'}
            </h2>
            {settings.shortBio && (
              <p className="text-lg text-gray-300 max-w-2xl">
                {settings.shortBio}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

