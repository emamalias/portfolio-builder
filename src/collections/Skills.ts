import type { CollectionConfig } from 'payload'

export const Skills: CollectionConfig = {
  slug: 'skills',
  admin: {
    useAsTitle: 'name',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'level',
      type: 'number',
      required: true,
      min: 1,
      max: 5,
    },
    {
      name: 'category',
      type: 'select',
      required: true,
      options: [
        {
          label: 'Frontend',
          value: 'frontend',
        },
        {
          label: 'Backend',
          value: 'backend',
        },
        {
          label: 'Tools',
          value: 'tools',
        },
        {
          label: 'Other',
          value: 'other',
        },
      ],
    },
  ],
}

