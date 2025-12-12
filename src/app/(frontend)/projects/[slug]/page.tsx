import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { getPayloadClient } from '@/lib/payload'
import { RichText } from '@/components/RichText'
import { Button } from '@/components/ui/button'

interface ProjectPageProps {
  params: Promise<{ slug: string }>
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params
  const payload = await getPayloadClient()

  const { docs } = await payload.find({
    collection: 'projects',
    where: {
      slug: {
        equals: slug,
      },
    },
    limit: 1,
  })

  const project = docs[0]

  if (!project) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b">
        <nav className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-xl font-bold text-gray-900">
              Portfolio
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

      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <Link href="/projects" className="text-blue-600 hover:underline mb-4 inline-block">
          ← Back to Projects
        </Link>

        <article className="bg-white rounded-lg shadow-md p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{project.title}</h1>

          {project.tags && project.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {project.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                >
                  {tag.tag}
                </span>
              ))}
            </div>
          )}

          {project.images && project.images.length > 0 && (
            <div className="mb-8 space-y-4">
              {project.images.map((imgItem, idx) => {
                const imageUrl =
                  typeof imgItem.image === 'object' && imgItem.image?.url
                    ? imgItem.image.url
                    : typeof imgItem.image === 'string'
                      ? imgItem.image
                      : null

                return imageUrl ? (
                  <div key={idx} className="relative w-full h-96 rounded-lg overflow-hidden">
                    <Image
                      src={imageUrl}
                      alt={project.title || 'Project image'}
                      fill
                      className="object-cover"
                    />
                  </div>
                ) : null
              })}
            </div>
          )}

          {project.description && (
            <div className="prose max-w-none mb-8">
              <RichText content={project.description} />
            </div>
          )}

          <div className="flex gap-4">
            {project.liveUrl && (
              <Button asChild>
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  View Live Demo
                </a>
              </Button>
            )}
            {project.githubUrl && (
              <Button asChild variant="outline">
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  View on GitHub
                </a>
              </Button>
            )}
          </div>
        </article>
      </main>
    </div>
  )
}

