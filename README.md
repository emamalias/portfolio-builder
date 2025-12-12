# Portfolio & Resume Builder

A self-hosted portfolio and resume builder built with PayloadCMS, Next.js, TailwindCSS, and TypeScript. Create and manage your portfolio content through a powerful admin interface, and display it with beautiful, customizable templates.

## Features

- **Content Management**: Full admin panel powered by PayloadCMS for managing all portfolio content
- **Template System**: Three beautiful templates (Minimal, Creative, Dark) that you can switch between
- **Projects Showcase**: Display your projects with images, descriptions, tags, and links
- **Resume Builder**: Automatically generate a resume from your experience, education, and skills
- **Contact Form**: Built-in contact form that saves messages to your admin panel
- **SEO Optimized**: Built-in SEO fields for meta titles, descriptions, and Open Graph images
- **Type-Safe**: Full TypeScript support with auto-generated types from PayloadCMS
- **Modern Stack**: Built with Next.js 15 App Router, TailwindCSS, and Shadcn/UI components

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **CMS**: PayloadCMS 3.68.3
- **Database**: SQLite (default, easily switchable)
- **Styling**: TailwindCSS 4.x
- **UI Components**: Shadcn/UI
- **Language**: TypeScript
- **Rich Text**: Lexical Editor

## Project Structure

```
src/
├── app/
│   ├── (frontend)/          # Public-facing pages
│   │   ├── page.tsx         # Homepage (template-driven)
│   │   ├── projects/        # Projects list and detail pages
│   │   ├── resume/           # Resume page
│   │   └── contact/          # Contact page
│   ├── api/
│   │   └── messages/         # API route for contact form
│   └── (payload)/            # PayloadCMS admin routes
├── collections/              # PayloadCMS collections
│   ├── Projects.ts
│   ├── Experience.ts
│   ├── Education.ts
│   ├── Skills.ts
│   ├── Messages.ts
│   ├── Users.ts
│   └── Media.ts
├── globals/                  # PayloadCMS globals
│   └── Settings.ts
├── templates/               # Template system
│   ├── minimal/
│   ├── creative/
│   └── dark/
├── components/              # Shared React components
│   ├── ui/                  # Shadcn UI components
│   ├── RichText.tsx
│   ├── ProjectCard.tsx
│   └── ContactForm.tsx
├── lib/                     # Utility functions
│   ├── payload.ts
│   └── utils.ts
└── scripts/
    └── seed.ts              # Seed script for sample data
```

## Getting Started

### Prerequisites

- Node.js 18.20.2 or >= 20.9.0
- npm, pnpm, or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd portfolio-builder
```

2. Install dependencies:
```bash
npm install
# or
pnpm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` and add:
```env
PAYLOAD_SECRET=your-secret-key-here
DATABASE_URI=file:./payload.db
```

4. Generate Payload types:
```bash
npm run generate:types
```

5. (Optional) Seed the database with sample data:
```bash
npm run payload:seed
```

6. Start the development server:
```bash
npm run dev
```

7. Open your browser:
- Frontend: http://localhost:3000
- Admin Panel: http://localhost:3000/admin

8. Create your first admin user:
   - Go to http://localhost:3000/admin
   - Follow the on-screen instructions to create your admin account

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# PayloadCMS Secret (required)
PAYLOAD_SECRET=your-secret-key-here

# Database URI (SQLite default)
DATABASE_URI=file:./payload.db

# Optional: For production deployments
NODE_ENV=production
```

## Collections

### Projects
- Title, slug (auto-generated), description (rich text)
- Tags, images, GitHub URL, live URL
- Featured flag

### Experience
- Company, role, start/end dates
- Current position flag
- Description (rich text)

### Education
- School, degree, start/end dates
- Description (rich text)

### Skills
- Name, level (1-5), category (frontend/backend/tools/other)

### Messages
- Name, email, message
- Auto-timestamped
- Read-only in admin (for viewing only)

## Globals

### Settings
- Personal information (name, title, bio, profile image)
- Social links (platform, URL)
- Template selection (minimal/creative/dark)
- SEO fields (meta title, description, OG image)

## Templates

The project includes three templates that can be switched via the Settings global:

1. **Minimal**: Clean, light design with simple layouts
2. **Creative**: Colorful gradients and modern styling
3. **Dark**: Dark theme with high contrast

Each template includes:
- Header with navigation
- Hero section
- Projects display
- Resume layout
- Footer with social links

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run generate:types` - Generate PayloadCMS TypeScript types
- `npm run payload:seed` - Seed database with sample data
- `npm run lint` - Run ESLint

## Deployment

### Vercel Deployment

1. Push your code to GitHub
2. Import your repository in Vercel
3. Add environment variables:
   - `PAYLOAD_SECRET`
   - `DATABASE_URI` (use a production database URL)
4. Deploy

### Payload Standalone

For production, you can run PayloadCMS standalone:

1. Build the project:
```bash
npm run build
```

2. Start the production server:
```bash
npm run start
```

### Database Options

While SQLite is the default, you can easily switch to other databases:

- **PostgreSQL**: Use `@payloadcms/db-postgres`
- **MongoDB**: Use `@payloadcms/db-mongodb`
- **MySQL**: Use `@payloadcms/db-mysql`

Update `src/payload.config.ts` to use your preferred database adapter.

## Customization

### Adding a New Template

1. Create a new folder in `src/templates/`
2. Create the required components: `Header.tsx`, `Hero.tsx`, `Projects.tsx`, `Resume.tsx`, `Footer.tsx`, `index.tsx`
3. Add the template option to `Settings.ts` global
4. Update the homepage to include your new template

### Styling

- TailwindCSS configuration: `tailwind.config.ts`
- Global styles: `src/app/globals.css`
- Component styles: Use Tailwind classes directly in components

### Adding Collections

1. Create a new collection file in `src/collections/`
2. Import and add it to `src/payload.config.ts`
3. Run `npm run generate:types` to update TypeScript types
4. Create pages/components to display the data

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT

## Support

For issues and questions:
- Check the [PayloadCMS Documentation](https://payloadcms.com/docs)
- Open an issue on GitHub
- Join the [PayloadCMS Discord](https://discord.gg/payload)
