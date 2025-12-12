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
    <section className="py-20 bg-gray-900">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-gray-800 rounded-lg shadow-xl p-8 border border-gray-700">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-white mb-2">
              {settings.name || 'Your Name'}
            </h1>
            <h2 className="text-2xl text-gray-400 mb-4">{settings.title || 'Your Title'}</h2>
            {settings.shortBio && (
              <p className="text-gray-300">{settings.shortBio}</p>
            )}
          </div>

          {experience && experience.length > 0 && (
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-white mb-4 border-b border-gray-700 pb-2">
                Experience
              </h3>
              {experience.map((exp) => (
                <div key={exp.id} className="mb-6 p-4 bg-gray-900 rounded-lg border border-gray-700">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="text-xl font-semibold text-white">{exp.role}</h4>
                      <p className="text-lg text-gray-300">{exp.company}</p>
                    </div>
                    <div className="text-right text-gray-400">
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
              <h3 className="text-2xl font-bold text-white mb-4 border-b border-gray-700 pb-2">
                Education
              </h3>
              {education.map((edu) => (
                <div key={edu.id} className="mb-6 p-4 bg-gray-900 rounded-lg border border-gray-700">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="text-xl font-semibold text-white">{edu.degree}</h4>
                      <p className="text-lg text-gray-300">{edu.school}</p>
                    </div>
                    <div className="text-right text-gray-400">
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
              <h3 className="text-2xl font-bold text-white mb-4 border-b border-gray-700 pb-2">Skills</h3>
              {Object.entries(skillsByCategory).map(([category, categorySkills]) => (
                <div key={category} className="mb-4">
                  <h4 className="text-lg font-semibold text-gray-300 mb-2 capitalize">
                    {category}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {categorySkills.map((skill) => (
                      <div
                        key={skill.id}
                        className="bg-gray-700 px-3 py-1 rounded-md text-sm text-gray-200"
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

