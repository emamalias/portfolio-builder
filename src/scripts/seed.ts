import { getPayloadClient } from '../lib/payload'

async function seed() {
  const payload = await getPayloadClient()

  console.log('Starting seed...')

  // Create sample projects
  console.log('Creating projects...')
  const project1 = await payload.create({
    collection: 'projects',
    data: {
      title: 'E-Commerce Platform',
      slug: 'ecommerce-platform',
      description: {
        root: {
          children: [
            {
              children: [
                {
                  detail: 0,
                  format: 0,
                  mode: 'normal',
                  style: '',
                  text: 'A full-stack e-commerce platform built with Next.js and PayloadCMS.',
                  type: 'text',
                  version: 1,
                },
              ],
              direction: 'ltr',
              format: '',
              indent: 0,
              type: 'paragraph',
              version: 1,
            },
          ],
          direction: 'ltr',
          format: '',
          indent: 0,
          type: 'root',
          version: 1,
        },
      },
      tags: [
        { tag: 'Next.js' },
        { tag: 'React' },
        { tag: 'E-Commerce' },
      ],
      githubUrl: 'https://github.com/example/ecommerce',
      liveUrl: 'https://ecommerce.example.com',
      featured: true,
    },
  })

  const project2 = await payload.create({
    collection: 'projects',
    data: {
      title: 'Task Management App',
      slug: 'task-management-app',
      description: {
        root: {
          children: [
            {
              children: [
                {
                  detail: 0,
                  format: 0,
                  mode: 'normal',
                  style: '',
                  text: 'A collaborative task management application with real-time updates.',
                  type: 'text',
                  version: 1,
                },
              ],
              direction: 'ltr',
              format: '',
              indent: 0,
              type: 'paragraph',
              version: 1,
            },
          ],
          direction: 'ltr',
          format: '',
          indent: 0,
          type: 'root',
          version: 1,
        },
      },
      tags: [
        { tag: 'TypeScript' },
        { tag: 'Node.js' },
        { tag: 'WebSocket' },
      ],
      githubUrl: 'https://github.com/example/tasks',
      liveUrl: 'https://tasks.example.com',
      featured: false,
    },
  })

  console.log('Created projects:', project1.id, project2.id)

  // Create experience
  console.log('Creating experience...')
  const experience = await payload.create({
    collection: 'experience',
    data: {
      company: 'Tech Company Inc.',
      role: 'Senior Full-Stack Developer',
      startDate: '2022-01-01',
      current: true,
      description: {
        root: {
          children: [
            {
              children: [
                {
                  detail: 0,
                  format: 0,
                  mode: 'normal',
                  style: '',
                  text: 'Leading development of web applications using modern technologies.',
                  type: 'text',
                  version: 1,
                },
              ],
              direction: 'ltr',
              format: '',
              indent: 0,
              type: 'paragraph',
              version: 1,
            },
          ],
          direction: 'ltr',
          format: '',
          indent: 0,
          type: 'root',
          version: 1,
        },
      },
    },
  })

  console.log('Created experience:', experience.id)

  // Create education
  console.log('Creating education...')
  const education = await payload.create({
    collection: 'education',
    data: {
      school: 'University of Technology',
      degree: 'Bachelor of Science in Computer Science',
      startDate: '2018-09-01',
      endDate: '2022-05-31',
      description: {
        root: {
          children: [
            {
              children: [
                {
                  detail: 0,
                  format: 0,
                  mode: 'normal',
                  style: '',
                  text: 'Graduated with honors. Focused on software engineering and web development.',
                  type: 'text',
                  version: 1,
                },
              ],
              direction: 'ltr',
              format: '',
              indent: 0,
              type: 'paragraph',
              version: 1,
            },
          ],
          direction: 'ltr',
          format: '',
          indent: 0,
          type: 'root',
          version: 1,
        },
      },
    },
  })

  console.log('Created education:', education.id)

  // Create skills
  console.log('Creating skills...')
  const skills = await Promise.all([
    payload.create({
      collection: 'skills',
      data: {
        name: 'React',
        level: 5,
        category: 'frontend',
      },
    }),
    payload.create({
      collection: 'skills',
      data: {
        name: 'Node.js',
        level: 4,
        category: 'backend',
      },
    }),
    payload.create({
      collection: 'skills',
      data: {
        name: 'TypeScript',
        level: 5,
        category: 'frontend',
      },
    }),
    payload.create({
      collection: 'skills',
      data: {
        name: 'Git',
        level: 4,
        category: 'tools',
      },
    }),
  ])

  console.log('Created skills:', skills.map((s) => s.id))

  // Update settings
  console.log('Updating settings...')
  await payload.updateGlobal({
    slug: 'settings',
    data: {
      name: 'John Doe',
      title: 'Full-Stack Developer',
      shortBio: 'Passionate developer building modern web applications with cutting-edge technologies.',
      selectedTemplate: 'minimal',
      socialLinks: [
        { platform: 'GitHub', url: 'https://github.com/johndoe' },
        { platform: 'LinkedIn', url: 'https://linkedin.com/in/johndoe' },
        { platform: 'Twitter', url: 'https://twitter.com/johndoe' },
      ],
      seo: {
        metaTitle: 'John Doe - Full-Stack Developer',
        metaDescription: 'Portfolio of John Doe, a full-stack developer specializing in modern web technologies.',
      },
    },
  })

  console.log('Seed completed successfully!')
}

seed()
  .then(() => {
    console.log('Seed script finished')
    process.exit(0)
  })
  .catch((error) => {
    console.error('Seed script failed:', error)
    process.exit(1)
  })

