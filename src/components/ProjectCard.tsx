import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import type { Project } from '@/payload-types'

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const firstImage = project.images?.[0]?.image
  const imageUrl =
    typeof firstImage === 'object' && firstImage?.url
      ? firstImage.url
      : typeof firstImage === 'string'
        ? firstImage
        : null

  return (
    <Card className="flex flex-col overflow-hidden">
      {imageUrl && (
        <div className="relative h-48 w-full">
          <Image
            src={imageUrl}
            alt={project.title || 'Project image'}
            fill
            className="object-cover"
          />
        </div>
      )}
      <CardHeader>
        <CardTitle>{project.title}</CardTitle>
        {project.tags && project.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2">
            {project.tags.map((tag, idx) => (
              <span
                key={idx}
                className="px-2 py-1 text-xs bg-secondary rounded-md"
              >
                {tag.tag}
              </span>
            ))}
          </div>
        )}
      </CardHeader>
      <CardContent className="flex-grow">
        {project.description && (
          <CardDescription className="line-clamp-3">
            {/* Simplified description display */}
            {typeof project.description === 'string'
              ? project.description
              : 'View project details'}
          </CardDescription>
        )}
      </CardContent>
      <CardFooter className="gap-2">
        {project.liveUrl && (
          <Button asChild variant="default" size="sm">
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              Live Demo
            </a>
          </Button>
        )}
        {project.githubUrl && (
          <Button asChild variant="outline" size="sm">
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </Button>
        )}
        <Button asChild variant="ghost" size="sm">
          <Link href={`/projects/${project.slug}`}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  )
}

