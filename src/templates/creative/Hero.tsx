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
    <section className="bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 text-white py-24">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-8">
          {profileImageUrl && (
            <div className="relative w-56 h-56 rounded-full overflow-hidden border-4 border-white shadow-2xl transform hover:scale-105 transition-transform">
              <Image
                src={profileImageUrl}
                alt={settings.name || 'Profile'}
                fill
                className="object-cover"
              />
            </div>
          )}
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-5xl md:text-6xl font-bold mb-4 drop-shadow-lg">
              {settings.name || 'Your Name'}
            </h1>
            <h2 className="text-3xl md:text-4xl mb-4 opacity-90">
              {settings.title || 'Your Title'}
            </h2>
            {settings.shortBio && (
              <p className="text-xl max-w-2xl opacity-90">
                {settings.shortBio}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

