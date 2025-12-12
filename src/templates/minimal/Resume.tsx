import React from 'react'
import type { Experience, Education, Skill, Settings } from '@/payload-types'
import { RichText } from '@/components/RichText'

interface ResumeProps {
  experience: Experience[]
  education: Education[]
  skills: Skill[]
  settings: Settings
}

export function Resume({ experience, education, skills, settings }: ResumeProps) {
  const skillsByCategory = skills.reduce(
    (acc, skill) => {
      const category = skill.category || 'other'
      if (!acc[category]) acc[category] = []
      acc[category].push(skill)
      return acc
    },
    {} as Record<string, typeof skills>,
  )

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              {settings.name || 'Your Name'}
            </h1>
            <h2 className="text-2xl text-gray-600 mb-4">{settings.title || 'Your Title'}</h2>
            {settings.shortBio && (
              <p className="text-gray-700">{settings.shortBio}</p>
            )}
          </div>

          {experience && experience.length > 0 && (
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 border-b pb-2">
                Experience
              </h3>
              {experience.map((exp) => (
                <div key={exp.id} className="mb-6">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="text-xl font-semibold text-gray-900">{exp.role}</h4>
                      <p className="text-lg text-gray-700">{exp.company}</p>
                    </div>
                    <div className="text-right text-gray-600">
                      {exp.startDate && (
                        <span>
                          {new Date(exp.startDate).toLocaleDateString('en-US', {
                            month: 'short',
                            year: 'numeric',
                          })}
                        </span>
                      )}
                      {exp.current ? (
                        <span> - Present</span>
                      ) : exp.endDate ? (
                        <span>
                          {' '}
                          - {new Date(exp.endDate).toLocaleDateString('en-US', {
                            month: 'short',
                            year: 'numeric',
                          })}
                        </span>
                      ) : null}
                    </div>
                  </div>
                  {exp.description && <RichText content={exp.description} />}
                </div>
              ))}
            </div>
          )}

          {education && education.length > 0 && (
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 border-b pb-2">
                Education
              </h3>
              {education.map((edu) => (
                <div key={edu.id} className="mb-6">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="text-xl font-semibold text-gray-900">{edu.degree}</h4>
                      <p className="text-lg text-gray-700">{edu.school}</p>
                    </div>
                    <div className="text-right text-gray-600">
                      {edu.startDate && (
                        <span>
                          {new Date(edu.startDate).toLocaleDateString('en-US', {
                            month: 'short',
                            year: 'numeric',
                          })}
                        </span>
                      )}
                      {edu.endDate && (
                        <span>
                          {' '}
                          - {new Date(edu.endDate).toLocaleDateString('en-US', {
                            month: 'short',
                            year: 'numeric',
                          })}
                        </span>
                      )}
                    </div>
                  </div>
                  {edu.description && <RichText content={edu.description} />}
                </div>
              ))}
            </div>
          )}

          {skills && skills.length > 0 && (
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 border-b pb-2">Skills</h3>
              {Object.entries(skillsByCategory).map(([category, categorySkills]) => (
                <div key={category} className="mb-4">
                  <h4 className="text-lg font-semibold text-gray-800 mb-2 capitalize">
                    {category}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {categorySkills.map((skill) => (
                      <div
                        key={skill.id}
                        className="bg-gray-100 px-3 py-1 rounded-md text-sm text-gray-700"
                      >
                        {skill.name} ({skill.level}/5)
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

